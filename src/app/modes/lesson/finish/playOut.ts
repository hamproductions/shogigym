import { STRENGTH, getSettings, type AiStrength } from '@/appearance/settings'
import type { Level } from '@/app/types'
import type { Text } from '@/data/strategies'
import type { Side } from '@/utils/shogi'
import type { GoalKind } from './judgement'
import { smallGoal, type SmallGame } from './smallGames'

export type PlayOrigin = { sfen: string; side: Side; goal: GoalKind; courseId: string; title: Text; aiStrategy?: string; fromGame?: true }
export type PlayOut = (origin: PlayOrigin, opponent: AiStrength, rival?: string) => void

const ORDER = Object.keys(STRENGTH) as AiStrength[]

export const EASIEST = ORDER[0]

export const smallOrigin = (game: SmallGame, from?: PlayOrigin): PlayOrigin => ({
  sfen: game.picture.sfen,
  side: 'sente',
  goal: smallGoal(game),
  courseId: from?.courseId ?? '',
  title: from?.courseId ? from.title : game.name,
})

export function opponentFor(level: Level): AiStrength {
  const { opponent } = getSettings()
  return level === 'new' && ORDER.indexOf(opponent) > ORDER.indexOf('beginner') ? 'beginner' : opponent
}
