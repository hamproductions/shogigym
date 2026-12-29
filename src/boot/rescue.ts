const base = import.meta.env.BASE_URL

export const RESCUE_ID = 'app-rescue'
export const APP_STARTED = 'shogigym:started'

const START_WITHIN = 20000

export const rescueScript = `(() => {
  const key = 'joseki-practice:rescue:${base}'
  const reloaded = () => {
    try {
      if (sessionStorage.getItem(key)) return true
      sessionStorage.setItem(key, '1')
      return false
    } catch {
      return true
    }
  }
  const tell = () => {
    if (window.__started || document.getElementById('${RESCUE_ID}')) return
    const en = document.documentElement.lang === 'en'
    const box = document.createElement('div')
    box.id = '${RESCUE_ID}'
    box.setAttribute('role', 'alert')
    box.style.cssText = 'position:fixed;top:12px;left:12px;right:12px;z-index:99;max-width:440px;margin:auto;padding:16px;border-radius:12px;background:#f4eee3;color:#1c1814;font:15px/1.5 system-ui,sans-serif;box-shadow:0 4px 24px #0006'
    box.textContent = en ? 'The app could not be loaded. Check your connection and reload.' : 'アプリを読み込めませんでした。通信を確認して、読み込み直してください。'
    const button = document.createElement('button')
    button.textContent = en ? 'Reload' : '読み込み直す'
    button.style.cssText = 'display:block;min-height:44px;margin-top:12px;padding:8px 16px;border:0;border-radius:8px;background:#a8321f;color:#fff;font:inherit'
    button.onclick = () => location.reload()
    box.append(button)
    document.body.append(box)
  }
  const failed = () => {
    if (window.__started) return
    if (navigator.onLine && !reloaded()) location.reload()
    else tell()
  }
  addEventListener('error', (event) => event.target instanceof HTMLScriptElement && failed(), true)
  addEventListener('unhandledrejection', (event) => /dynamically imported module|module script|Unable to preload/i.test(event.reason?.message ?? '') && failed())
  addEventListener('load', () => setTimeout(tell, ${START_WITHIN}))
})()`

export function noteStarted() {
  window.__started = true
  window.dispatchEvent(new Event(APP_STARTED))
  document.getElementById(RESCUE_ID)?.remove()
  try {
    sessionStorage.removeItem(`joseki-practice:rescue:${base}`)
  } catch (error) {
    console.warn('start not noted', error)
  }
}
