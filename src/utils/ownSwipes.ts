const SLOP = 8

/**
 * For places where a swipe belongs to the app and nothing scrolls. Otherwise Chrome on Android goes on playing a quick
 * swipe for about a second after the finger left, and swallows every tap in that time, wherever it lands.
 */
export function ownSwipes(element: Element | null) {
  if (!element) return
  let from: Touch | undefined
  const start = ({ touches }: TouchEvent) => void (from = touches[0])
  const move = (event: TouchEvent) => {
    const { touches } = event
    if (!event.cancelable || !from) return
    if (touches.length > 1 || Math.hypot(touches[0].clientX - from.clientX, touches[0].clientY - from.clientY) > SLOP) event.preventDefault()
  }
  element.addEventListener('touchstart', start as EventListener, { passive: true })
  element.addEventListener('touchmove', move as EventListener, { passive: false })
  return () => {
    element.removeEventListener('touchstart', start as EventListener)
    element.removeEventListener('touchmove', move as EventListener)
  }
}
