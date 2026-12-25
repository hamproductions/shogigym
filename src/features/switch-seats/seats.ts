import { isFinished } from '@/app/path'
import { finishedChapters } from '@/data/curriculum'

/** A mistake of the learner in the lesson `unit`, seen from the other side: `mistake` was just played, `answer` is the move that uses it. */
export type Seat = { id: string; sfen: string; mistake: string; answer: string; also?: string[]; line: string[]; unit: string }
export type SeatPlace = { at: number; total: number; again?: boolean }

export const SEATS = 'switch'

let seats: Seat[] = []
let loading: Promise<Seat[]> | null = null

export function loadSeats() {
  if (!loading) {
    loading = import('@/data/switch-seats.json').then((module) => (seats = module.default))
    loading.catch(() => (loading = null))
  }
  return loading
}

/** Only mistakes from lessons the learner has finished, the easiest first. */
export function openSeats() {
  if (!seats.length) return []
  const finished = finishedChapters()
  const open = new Set([...new Set(seats.map(({ unit }) => unit))].filter((unit) => isFinished([unit], finished)))
  return seats.filter(({ unit }) => open.has(unit))
}
