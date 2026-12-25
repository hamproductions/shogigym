import { store, stored } from '@/app/modes/lesson/reading'
import { sheetKey } from './recallReview'
import { recallCards, type RecallCard } from './useSheets'
import type { RecallState } from './useSheetRecall'
import type { Sheet } from './types'

const ROUND_KEY = 'joseki-practice:recall:v1'

export type SavedRound = { id: string; queue: string[]; total: number; at: number; missed: string[]; starred: boolean }

export function savedRound(): SavedRound | null {
  try {
    return JSON.parse(stored(ROUND_KEY) ?? 'null') as SavedRound | null
  } catch {
    return null
  }
}

export function saveRound(state: RecallState | null) {
  if (!state) return store(ROUND_KEY, null)
  const { sheet, queue, total, at, status, missed, starred } = state
  const keys = (cards: RecallCard[]) => cards.map(({ card }) => sheetKey(sheet.id, card.board))
  const round: SavedRound = { id: sheet.id, queue: keys(queue), total, at: status === 'asking' ? at : at + 1, missed: keys(missed), starred }
  return store(ROUND_KEY, JSON.stringify(round))
}

export function continuedRound(sheet: Sheet, { queue: keys, total, at, missed, starred }: SavedRound): RecallState | null {
  const byKey = new Map(recallCards(sheet).map((entry) => [sheetKey(sheet.id, entry.card.board), entry]))
  const cardsOf = (wanted: string[]) => wanted.flatMap((key) => byKey.get(key) ?? [])
  const queue = cardsOf(keys)
  if (!queue.length || queue.length !== keys.length) return null
  const finished = at >= queue.length
  return {
    sheet,
    queue,
    total,
    at: finished ? queue.length - 1 : at,
    status: finished ? 'finished' : 'asking',
    missed: cardsOf(missed),
    starred,
    hint: false,
  }
}
