import { useSyncExternalStore } from 'react'
import { sharedStore } from '@/utils/sharedStore'

const KEY = 'joseki-practice:sheets:v1'

export type SheetMarks = { pinned: string[]; seen: Record<string, number>; known: Record<string, number> }

const times = (saved: unknown) => ({ ...(saved as Record<string, number> | undefined) })

const store = sharedStore<SheetMarks>(KEY, ({ pinned, seen, known }) => ({
  pinned: Array.isArray(pinned) ? pinned : [],
  seen: times(seen),
  known: times(known),
}))

export const sheetMarks = store.get

export const useSheetMarks = () => useSyncExternalStore(store.subscribe, sheetMarks, sheetMarks)

export const togglePin = (id: string) =>
  store.change((marks) => ({ ...marks, pinned: marks.pinned.includes(id) ? marks.pinned.filter((pinned) => pinned !== id) : [id, ...marks.pinned] }))

export const markSeen = (id: string, now = Date.now()) => store.change((marks) => ({ ...marks, seen: { ...marks.seen, [id]: now } }))

export const markKnown = (id: string, now = Date.now()) => store.change((marks) => ({ ...marks, known: { ...marks.known, [id]: now } }))
