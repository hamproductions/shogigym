import { Square } from 'tsshogi'
import { MENTION_OPACITY, mentionColor, mentionedSquares } from '@/app/modes/lesson/figureMarks'
import { expectedMoves } from '@/app/practice'
import type { BoardArrow } from '@/rendering/Board3D'
import type { CheckCard } from '@/features/is-it-mate/useCheckCard'
import type { BranchQuiz } from '@/features/which-one/useBranchCard'
import type { ReviewItem } from './cards'
import type { DrillState } from './state'
import type { TapCard } from './useTapCard'

const LESSON_GREEN = '#4f8a2a'
const SOLVED = { color: 0x4f8a2a, opacity: 0.5 }

type Cards = { taps: TapCard; check: CheckCard; which: BranchQuiz }
type Seen = Cards & { drill: DrillState | null; item: ReviewItem | undefined; learning: boolean }

export function arrowsOf({ drill, item, learning, taps, check, which }: Seen, atCard: boolean): BoardArrow[] {
  if (item?.kind === 'check') return check.arrows
  if (item?.kind === 'branch') return which.arrows
  if (!item || !atCard) return []
  if (item.kind === 'tap') return taps.arrows
  const pointed = (drill?.result === 'wrong' && !drill.fixed) || learning || drill?.hint === 2
  return pointed ? [{ usi: expectedMoves(item)[0], color: LESSON_GREEN }] : []
}

export function heatOf(
  { drill, item, taps, check, which }: Seen,
  { question, lastMove, gameText }: { question: string; lastMove?: string; gameText?: string },
) {
  if (!item) return []
  if (item.kind === 'tap') return taps.heat
  if (item.kind === 'check') return check.heat
  if (item.kind === 'branch') return which.heat
  const named = mentionedSquares(gameText || (drill?.result ? '' : question))
  const heat = named.map((usi) => ({ square: Square.newByUSI(usi)!, color: mentionColor(named, usi)!, opacity: MENTION_OPACITY }))
  const landed = drill?.result === 'right' || drill?.fixed ? lastMove?.slice(2, 4) : undefined
  if (landed && !named.includes(landed)) heat.push({ square: Square.newByUSI(landed)!, ...SOLVED })
  return heat
}
