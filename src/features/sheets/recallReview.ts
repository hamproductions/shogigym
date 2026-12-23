import { applyUsi, hasLegalMove, positionOf } from '@/utils/shogi'
import { cardKey, cardStore, importProgress, type Card } from '@/utils/srs'
import { hasSheet, loadSheet, recallCards, type RecallCard } from './useSheets'
import type { Sheet } from './types'

export type SheetReviewItem = { kind: 'sheet'; key: string; sheet: Sheet; card: RecallCard['card'] }
type AnswerBoard = RecallCard['card']['board']

const PREFIX = cardKey('sheet', '')
const OLD_KEY = /^sheet#([^:]+):(\d+)$/
const ready = new Map<string, Map<string, SheetReviewItem>>()

const mates = (sfen: string, usi: string) => {
  const next = applyUsi(sfen, usi)
  const position = next && positionOf(next)
  return !!position && position.checked && !hasLegalMove(position)
}

export const isRight = ({ sfen, answer }: AnswerBoard, usi: string) => usi === answer || (mates(sfen, answer) && mates(sfen, usi))

export const sheetKey = (id: string, { sfen, answer }: AnswerBoard) => cardKey('sheet', `${id}:${sfen.split(' ').slice(0, 3).join(' ')}|${answer}`)

const sheetIdOf = (key: string) => key.slice(PREFIX.length).split(':')[0]

const storedCards = () => Object.values(cardStore()).filter((card) => card.key.startsWith(PREFIX))

export function adoptOldKeys(sheet: Sheet) {
  const old = Object.keys(cardStore()).filter((key) => OLD_KEY.exec(key)?.[1] === sheet.id)
  if (!old.length) return
  const cards = { ...cardStore() }
  const byNumber = new Map(recallCards(sheet).map(({ n, card }) => [n, sheetKey(sheet.id, card.board)]))
  for (const key of old) {
    const next = byNumber.get(Number(OLD_KEY.exec(key)![2]))
    if (next && !cards[next]) cards[next] = { ...cards[key], key: next }
    delete cards[key]
  }
  importProgress(JSON.stringify(cards))
}

export async function loadSheetReview(keep: (card: Card) => boolean = () => true) {
  const ids = new Set(
    storedCards()
      .filter(keep)
      .map((card) => sheetIdOf(card.key)),
  )
  await Promise.all(
    [...ids].filter(hasSheet).map((id) =>
      loadSheet(id).then(
        (sheet) => {
          adoptOldKeys(sheet)
          if (ready.has(id)) return
          const items = recallCards(sheet).map(({ card }): SheetReviewItem => ({ kind: 'sheet', key: sheetKey(id, card.board), sheet, card }))
          ready.set(id, new Map(items.map((item) => [item.key, item])))
        },
        (error) => console.warn('cheat sheet not loaded for review', error),
      ),
    ),
  )
}

export const sheetReviews = (keep: (card: Card) => boolean = () => true) =>
  storedCards()
    .filter(keep)
    .sort((a, b) => a.due - b.due)
    .flatMap((card) => ready.get(sheetIdOf(card.key))?.get(card.key) ?? [])
