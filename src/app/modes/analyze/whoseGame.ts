import { gameRole, outcomeOf, type StoredGame } from '@/app/games'
import type { Game } from '@/app/types'
import type { Side } from '@/utils/shogi'

const TURNED = { won: 'lost', lost: 'won', drawn: 'drawn' } as const

/** Whether the side the board is seen from is the learner's, and how the game ended for that side. */
export function whoseGame(stored: StoredGame | undefined, seen: Side) {
  const study = stored?.role === 'study'
  const theirs = !!stored?.vsAi && stored.userSide !== seen
  const result = outcomeOf(stored)
  return {
    study,
    mine: !study && !theirs,
    result: result && theirs ? TURNED[result] : result,
    timedOut: stored?.result === 'time' || !!stored?.detectionResult?.timeout,
  }
}

/** The stored game itself, also while a variation of it is on the board. A study that has grown since is read as it stands. */
export function finishedGame(stored: StoredGame | undefined, game: Game): Game {
  if (!stored?.moves.length) return game
  const { start, moves, detectionPreset, detectionResult } = stored
  const grown = gameRole(stored) === 'study' && game.moves.length > moves.length && moves.every((usi, i) => usi === game.moves[i])
  return grown ? game : { start, moves, detectionPreset, detectionResult }
}
