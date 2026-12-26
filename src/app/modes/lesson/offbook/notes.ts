import { useSyncExternalStore } from 'react'
import type { Text } from '@/data/strategies'
import { strip } from '@/utils/book'
import { saveText } from '@/utils/saving'
import { savedList } from '@/utils/saved'
import { applyUsi, type Side } from '@/utils/shogi'

export type OffBookNote = { id: string; at?: number; course: string; title: Text; sfen: string; reply: string; answer: string; side: Side; text: Text }

const KEY = 'joseki-practice:off-book-notes:v1'
const LIMIT = 60

const isSide = (side: unknown): side is Side => side === 'sente' || side === 'gote'

const isText = (text?: Text) => typeof text?.ja === 'string' && typeof text.en === 'string'

function drawable({ id, course, title, sfen, reply, answer, side, text }: OffBookNote) {
  try {
    const asked = applyUsi(sfen, reply)
    return [id, course].every((name) => typeof name === 'string') && isText(title) && isText(text) && isSide(side) && !!asked && !!applyUsi(asked, answer)
  } catch {
    return false
  }
}

const load = () => savedList<OffBookNote>(KEY).filter(drawable)

let notes = load()
const listeners = new Set<() => void>()

export function keepNote(note: Omit<OffBookNote, 'id'>) {
  const id = `${strip(note.sfen)}:${note.reply}`
  if (notes[0]?.id === id && notes[0].text.ja === note.text.ja) return
  const added = { ...note, id, at: Date.now() }
  notes = [added, ...load().filter((other) => other.id !== id)].slice(0, LIMIT)
  saveText(KEY, JSON.stringify(notes))
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const useOffBookNotes = () =>
  useSyncExternalStore(
    subscribe,
    () => notes,
    () => notes,
  )
