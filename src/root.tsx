import { LocaleProvider } from '@ark-ui/react/locale'
import { useEffect, useState, type ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse, useMatches, useRouteError } from 'react-router'
import '@/styles/panda.css'
import { APP_STARTED, noteStarted, rescueScript } from '@/boot/rescue'
import { APP_SETTLED } from '@/utils/events'
import { NotFound } from './routes/not-found'
import { Recovery } from './routes/Recovery'
import { statusLanguage } from './routes/status'

import minchoFonts from '@fontsource/shippori-mincho-b1/800.css?url'
import gothicFonts from '@fontsource/zen-kaku-gothic-new/400.css?url'

const base = import.meta.env.BASE_URL
const personal = import.meta.env.VITE_PERSONAL === '1'

const fontScript = `for (const href of ${JSON.stringify([minchoFonts, gothicFonts])}) {
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = href
  document.head.appendChild(link)
}`

const themeScript = `(() => {
  let theme = 'system'
  let lang = navigator.language?.toLowerCase().startsWith('ja') ? 'ja' : 'en'
  try {
    const settings = JSON.parse(localStorage.getItem('joseki-practice:settings:v1') || '{}')
    theme = settings.theme || 'system'
    if (settings.lang === 'en' || settings.lang === 'ja') lang = settings.lang
  } catch {}
  document.documentElement.lang = lang
  if (theme !== 'light' && theme !== 'dark') theme = 'system'
  document.documentElement.dataset.theme = theme
  const dark = theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('light', !dark)
  document.documentElement.classList.toggle('dark', dark)
  document.querySelector('meta[name="theme-color"]').setAttribute('content', dark ? '#1c1814' : '#f4eee3')
})()`

const isolationScript = `if (window.isSecureContext && 'serviceWorker' in navigator) {
  const reloadKey = 'coi-controlled-reload-v2:${base}'
  const session = (use) => {
    try {
      return use(sessionStorage)
    } catch {
      return 'blocked'
    }
  }
  const reloaded = () => session((storage) => storage.getItem(reloadKey))
  if (window.crossOriginIsolated) session((storage) => storage.removeItem(reloadKey))
  let start = () => {}
  if (!window.crossOriginIsolated && !reloaded()) window.__isolating = new Promise((resolve) => (start = resolve))
  let loading = !window.__started
  const reloadWhenControlled = () => {
    if (!loading && !window.crossOriginIsolated && navigator.serviceWorker.controller && !reloaded()) {
      session((storage) => storage.setItem(reloadKey, '1'))
      location.reload()
      return true
    }
  }
  if (loading) addEventListener('${APP_STARTED}', () => {
    loading = false
    reloadWhenControlled()
  }, { once: true })
  setTimeout(() => {
    loading = false
    if (!reloadWhenControlled()) start()
  }, 2500)
  navigator.serviceWorker.addEventListener('controllerchange', reloadWhenControlled)
  navigator.serviceWorker.register('${base}coi-sw.js?mode=${import.meta.env.MODE}', { scope: '${base}' }).then(reloadWhenControlled, () => start())
  const installed = () => matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true
  const keep = (message) => navigator.serviceWorker.ready.then((registration) => registration.active?.postMessage(message))
  const whenIdle = (run) => ('requestIdleCallback' in window ? requestIdleCallback(run, { timeout: 10000 }) : setTimeout(run, 5000))
  let kept = false
  const keepNow = () => whenIdle(() => keep(installed() ? 'keep-all' : 'keep-app'))
  const keepFiles = () => {
    if (kept) return
    kept = true
    keepNow()
  }
  navigator.serviceWorker.addEventListener('controllerchange', () => kept && keepNow())
  addEventListener('${APP_SETTLED}', keepFiles)
  const fallback = () => setTimeout(keepFiles, 30000)
  if (document.readyState === 'complete') fallback()
  else addEventListener('load', fallback)
  addEventListener('appinstalled', () => keep('keep-all'))
}`

const startScript = `(() => {
  const applyTheme = () => { ${themeScript} }
  const isolate = () => { ${personal ? '' : isolationScript} }
  applyTheme()
  const answer = new URLSearchParams(location.hash.slice(1))
  let connected = false
  try { connected = localStorage.getItem('personal-sync:shogigym') !== null } catch {}
  if (${personal} || connected || new URLSearchParams(location.search).has('sync') || (answer.has('state') && (answer.has('code') || answer.has('error')))) {
    window.__afterAccount = () => { applyTheme(); isolate() }
  } else {
    isolate()
  }
})()`

export function Layout({ children }: { children: ReactNode }) {
  const html = typeof document === 'undefined' ? undefined : document.documentElement
  return (
    <html lang={html ? statusLanguage(html) : 'ja'} data-theme={html?.dataset.theme} className={html?.className} suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
        <meta name="theme-color" content="#1c1814" suppressHydrationWarning />
        <link rel="icon" type="image/svg+xml" href={`${base}favicon.svg`} />
        <link rel="manifest" href={`${base}manifest.webmanifest`} />
        <link rel="apple-touch-icon" href={`${base}icon-192.png`} />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        {personal && <meta name="robots" content="noindex, nofollow" />}
        <script dangerouslySetInnerHTML={{ __html: startScript }} />
        <script dangerouslySetInnerHTML={{ __html: rescueScript }} />
        <script dangerouslySetInnerHTML={{ __html: fontScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function Root() {
  const [locale, setLocale] = useState('ja')
  const notFound = useMatches().some((match) => match.id === 'routes/not-found')
  useEffect(noteStarted, [])
  useEffect(() => {
    let cancelled = false
    let unsubscribe: (() => void) | undefined
    const startLocale = async () => {
      if (window.__isolating) await window.__isolating
      if (cancelled) return
      const { default: i18n, clientLang } = await import('@/utils/i18n')
      if (cancelled) return
      const update = (language: string) => {
        document.documentElement.dataset.locale = language
        document.documentElement.lang = notFound ? language : (i18n.resolvedLanguage ?? language)
        setLocale(language)
      }
      const initial = clientLang()
      update(initial)
      i18n.on('languageChanged', update)
      void i18n.changeLanguage(initial)
      unsubscribe = () => {
        i18n.off('languageChanged', update)
      }
    }
    void startLocale()
    return () => {
      cancelled = true
      unsubscribe?.()
    }
  }, [notFound])
  useEffect(() => {
    void navigator.storage?.persist?.().catch((error) => console.warn('storage not persistent', error))
  }, [])
  return (
    <LocaleProvider locale={locale}>
      <Outlet />
    </LocaleProvider>
  )
}

export function ErrorBoundary() {
  const error = useRouteError()
  useEffect(noteStarted, [])
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />
  const message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : error instanceof Error ? error.message : String(error)
  return <Recovery message={message} />
}
