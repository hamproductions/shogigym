import { useEffect, useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { styled } from 'styled-system/jsx'

const GAP = 8
const STEPS: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 }

function useDismiss(close: () => void) {
  useEffect(() => {
    const key = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      close()
    }
    window.addEventListener('pointerdown', close)
    window.addEventListener('keydown', key, true)
    return () => {
      window.removeEventListener('pointerdown', close)
      window.removeEventListener('keydown', key, true)
    }
  }, [close])
}

export function RailMenu({ anchor, above, close, children }: { anchor: HTMLElement; above: boolean; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useDismiss(close)
  useLayoutEffect(() => {
    const menu = ref.current
    if (!menu) return
    const place = () => {
      const bounds = anchor.getBoundingClientRect()
      const left = above ? bounds.right - menu.offsetWidth : bounds.right + GAP
      const top = above ? bounds.top - menu.offsetHeight - GAP : bounds.top
      menu.style.left = `${Math.max(GAP, Math.min(left, window.innerWidth - menu.offsetWidth - GAP))}px`
      menu.style.top = `${Math.max(GAP, Math.min(top, window.innerHeight - menu.offsetHeight - GAP))}px`
    }
    place()
    menu.querySelector('button')?.focus({ preventScroll: true })
    const observer = new ResizeObserver(place)
    observer.observe(menu)
    window.addEventListener('resize', place)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', place)
      const at = document.activeElement
      if (!at || at === document.body || menu.contains(at)) anchor.focus({ preventScroll: true })
    }
  }, [anchor, above])
  const step = (event: KeyboardEvent) => {
    if (event.key === 'Tab') return close()
    const way = STEPS[event.key]
    if (!way) return
    event.preventDefault()
    event.stopPropagation()
    const buttons = [...ref.current!.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')]
    const at = buttons.indexOf(document.activeElement as HTMLButtonElement)
    buttons.at((at + way) % buttons.length)?.focus()
  }
  return createPortal(
    <styled.div
      ref={ref}
      className="app-more-menu"
      fontFamily="sans"
      fontSize="md"
      lineHeight="normal"
      position="fixed"
      zIndex="dropdown"
      display="flex"
      flexDirection="column"
      gap="0.5"
      minW="220px"
      maxH="calc(100dvh - 72px)"
      overflowY="auto"
      p="1.5"
      borderRadius="lg"
      bg="surface.1"
      boxShadow="inset 0 0 0 1px {colors.border}, {shadows.md}"
      onPointerDown={(event) => event.stopPropagation()}
      onClick={close}
      onKeyDown={step}
    >
      {children}
    </styled.div>,
    document.body,
  )
}
