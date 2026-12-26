import type { Move } from 'tsshogi'
import type { SmallGame } from '@/app/modes/lesson/finish/smallGames'
import type { AiStrength } from '@/appearance/settings'
import { legalMoves } from '@/utils/attackers'
import { HABITS, type Habits } from '@/utils/opponentMove'
import { positionOf } from '@/utils/shogi'

export type Objective = Pick<SmallGame, 'kind' | 'take'>

export const scores = ({ kind }: Objective, move: Move) => (kind === 'race' ? move.promote : kind === 'take' && !!move.capturedPieceType)

export const oneAway = ({ kind, take }: Objective, taken: number) => kind === 'race' || (kind === 'take' && taken + 1 === take)

export function goalMove(
  sfen: string,
  small: Objective,
  taken: number,
  strength: AiStrength,
  habits: Habits | undefined = HABITS[strength],
  random = Math.random,
) {
  if (!oneAway(small, taken)) return
  const wins = legalMoves(positionOf(sfen)).filter((move) => scores(small, move))
  if (!wins.length) return
  if (small.kind === 'take' && (strength === 'first' || strength === 'novice') && habits && random() >= habits.take) return
  return wins[Math.floor(random() * wins.length)].usi
}
