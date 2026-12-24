import { useSyncExternalStore } from 'react'

let missing = false
const listeners = new Set<() => void>()

function set(next: boolean) {
  if (missing === next) return
  missing = next
  listeners.forEach((listener) => listener())
}

export function tellMissing(what: string, error: unknown) {
  console.warn(`${what} not loaded`, error)
  set(true)
}

export const closeMissing = () => set(false)

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const useMissing = () =>
  useSyncExternalStore(
    subscribe,
    () => missing,
    () => false,
  )
