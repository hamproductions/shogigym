import { loadGames, storeGame, type GameResult } from '@/app/games'
import { addPath, emptyTree, withStored } from '@/app/tree'
import { branched, contentOf, type OpenGame } from './keptGame'

export function keepLive({ game, tree, userSide }: OpenGame, known: string | undefined, title: string, result?: GameResult) {
  const stored = known ? loadGames().find((kept) => kept.id === known) : undefined
  const again = !!stored?.result && !result
  const existing = again ? undefined : stored
  const id = (!again && known) || `ai-${Date.now().toString(36)}`
  // A move that was taken back is still in the stored line, and that line must not return as a variation.
  const lastLine = existing && addPath(emptyTree(), existing.moves)
  const ok = storeGame({
    ...existing,
    id,
    title: existing?.title ?? title,
    savedAt: existing?.savedAt ?? Date.now(),
    ...contentOf(game),
    moves: game.moves,
    tree: branched(tree && withStored(addPath(tree, game.moves), existing?.tree, lastLine)) ?? existing?.tree,
    userSide,
    result,
    vsAi: true,
  })
  return { id, ok }
}
