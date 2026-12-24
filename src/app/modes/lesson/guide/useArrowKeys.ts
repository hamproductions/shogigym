import { useEffect } from 'react'

const TYPING = 'input, textarea, select, [role="tab"], [contenteditable="true"], [data-board-pad]'

export function useArrowKeys(on: boolean, forward: () => void, back: () => void) {
  useEffect(() => {
    if (!on) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      if (event.target instanceof HTMLElement && event.target.closest(TYPING)) return
      event.preventDefault()
      event.stopImmediatePropagation()
      if (event.key === 'ArrowRight') forward()
      else back()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  })
}
