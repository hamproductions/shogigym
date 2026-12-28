import { getSettings, sparGameOf, type SparGame } from '@/appearance/settings'
import { loadGames } from '@/app/games'
import type { Snapshot } from '@/app/hooks/useModeSwitch'
import type { PlayOrigin } from '@/app/modes/lesson/finish/playOut'
import { savedLevel } from '@/app/hooks/useLevel'
import { currentOpponent, opponentAt, waitingRival, type Opponent } from '@/data/opponents'
import { smallGameAt } from '@/app/modes/lesson/finish/smallGames'
import { sfenAfter } from '@/utils/notation'
import { repetitionOf } from '@/utils/repetition'
import { colorSide, hasLegalMove, positionOf } from '@/utils/shogi'

export type SparConfig = SparGame & {
  rival?: string
  opening?: string
  gameId?: string
  replayPly?: number
  origin?: PlayOrigin
  parked?: Snapshot
  begun?: true
}

type OldConfig = SparConfig & { origin?: PlayOrigin & { parked?: Snapshot } }

export const gameFromSettings = (): SparConfig => {
  const game = sparGameOf(getSettings())
  const { rival, aiStrategy } = waitingRival(game, savedLevel())
  return { ...game, opponent: rival.strength, rival: rival.id, aiStrategy }
}

export const gameAgainst = ({ id, strength }: Opponent): SparConfig => ({ ...sparGameOf(getSettings()), opponent: strength, rival: id })

function namelessGame(): SparConfig {
  const game = sparGameOf(getSettings())
  return { ...game, rival: currentOpponent(game.opponent)?.id }
}

const isSideGame = ({ origin }: SparConfig) => !!origin && (!!origin.fromGame || (origin.goal !== 'first' && !!smallGameAt(origin.sfen)))

const learnerMoved = ({ game, userSide }: Snapshot) => game.moves.length > (colorSide(positionOf(game.start).color) === userSide ? 0 : 1)

function isRunning(snapshot: Snapshot) {
  const { game, resigned, aiEnded, clock } = snapshot
  if (!learnerMoved(snapshot) || resigned || aiEnded || clock?.flagged) return false
  return hasLegalMove(positionOf(sfenAfter(game.start, game.moves))) && !repetitionOf(game.start, game.moves)
}

export function unfinishedGame(snapshot: Snapshot | undefined): Snapshot | undefined {
  if (!snapshot) return undefined
  const { sparGame } = snapshot
  return isRunning(snapshot) && !(sparGame && isSideGame(sparGame)) ? snapshot : sparGame?.parked
}

const withParked = (snapshot: Snapshot, parked: Snapshot | undefined): Snapshot =>
  snapshot.sparGame ? { ...snapshot, sparGame: { ...snapshot.sparGame, parked } } : snapshot

export function changePlaces(now: Snapshot | undefined, parked: Snapshot): Snapshot {
  const next = parked.sparGame?.parked
  return withParked(parked, now && unfinishedGame(now) === now ? withParked(now, next) : next)
}

export const waitingGame = (snapshot: Snapshot) => unfinishedGame(snapshot) ?? snapshot

export const storedSelf = ({ start, moves }: Pick<Snapshot['game'], 'start' | 'moves'>) => {
  const line = moves.join(' ')
  return line ? loadGames().find((game) => game.vsAi && game.start === start && game.moves.join(' ') === line) : undefined
}

export function configOf({ sparGame, game }: Pick<Snapshot, 'sparGame' | 'game'>): SparConfig {
  if (!game.moves.length && !sparGame?.origin && !sparGame?.begun) return { ...gameFromSettings(), parked: sparGame?.parked }
  if (!sparGame) return { ...namelessGame(), gameId: storedSelf(game)?.id }
  const { origin: from, ...config }: OldConfig = sparGame
  const { parked = config.parked, ...origin } = from ?? {}
  const usual = from && smallGameAt(from.sfen) ? opponentAt(config.opponent) : currentOpponent(config.opponent)
  return {
    ...config,
    rival: 'rival' in config ? config.rival : usual?.id,
    gameId: config.gameId ?? storedSelf(game)?.id,
    origin: from && (origin as PlayOrigin),
    parked,
  }
}
