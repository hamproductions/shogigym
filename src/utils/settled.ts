import { APP_SETTLED } from './events'

let settled = false

export function markSettled() {
  if (settled) return
  settled = true
  window.dispatchEvent(new Event(APP_SETTLED))
}

export function whenSettled(run: () => void) {
  const idle = () => (typeof window.requestIdleCallback === 'function' ? void window.requestIdleCallback(run) : void window.setTimeout(run, 0))
  if (settled) {
    idle()
    return () => {}
  }
  window.addEventListener(APP_SETTLED, idle, { once: true })
  return () => window.removeEventListener(APP_SETTLED, idle)
}
