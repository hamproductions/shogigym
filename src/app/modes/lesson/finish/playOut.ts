import { STRENGTH, getSettings, type AiStrength, type SparGame } from '@/appearance/settings'
import type { Snapshot } from '@/app/hooks/useModeSwitch'
import type { Level } from '@/app/types'
import type { Text } from '@/data/strategies'
import { hasLegalMove, positionOf, type Side } from '@/utils/shogi'
import { sfenAfter } from '@/utils/notation'
import type { GoalKind } from './judgement'

export type PlayOrigin = { sfen: string; side: Side; goal: GoalKind; courseId: string; title: Text; parked?: Snapshot }
export type SparConfig = SparGame & { origin?: PlayOrigin }
export type PlayOut = (origin: PlayOrigin, opponent: AiStrength) => void

const ORDER = Object.keys(STRENGTH) as AiStrength[]

export const EASIEST = ORDER[0]

export function opponentFor(level: Level): AiStrength {
  const { opponent } = getSettings()
  return level === 'new' && ORDER.indexOf(opponent) > ORDER.indexOf('beginner') ? 'beginner' : opponent
}

export function unfinishedGame(snapshot: Snapshot | undefined): Snapshot | undefined {
  if (!snapshot) return undefined
  const config: SparConfig | undefined = snapshot.sparGame
  if (config?.origin) return config.origin.parked
  const { game, resigned, aiEnded } = snapshot
  if (!game.moves.length || resigned || aiEnded) return undefined
  return hasLegalMove(positionOf(sfenAfter(game.start, game.moves))) ? snapshot : undefined
}
