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

const isAsset = (url) => url.includes('assets/')
const older = async () => (await caches.keys()).filter((key) => key.startsWith('shogigym-') && key !== CACHE)

// Tabs opened before a release still ask for the files of that release, which no longer exist on the server, so the last one stays.
const dropOld = async (kept) => Promise.all((await older()).slice(0, kept ? -kept : undefined).map((key) => caches.delete(key)))

const dropDoubles = async (cache) => {
  for (const key of await older()) {
    const old = await caches.open(key)
    for (const request of await old.keys()) if (isAsset(request.url) && (await cache.match(request, { ignoreVary: true }))) await old.delete(request)
  }
}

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
        const known = isAsset(url) ? await caches.match(url, { ignoreVary: true }) : undefined
        const response = known ?? (await fetch(url, { signal: AbortSignal.timeout(8000) }))
        if (response.ok) await cache.put(url, response)
      } catch (error) {
        if (error.name === 'QuotaExceededError') await dropOld(0)
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker))
  await dropDoubles(cache)
}
self.addEventListener('message', (event) => {
  if (local || !['keep-app', 'keep-all'].includes(event.data)) return
  keeping = keeping.then(() => keep(event.data === 'keep-all')).catch((error) => console.warn('files not kept', error))
  event.waitUntil(keeping)
})

self.addEventListener('activate', (event) => event.waitUntil(Promise.all([self.clients.claim(), dropOld(1)])))

const lastKept = async (request, navigate) =>
  (await caches.match(request, { ignoreSearch: navigate, ignoreVary: true })) ?? (navigate ? caches.match('./') : undefined)

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') return
  const url = new URL(request.url)
  const sameOrigin = url.origin === self.location.origin
  if (!sameOrigin || request.method !== 'GET') return
  const navigate = request.mode === 'navigate'
  const answerCode = navigate && url.hash && new URLSearchParams(url.hash.slice(1))
  if ((navigate && url.searchParams.has('sync')) || (answerCode && answerCode.has('code') && answerCode.has('state'))) {
    const fresh = fetch(request, { cache: 'no-store', signal: AbortSignal.timeout(8000) }).catch(() => lastKept(request, true))
    event.respondWith(fresh.then((response) => (response ? isolate(response) : Response.error())))
    return
  }
  const fullBook = url.pathname.includes('/books/peta233-full-v1/')
  const evalFile = url.pathname.includes('/eval/') || url.pathname.includes('/engines/models/')
  if (fullBook || evalFile || local) {
    event.respondWith(fetch(request).then(isolate))
    return
  }
  // A cached page opens at once and refreshes behind it, so launching offline (or on a slow link) never waits on the network.
  let refreshed
  if (navigate) event.waitUntil(new Promise((resolve) => (refreshed = resolve)))
  const answer = async () => {
    const cache = await caches.open(CACHE)
    const cached =
      (await cache.match(request, { ignoreSearch: navigate, ignoreVary: true })) ??
      (isAsset(url.pathname) ? await caches.match(request, { ignoreVary: true }) : undefined)
    // The browser keeps a "not found" for minutes, so a second try would fail although the file is there again.
    const again = (response) => (response.ok || navigate ? response : fetch(request, { cache: 'reload' }))
    const network = () =>
      fetch(request, navigate ? { signal: AbortSignal.timeout(8000) } : undefined)
        .then(again)
        .then((response) => {
          if (response.ok) cache.put(request, response.clone()).catch(() => undefined)
          return response
        })
        .catch(() => cached ?? lastKept(request, navigate))
    let response = cached
    if (cached && navigate) network().then(refreshed, refreshed)
    else {
      refreshed?.()
      response ??= await network()
    }
    return response ? isolate(response) : Response.error()
  }
  event.respondWith(answer().catch(() => fetch(request).then(isolate)))
})
