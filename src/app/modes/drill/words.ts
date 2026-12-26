import type { TFunction } from 'i18next'
import { readsNotation } from '@/app/modes/lesson/guide/notation'
import { expectedMoves, reviewedSfen, type ReviewItem } from '@/app/practice'
import { pieceName } from '@/utils/pieceValues'
import { moveText } from '@/utils/shogi'
import { runsFar } from './pieces'
import { answerReason } from './questions'
import { answeredOf, countOf, type DrillState } from './state'
import type { TapCard } from './useTapCard'

type Words = {
  t: TFunction
  lang: string
  drill: DrillState | null
  item: ReviewItem | undefined
  question: string
  taps: TapCard
  selected: boolean
  gameText: string
}

function tapVerdict(words: Words, item: Extract<ReviewItem, { kind: 'tap' }>) {
  const { t, drill, taps } = words
  if (taps.found < taps.total) return t('cards.greenSquares')
  return drill?.result === 'wrong' && item.piece ? t('cards.foundLate', { piece: pieceName(item.piece) }) : t('cards.foundAll')
}

/** What the answer was worth, in one line. Empty while the card is open. */
export function verdictOf(words: Words): string {
  const { t, drill, item } = words
  if (!drill?.result || !item || item.kind === 'check' || item.kind === 'branch') return ''
  if (item.kind === 'tap') return tapVerdict(words, item)
  if (item.kind === 'win') return t('cards.won')
  if (words.gameText) return words.gameText
  if (item.kind === 'position' && !readsNotation(item.course)) {
    const why = answerReason(item, words.lang)
    if (drill.result === 'wrong' && !drill.fixed) return why ? `${t('cards.aside.follow')} ${why}` : t('cards.aside.follow')
    return why ? `${t('cards.right')} ${why}` : t('cards.right')
  }
  const move = moveText(reviewedSfen(item), expectedMoves(item)[0])
  if (drill.fixed) return t('cards.fixed')
  if (drill.result === 'wrong' && item.kind === 'position' && item.accept.length > 1) return t('cards.oneMove', { move })
  if (drill.result === 'wrong') return t(drill.shown ? 'cards.answerIs' : 'cards.rightMove', { move })
  return drill.other ? t('cards.goodToo', { move }) : t('cards.right')
}

export function untilText(t: TFunction, ms: number) {
  const minutes = Math.max(1, Math.ceil(ms / 60000))
  if (minutes < 60) return t('review.inMin', { minutes })
  const hours = Math.round(minutes / 60)
  if (hours < 48) return t('review.inH', { hours })
  return t('review.inDays', { count: Math.round(hours / 24) })
}

export function doneTitle(t: TFunction, drill: DrillState) {
  const [answered, right] = [answeredOf(drill), countOf(drill, 'right')]
  if (!answered) return t('cards.skippedAll')
  if (!right) return t('cards.practised', { count: answered })
  return right === answered ? t('cards.allRight', { count: answered }) : t('cards.someRight', { right, total: answered })
}

function tapStrip({ t, question, taps }: Words, { piece }: Extract<ReviewItem, { kind: 'tap' }>) {
  if (taps.missShort) return taps.missShort
  if (piece && taps.found) return t('cards.squaresLeft', { piece: pieceName(piece), count: taps.total - taps.found })
  if (taps.total < 2 || (piece && runsFar(piece))) return question
  return `${question} ${t('tasks.found', { found: taps.found, total: taps.total })}`
}

/** The single line under the board on a phone. While a card is open it is the question and nothing else. */
export function stripOf(words: Words): string {
  const { t, drill, item, question } = words
  if (!drill || !item) return drill?.items.length ? doneTitle(t, drill) : t('app.pickWhatToReview')
  if (drill.checking) return t('app.checkingThatMove')
  if (drill.result) return verdictOf(words)
  if (item.kind === 'tap') return tapStrip(words, item)
  if (drill.aside) return t(`cards.aside.${drill.aside}`)
  if (words.selected) return t('cards.selected')
  if (drill.queue === 'new') return t('review.newPositionPlayGreenArrow', { move: moveText(reviewedSfen(item), expectedMoves(item)[0]) })
  return question
}
