import { loadGames, storedGame, storeGame, updateGame, type StoredGame } from '@/app/games'
import { countMoves, mainLine, type Tree } from '@/app/tree'
import type { Game } from '@/app/types'
import type { Side } from '@/utils/shogi'

export type OpenGame = { game: Game; tree?: Tree; userSide: Side }

export const branched = (tree?: Tree) => (tree?.children.length ? tree : undefined)

export const contentOf = ({ start, detectionPreset, detectionResult }: Game) => ({ start, detectionPreset, detectionResult })

export function isKept({ game, tree }: OpenGame) {
  if (tree && countMoves(tree) > mainLine(tree).length) return false
  const moves = game.moves.join(' ')
  return loadGames().some((kept) => kept.start === game.start && kept.moves.join(' ').startsWith(moves))
}

/** Stores an analysis before another game takes its place on the board. */
export function keepAnalysis({ game, tree, userSide }: OpenGame, title: string, players: StoredGame['players']) {
  const kept = branched(tree)
  if (!game.moves.length && !kept) return true
  const moves = kept ? mainLine(kept) : game.moves
  const same = storedGame(game.start, moves)
  if (same) return updateGame(same.id, { tree: kept })
  return storeGame({ id: crypto.randomUUID(), title, savedAt: Date.now(), ...contentOf(game), moves, tree: kept, userSide, players })
}
