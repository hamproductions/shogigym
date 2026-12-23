import { useEffect, useSyncExternalStore } from 'react'

export type HintId = 'tapPiece' | 'hand' | 'promote' | 'takeBack' | 'sheets'

const KEY = 'joseki-practice:hints:v1'

let seen: Set<string> | null = null
let active: HintId | null = null
let leaving: HintId | null = null
const listeners = new Set<() => void>()

function stored() {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return new Set<string>(Array.isArray(list) ? list : [])
  } catch {
    return new Set<string>()
  }
}

const emit = () => listeners.forEach((listener) => listener())

function offer(id: HintId) {
  if (leaving === id) leaving = null
  seen ??= stored()
  if (active || seen.has(id)) return
  active = id
  seen.add(id)
  try {
    localStorage.setItem(KEY, JSON.stringify([...seen]))
  } catch (error) {
    console.warn('hint not remembered', error)
  }
  emit()
}

export function closeHint(id?: HintId) {
  if (!active || (id && active !== id)) return
  active = null
  emit()
}

function release(id: HintId) {
  leaving = id
  queueMicrotask(() => {
    if (leaving !== id) return
    leaving = null
    closeHint(id)
  })
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const current = () => active
const none = () => null

export function useHint(id: HintId, when = true) {
  const now = useSyncExternalStore(subscribe, current, none)
  const free = now === null
  useEffect(() => {
    if (!when) return
    offer(id)
    return () => release(id)
  }, [id, when, free])
  return { shown: now === id, close: () => closeHint(id) }
}
