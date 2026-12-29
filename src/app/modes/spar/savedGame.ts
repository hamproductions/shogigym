import { TIME_CONTROLS } from '@/appearance/settings'
import type { Snapshot } from '@/app/hooks/useModeSwitch'
import type { Tree } from '@/app/tree'
import { otherSide, type Side } from '@/utils/shogi'
import { configOf, storedSelf, type SparConfig } from './game'
import type { ClockState } from './useGameClock'
import type { AiEnd } from './useSpar'

export type SavedGame = {
  start: string
  moves: string[]
  cursor: number
  userSide: Side
  tree?: Tree
  resigned?: boolean
  aiEnded?: AiEnd
  sparGame?: SparConfig
  clock?: ClockState
  gameId?: string
  opened?: Tree
}

export const savedSpar = ({ game, cursor, userSide, tree, resigned, aiEnded, sparGame, clock }: Snapshot): SavedGame => ({
  start: game.start,
  moves: game.moves,
  cursor,
  userSide,
  tree,
  resigned: resigned || undefined,
  aiEnded,
  sparGame,
  clock,
})

export const snapshotOf = ({ start, moves, cursor, userSide, tree, resigned, aiEnded, sparGame, clock, gameId, opened }: SavedGame): Snapshot => ({
  game: { start, moves },
  cursor,
  userSide,
  flipped: userSide === 'gote',
  course: null,
  lessonMode: 'study',
  score: { right: 0, wrong: 0 },
  tree,
  resigned,
  aiEnded,
  sparGame,
  clock,
  gameId,
  opened,
})

function clockOf({ game, clock, sparGame, userSide, resigned, aiEnded }: Snapshot): ClockState | undefined {
  const { main, byoyomi } = TIME_CONTROLS[sparGame?.timeControl ?? 'none'] ?? TIME_CONTROLS.none
  const result = storedSelf(game)?.result
  if (clock || resigned || aiEnded || !(main + byoyomi) || (result !== 'time' && result !== 'win')) return clock
  const flagged = result === 'time' ? userSide : otherSide(userSide)
  return { sente: main * 1000, gote: main * 1000, byo: 0, [flagged]: 0, flagged }
}

export function restoredSpar(saved: SavedGame): Snapshot {
  const snapshot = snapshotOf(saved)
  const sparGame = configOf(snapshot)
  const { parked } = sparGame
  return {
    ...snapshot,
    clock: clockOf(snapshot),
    sparGame: { ...sparGame, parked: parked && restoredSpar(savedSpar(parked)) },
  }
}

let known: string | undefined

const textOf = (saved: SavedGame | undefined) => JSON.stringify(saved)

export const knowSpar = (saved: SavedGame | undefined) => {
  known = textOf(saved)
}

export const changedElsewhere = (stored: SavedGame | undefined) => !!stored && textOf(stored) !== known

export const mayWrite = (stored: SavedGame | undefined, mine: SavedGame) => textOf(mine) !== known && (!changedElsewhere(stored) || document.hasFocus())
