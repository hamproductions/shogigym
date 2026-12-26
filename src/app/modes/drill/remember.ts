import { rememberCheck } from '@/features/is-it-mate/progress'
import { rememberBranch } from '@/features/which-one/rounds'
import { getCard, isDue, putOff, record } from '@/utils/srs'
import type { ReviewItem } from './cards'
import type { Outcome } from './state'
import { rememberTap } from './taps'

/** What an answer does to the date of its card. */
export function remember(card: ReviewItem, outcome: Outcome, played?: string) {
  const right = outcome === 'right'
  if (card.kind === 'win' || (card.kind === 'mistake' && card.mistake.trick)) return
  if (card.kind === 'mistake' && outcome !== 'wrong' && getCard(card.key) && !isDue(card.key)) return
  if (card.kind === 'tap') return rememberTap(card, right)
  if (card.kind === 'check') return rememberCheck(card.id, right)
  if (card.kind === 'branch') return rememberBranch(card, right)
  const course = card.kind === 'position' ? (played && card.sources?.get(played)?.course.id) || card.course.id : undefined
  if (outcome === 'helped') putOff(card.key, course)
  else record(card.key, right, course)
}
