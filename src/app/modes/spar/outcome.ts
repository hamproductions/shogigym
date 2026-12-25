import i18n from '@/utils/i18n'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { GameResult } from '@/app/games'
import type { Side } from '@/utils/shogi'
import type { AiEnd } from './useSpar'

export type Outcome = 'won' | 'lost' | 'drawn'
export type TurnWords = { text: string; bright: boolean }

type Ending = {
  mated: boolean
  turn: Side
  userSide: Side
  repeated: 'draw' | 'win' | 'loss' | null
  aiEnded: AiEnd | null
  resigned: boolean
  flagged: Side | null
}

const REPEATED = { draw: 'drawn', win: 'won', loss: 'lost' } as const

export function outcomeOf({ mated, turn, userSide, repeated, aiEnded, resigned, flagged }: Ending): Outcome | null {
  if (mated) return turn === userSide ? 'lost' : 'won'
  if (repeated) return REPEATED[repeated]
  if (aiEnded) return aiEnded === 'resign' ? 'won' : 'lost'
  if (resigned) return 'lost'
  if (flagged) return flagged === userSide ? 'lost' : 'won'
  return null
}

export const resultRate = (outcome: Outcome, userSide: Side) => (outcome === 'drawn' ? 0.5 : Number((outcome === 'won') === (userSide === 'sente')))

export function resultOf(ending: Ending): GameResult | null {
  const outcome = outcomeOf(ending)
  if (!outcome || outcome === 'won') return outcome && 'win'
  if (outcome === 'drawn') return 'draw'
  if (ending.mated || ending.repeated || ending.aiEnded) return 'loss'
  return ending.resigned ? 'resigned' : 'time'
}

export function turnWords({ position, atEnd, preview, opponentMoving, userTurn }: BoardSession, outcome: Outcome | null): TurnWords | null {
  if (preview) return null
  const words = (key: string, bright = false) => ({ text: i18n.t(`playing.turn.${key}`), bright })
  if (!atEnd) return words('back')
  if (outcome) return words(outcome, outcome === 'won')
  if (opponentMoving || !userTurn) return words('theirs')
  return words(position.checked ? 'check' : 'yours', true)
}
