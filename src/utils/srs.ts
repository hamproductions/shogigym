import { InitialPositionSFEN } from 'tsshogi'
import { endOfPracticeDay, startOfPracticeDay } from '@/app/daily'
import { LADDER } from './reviewTimes'
import { sharedStore } from './sharedStore'

export { LADDER } from './reviewTimes'

export type Card = {
  key: string
  level: number
  due: number
  mistakes: number
  reviews: number
  reviewedAt?: number
  lastCorrect?: boolean
  course?: string
}

const STORAGE_KEY = 'joseki-practice:srs:v2'

type Cards = Record<string, Card>

export const cardKey = (scope: string, id: string) => `${scope}#${id}`

export const positionKey = (sfen: string) => cardKey('pos', sfen.split(' ').slice(0, 3).join(' '))

export const FIRST_POSITION = positionKey(InitialPositionSFEN.STANDARD)
const LEGACY_FIRST = new Set(['lesson-rules-game-1', 'lesson-rules-setup-3', 'lesson-rules-setup-5'])

function usable(saved: Record<string, unknown>) {
  const cards = Object.fromEntries(Object.entries(saved).filter(([, card]) => !!card && typeof (card as Card).due === 'number')) as Cards
  const original = cards[FIRST_POSITION]
  if (original?.course && LEGACY_FIRST.has(original.course)) {
    const key = cardKey('first', original.course)
    cards[key] ??= { ...original, key }
  }
  return cards
}

const store = sharedStore<Cards>(STORAGE_KEY, usable)

export const subscribe = store.subscribe

export const getCard = (key: string): Card | undefined => store.get()[key]

function grade(key: string, correct: boolean, course: string | undefined, now: number, afterHint: boolean) {
  store.change((cards) => {
    const card = cards[key] ?? { key, level: 0, due: now, mistakes: 0, reviews: 0 }
    const level = correct ? Math.min(card.level + 1, LADDER.length) : 1
    return {
      ...cards,
      [key]: {
        ...card,
        level,
        due: now + LADDER[level - 1],
        mistakes: card.mistakes + (correct ? 0 : 1),
        reviews: afterHint && card.reviews ? card.reviews : card.reviews + 1,
        reviewedAt: now,
        lastCorrect: correct,
        course: course ?? card.course,
      },
    }
  })
}

export function record(key: string, correct: boolean, course?: string, now = Date.now()) {
  grade(key, correct, course, now, false)
}

export function recordMiss(key: string, course: string | undefined, afterHint: boolean, now = Date.now()) {
  grade(key, false, course, now, afterHint)
}

/** Solved with a hint: the level stays and the card leaves today's pile. */
export function putOff(key: string, course?: string, now = Date.now()) {
  store.change((cards) => {
    const card = cards[key] ?? { key, level: 1, due: now, mistakes: 0, reviews: 0, lastCorrect: false, course }
    const due = Math.max(now + LADDER[0], card.level > 1 ? endOfPracticeDay(now) : 0)
    return { ...cards, [key]: { ...card, due, reviewedAt: now, reviews: card.reviews + 1 } }
  })
}

export const dueAt = ({ level, due }: Pick<Card, 'level' | 'due'>) => (level > 1 ? startOfPracticeDay(due) : due)

export const isDueCard = ({ level, due }: Pick<Card, 'level' | 'due'>, now = Date.now()) => (level > 1 ? due < endOfPracticeDay(now) : due <= now)

export const isDue = (key: string, now = Date.now()) => {
  const card = getCard(key)
  return !!card && isDueCard(card, now)
}

/** A right answer before its time changes nothing; a miss always counts. */
export function recordWhenDue(key: string, correct: boolean, course?: string, now = Date.now()) {
  if (!correct || !getCard(key) || isDue(key, now)) record(key, correct, course, now)
}

export const isLearned = (card: Card | undefined) => !!card && (card.lastCorrect ?? card.mistakes === 0)

export const isDifficult = (card: Card) => card.mistakes >= 3 && card.level < 4

export const cardStore = store.get

export function importProgress(json: string) {
  store.change(() => usable(JSON.parse(json)))
}
