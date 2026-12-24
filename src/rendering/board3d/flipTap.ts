import { TABLE_FLIP_EVENT } from '@/utils/events'
import { resetTableFlip, startTableFlip } from './effects'
import type { SceneState } from './types'

const STILL = 5

/** Turns the table over on request. The next tap, but not a drag, puts everything back. */
export function bindTableFlip(s: SceneState, el: HTMLElement, { clear, refresh }: { clear: () => void; refresh: () => void }) {
  const page = el.ownerDocument
  let tap: { id: number; x: number; y: number; moved: boolean } | null = null
  const away = (event: PointerEvent) => !!tap && Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > STILL
  const onFlip = () => {
    clear()
    startTableFlip(s)
  }
  const release = () => {
    if (!s.flip) return
    clear()
    resetTableFlip(s)
    refresh()
  }
  const onDown = (event: PointerEvent) => {
    tap = s.flip && event.isPrimary && event.button === 0 ? { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false } : null
  }
  const onMove = (event: PointerEvent) => {
    if (tap?.id === event.pointerId && away(event)) tap.moved = true
  }
  const onUp = (event: PointerEvent) => {
    if (tap?.id === event.pointerId && !tap.moved && !away(event)) release()
    tap = null
  }
  const onCancel = () => {
    tap = null
  }
  s.releaseFlip = release
  window.addEventListener(TABLE_FLIP_EVENT, onFlip)
  el.addEventListener('pointerdown', onDown)
  page.addEventListener('pointermove', onMove, true)
  page.addEventListener('pointerup', onUp, true)
  page.addEventListener('pointercancel', onCancel, true)
  return () => {
    window.removeEventListener(TABLE_FLIP_EVENT, onFlip)
    el.removeEventListener('pointerdown', onDown)
    page.removeEventListener('pointermove', onMove, true)
    page.removeEventListener('pointerup', onUp, true)
    page.removeEventListener('pointercancel', onCancel, true)
  }
}
