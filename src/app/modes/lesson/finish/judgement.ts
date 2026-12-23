import { PieceType } from 'tsshogi'
import { scoreForSide, scoreWinRate } from '@/utils/analysis'
import type { Score } from '@/utils/engine'
import { colorSide, positionOf, sideColor, type Side } from '@/utils/shogi'

export type Verdict = 'mate' | 'winning' | 'better' | 'little' | 'even' | 'harder' | 'behind'
export type GoalKind = 'mate' | 'win' | 'press' | 'rook' | 'drop' | 'even' | 'hold' | 'open' | 'first' | 'small'
export type Judgement = { verdict: Verdict; rate: number; goal: GoalKind }

const SHORT_MATE = 9
const CAMP = 3
export const HOLD_MOVES = 20

function verdictOf(rate: number): Verdict {
  if (rate >= 0.9) return 'winning'
  if (rate >= 0.7) return 'better'
  if (rate >= 0.55) return 'little'
  if (rate > 0.45) return 'even'
  return rate > 0.3 ? 'harder' : 'behind'
}

const isMine = (sfen: string, side: Side, types: PieceType[], enemyCamp = false) => {
  const { board } = positionOf(sfen)
  return board
    .listSquaresByColor(sideColor(side))
    .some((square) => types.includes(board.at(square)!.type) && (!enemyCamp || (side === 'sente' ? square.rank : 10 - square.rank) <= CAMP))
}

function evenGoal(sfen: string, side: Side): GoalKind {
  if (isMine(sfen, side, [PieceType.DRAGON])) return 'even'
  if (isMine(sfen, side, [PieceType.ROOK])) return 'rook'
  return positionOf(sfen).hand(sideColor(side)).count(PieceType.ROOK) ? 'drop' : 'even'
}

export function judge(sfen: string, side: Side, score: Score): Judgement {
  const mine = scoreForSide(score, colorSide(positionOf(sfen).color), side)
  const rate = scoreWinRate(mine)
  if ('mate' in mine && mine.mate > 0 && mine.mate <= SHORT_MATE) return { verdict: 'mate', rate, goal: 'mate' }
  const verdict = verdictOf(rate)
  const goals: Record<Exclude<Verdict, 'even'>, GoalKind> = { mate: 'win', winning: 'win', better: 'win', little: 'press', harder: 'hold', behind: 'hold' }
  return { verdict, rate, goal: verdict === 'even' ? evenGoal(sfen, side) : goals[verdict] }
}

export function goalReached(goal: GoalKind, sfens: string[], side: Side) {
  const now = sfens.at(-1)!
  if (goal === 'rook') return isMine(now, side, [PieceType.DRAGON])
  if (goal === 'drop') return isMine(now, side, [PieceType.ROOK, PieceType.DRAGON], true)
  return goal === 'hold' && sfens.length > HOLD_MOVES
}
