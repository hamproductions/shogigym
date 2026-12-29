import { loadGames, storeGame, type GameResult } from '@/app/games'
import { addPath, withStored } from '@/app/tree'
import { branched, contentOf, type OpenGame } from './keptGame'

export function keepLive({ game, tree, userSide }: OpenGame, known: string | undefined, title: string, result?: GameResult) {
  const stored = known ? loadGames().find((kept) => kept.id === known) : undefined
  const again = !!stored?.result && !result
  const existing = again ? undefined : stored
  const id = (!again && known) || `ai-${Date.now().toString(36)}`
  const ok = storeGame({
    ...existing,
    id,
    title: existing?.title ?? title,
    savedAt: existing?.savedAt ?? Date.now(),
    ...contentOf(game),
    moves: game.moves,
    tree: branched(tree && withStored(addPath(tree, game.moves), existing?.tree)) ?? existing?.tree,
    userSide,
    result,
    vsAi: true,
  })
  return { id, ok }
}
