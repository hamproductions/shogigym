import { useRef, type MouseEvent, type PointerEvent } from 'react'

const buttonAt = (target: EventTarget) => (target instanceof Element ? target.closest('button') : null)

export function useResultPress() {
  const pressed = useRef<HTMLButtonElement | null>(null)

  return {
    onPointerDownCapture(event: PointerEvent) {
      pressed.current = buttonAt(event.target)
    },
    onPointerCancelCapture() {
      pressed.current = null
    },
    onClickCapture(event: MouseEvent) {
      const button = buttonAt(event.target)
      const fresh = event.detail === 0 || !button || pressed.current === button
      pressed.current = null
      if (!fresh) {
        event.preventDefault()
        event.stopPropagation()
      }
    },
  }
}
