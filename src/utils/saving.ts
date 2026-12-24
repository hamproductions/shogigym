import { useSyncExternalStore } from 'react'

const refused = new Set<string>()
let makeRoom = () => {}
const listeners = new Set<() => void>()

export const onStorageFull = (free: () => void) => {
  makeRoom = free
}

function note(key: string, failed: boolean) {
  const before = refused.size > 0
  if (failed) refused.add(key)
  else refused.delete(key)
  if (before !== refused.size > 0) listeners.forEach((listener) => listener())
}

export function saveText(key: string, text: string) {
  try {
    localStorage.setItem(key, text)
  } catch {
    makeRoom()
    try {
      localStorage.setItem(key, text)
    } catch (error) {
      console.warn(`${key} not saved`, error)
      note(key, true)
      return false
    }
  }
  note(key, false)
  return true
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const useSavingRefused = () =>
  useSyncExternalStore(
    subscribe,
    () => refused.size > 0,
    () => false,
  )
