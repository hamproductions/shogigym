import { useMemo } from 'react'
import { ownMoves, SMALL_GAMES, smallGameRecord, winsOf, type SmallGame } from '@/app/modes/lesson/finish/smallGames'
import { shapePicture, type Picture } from '@/features/notebook/picture'
import { sfenAfter } from '@/utils/notation'

export type Trophy = { smallGame: SmallGame; best: number; picture: Picture }

function trophyOf(smallGame: SmallGame): Trophy[] {
  const { best } = smallGameRecord(smallGame)
  const game = winsOf(smallGame).find(({ moves }) => ownMoves(moves) === best)
  if (!best || !game) return []
  return [{ smallGame, best, picture: shapePicture(game.start, sfenAfter(game.start, game.moves), game.moves, game.userSide) }]
}

export const useTrophies = () => useMemo(() => SMALL_GAMES.flatMap(trophyOf), [])
