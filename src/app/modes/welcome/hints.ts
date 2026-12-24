import { useEffect, useSyncExternalStore } from 'react'

export type HintId = 'teachMe' | 'tapPiece' | 'hand' | 'promote' | 'takeBack' | 'sheets'

const FIRST: HintId[] = ['promote', 'takeBack']
const UNREAD_MS = 3000

const KEY = 'joseki-practice:hints:v1'

let seen: Set<string> | null = null
let active: HintId | null = null
const leaving = new Set<HintId>()
let since = 0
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
  leaving.delete(id)
  seen ??= stored()
  if (seen.has(id) || (active && (!FIRST.includes(id) || FIRST.includes(active)))) return
  forgetUnread()
  active = id
  since = Date.now()
  seen.add(id)
  remember()
  emit()
}

function remember() {
  try {
    localStorage.setItem(KEY, JSON.stringify([...(seen ?? [])]))
  } catch (error) {
    console.warn('hint not remembered', error)
  }
}

function forgetUnread() {
  if (!active || Date.now() - since > UNREAD_MS) return
  seen?.delete(active)
  remember()
}

export function closeHint(id?: HintId) {
  if (!active || (id && active !== id)) return
  active = null
  emit()
}

function release(id: HintId) {
  leaving.add(id)
  queueMicrotask(() => {
    if (!leaving.delete(id)) return
    if (active === id) forgetUnread()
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

export const useActiveHint = () => useSyncExternalStore(subscribe, current, none)

export function useHint(id: HintId, when = true) {
  const now = useActiveHint()
  const free = now === null
  useEffect(() => {
    if (!when) return
    offer(id)
    return () => release(id)
  }, [id, when, free])
  return { shown: now === id, close: () => closeHint(id) }
}
