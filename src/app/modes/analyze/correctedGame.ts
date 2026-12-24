import { storeGame, type StoredGame } from '@/app/games'

type Draft = Omit<StoredGame, 'id' | 'savedAt'>

const content = ({ start, moves, tree, players, userSide, title }: Draft) => JSON.stringify([start, moves, tree, players, userSide, title])

/** Stores the corrected position as a game of its own. The game it came from is kept first. */
export function storeCorrected(existing: StoredGame | undefined, original: Draft, change: Pick<Draft, 'title' | 'start' | 'moves' | 'tree'>) {
  const savedAt = Date.now()
  if ((!existing || content(existing) !== content(original)) && !storeGame({ ...original, id: crypto.randomUUID(), savedAt })) return null
  const corrected: StoredGame = { ...original, ...change, id: crypto.randomUUID(), savedAt }
  return storeGame(corrected) ? corrected : null
}
