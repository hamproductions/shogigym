import { isRoundPiece, type ReviewItem, type ReviewQueue } from './cards'

const SECOND_TRIES = 3

/** `again` was missed first and found from memory at the end of the round. */
export type Outcome = 'right' | 'wrong' | 'helped' | 'again'
/** Why a move was turned down without counting against the card. */
export type Aside = 'fine' | 'unsure' | 'follow' | 'rookPawn' | 'advancedPawn'

export type DrillState = {
  queue: ReviewQueue
  items: ReviewItem[]
  index: number
  /** Counts every card put on the board, so that a second try starts empty. */
  turn: number
  base: number
  result: null | 'right' | 'wrong'
  retry: boolean
  /** 1 shows the piece, 2 shows the move. */
  hint: number
  checking: boolean
  aside?: Aside
  /** The learner's own move when it was good, but not the one on the card. */
  other?: string
  fixed?: boolean
  /** The learner asked for the answer. */
  shown?: boolean
  outcomes: (Outcome | undefined)[]
  /** The missed cards still to come once more, the open one first. */
  again?: number[]
}

export const cardOf = (drill: DrillState | null) => drill?.items[drill.index]

export const placeOf = (drill: DrillState | null) => (drill ? `${drill.turn}|${cardOf(drill)?.key ?? ''}` : '')

const WORSE: Outcome[] = ['right', 'again', 'helped', 'wrong']

const worst = (a?: Outcome, b?: Outcome) => (a && b ? WORSE[Math.max(WORSE.indexOf(a), WORSE.indexOf(b))] : (a ?? b))

/** The pieces of a mixed review are one round and take one place, as in the plan of the day. */
function placeNames({ items, queue }: Pick<DrillState, 'items' | 'queue'>) {
  const mixed = queue !== 'pieces'
  return items.map((item, i) => (mixed && isRoundPiece(item) ? 'round' : `${item.key}|${i}`))
}

export function placesOf(drill: DrillState) {
  const places = new Map<string, Outcome | undefined>()
  placeNames(drill).forEach((place, i) => places.set(place, worst(places.get(place), drill.outcomes[i])))
  return [...places].map(([place, outcome]) => ({ place, outcome }))
}

/** "Card 3 of 10". */
export function cardNumber(drill: DrillState) {
  const names = placeNames(drill)
  return { value: new Set(names.slice(0, drill.index + 1)).size, itemsCount: new Set(names).size }
}

/** "Piece 2 of 3" inside a mixed review. */
export function pieceNumber({ items, index, queue }: DrillState) {
  const pieces = items.filter(isRoundPiece)
  if (pieces.length < 2 || queue === 'pieces' || !isRoundPiece(items[index])) return undefined
  return { value: pieces.indexOf(items[index]) + 1, total: pieces.length }
}

export const countOf = (drill: DrillState, wanted: Outcome) => placesOf(drill).filter(({ outcome }) => outcome === wanted).length

export const answeredOf = (drill: DrillState) => placesOf(drill).filter(({ outcome }) => outcome).length

const missed = ({ queue, outcomes }: DrillState) =>
  queue === 'new' || queue === 'pieces' ? [] : outcomes.flatMap((outcome, i) => (outcome === 'wrong' ? [i] : [])).slice(0, SECOND_TRIES)

export const askedAgain = (drill: DrillState) => !drill.retry && missed(drill).includes(drill.index)

/** The place of the next card. After the last one the missed cards come once more. */
export function following(drill: DrillState): { index: number; again?: number[] } {
  const { items, index, again } = drill
  if (!again && index + 1 < items.length) return { index: index + 1 }
  const rest = again ? again.slice(1) : missed(drill)
  return { index: rest[0] ?? items.length, again: rest }
}
