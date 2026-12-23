const CACHE = 'shogigym-v1'
const local = new URL(self.location.href).searchParams.get('mode') === 'development'

const isolate = (response) => {
  if (response.status === 0) return response
  const headers = new Headers(response.headers)
  headers.set('Cross-Origin-Embedder-Policy', 'require-corp')
  headers.set('Cross-Origin-Opener-Policy', 'same-origin')
  headers.set('Cross-Origin-Resource-Policy', 'cross-origin')
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers })
}

const manifest = () =>
  fetch('precache.json', { cache: 'no-cache', signal: AbortSignal.timeout(8000) })
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null)

self.addEventListener('install', () => self.skipWaiting())

// A browser visit keeps the app itself plus whatever gets used; an installed app also keeps every optional file (voices, characters, camera, other engines).
let keeping = Promise.resolve()
const keep = async (everything) => {
  const conn = self.navigator?.connection
  const constrained = Boolean(conn?.saveData || conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g')
  const [cache, list] = await Promise.all([caches.open(CACHE), manifest()])
  const shell = list?.shell ?? ['./', 'manifest.webmanifest', 'favicon.svg', 'icon-192.png', 'icon-512.png']
  const queue = constrained ? [...shell] : [...shell, ...(list?.app ?? []), ...(everything ? (list?.rest ?? []) : [])]
  const concurrency = constrained ? 1 : 2
  const worker = async () => {
    for (let url = queue.shift(); url; url = queue.shift()) {
      try {
        if (await cache.match(url, { ignoreVary: true })) continue
        const response = await fetch(url, { signal: AbortSignal.timeout(8000) })
        if (response.ok) await cache.put(url, response)
      } catch {}
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker))
}
self.addEventListener('message', (event) => {
  if (local || !['keep-app', 'keep-all'].includes(event.data)) return
  keeping = keeping.then(() => keep(event.data === 'keep-all')).catch((error) => console.warn('files not kept', error))
  event.waitUntil(keeping)
})

self.addEventListener('activate', (event) => event.waitUntil(Promise.all([self.clients.claim(), caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('shogigym-') && k !== CACHE).map((k) => caches.delete(k))))])))

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') return
  const url = new URL(request.url)
  const sameOrigin = url.origin === self.location.origin
  const fullBook = url.pathname.includes('/books/peta233-full-v1/')
  const evalFile = url.pathname.includes('/eval/') || url.pathname.includes('/engines/models/')
  if (fullBook || evalFile || local || request.method !== 'GET' || !sameOrigin) {
    event.respondWith(fetch(request).then(isolate))
    return
  }
  const navigate = request.mode === 'navigate'
  // A cached page opens at once and refreshes behind it, so launching offline (or on a slow link) never waits on the network.
  let refreshed
  if (navigate) event.waitUntil(new Promise((resolve) => (refreshed = resolve)))
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(request, { ignoreSearch: navigate, ignoreVary: true })
      const network = () =>
        fetch(request, navigate ? { signal: AbortSignal.timeout(8000) } : undefined)
          .then((response) => {
            if (response.ok) cache.put(request, response.clone())
            return response
          })
          .catch(() => cached ?? (navigate ? cache.match('./') : undefined))
      let response = cached
      if (cached && navigate) network().then(refreshed, refreshed)
      else {
        refreshed?.()
        response ??= await network()
      }
      return response ? isolate(response) : Response.error()
    }),
  )
})
