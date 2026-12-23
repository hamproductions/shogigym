import { useSyncExternalStore } from 'react'

const KEY = 'joseki-practice:sheets:v1'

export type SheetMarks = { pinned: string[]; seen: Record<string, number>; known: Record<string, number> }

function load(): SheetMarks {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<SheetMarks>
    return { pinned: Array.isArray(saved.pinned) ? saved.pinned : [], seen: { ...saved.seen }, known: { ...saved.known } }
  } catch {
    return { pinned: [], seen: {}, known: {} }
  }
}

let marks = load()
const listeners = new Set<() => void>()

function save(next: SheetMarks) {
  marks = next
  try {
    localStorage.setItem(KEY, JSON.stringify(marks))
  } catch (error) {
    console.warn('sheet marks not persisted', error)
  }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const sheetMarks = () => marks

export const useSheetMarks = () => useSyncExternalStore(subscribe, sheetMarks, sheetMarks)

export const togglePin = (id: string) =>
  save({ ...marks, pinned: marks.pinned.includes(id) ? marks.pinned.filter((pinned) => pinned !== id) : [id, ...marks.pinned] })

export const markSeen = (id: string, now = Date.now()) => save({ ...marks, seen: { ...marks.seen, [id]: now } })

export const markKnown = (id: string, now = Date.now()) => save({ ...marks, known: { ...marks.known, [id]: now } })
