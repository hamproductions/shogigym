import { cachedReview, knownReview } from '@/app/memory'
import { keyMoments, reviewReady, type Moment } from '@/utils/coach/moments'
import { bestOwnMove, type GoodMove } from '@/utils/coach/praise'
import { gameLesson, type GameLesson } from '@/utils/coach/rule'
import { playerMoves, weaknessOf, type GameLike } from '@/utils/learning'
import type { Side } from '@/utils/shogi'

export const GOOD_MOVE = -1

export type Found = { good: GoodMove | null; moments: Moment[]; lesson: GameLesson | null }

/** Which step of which review was open. Kept with the session, so that a reload comes back to it. */
export type ReviewPlace = { key: string; index: number; plies: number[]; good?: number }

const deepest = (sfen: string, usi: string) => cachedReview(sfen, usi) ?? knownReview(sfen, usi)

export function findMoments(game: GameLike, side: Side): Found {
  const moments = keyMoments(game, side, deepest)
  return { good: bestOwnMove(game, side, deepest), moments, lesson: gameLesson(moments) }
}

/** The same steps after a reload, from the ratings that were kept, or all of them once the game has been read again. */
export function findAgain(game: GameLike, side: Side, { index, plies, good }: ReviewPlace): Found | null {
  const moves = playerMoves(game, side)
  const moments = moves.flatMap((move) => {
    const review = plies.includes(move.ply) && cachedReview(move.sfen, move.usi)
    return review ? [{ ...move, review, tag: weaknessOf({ ply: move.ply, ...review }) }] : []
  })
  const praised = moves.find(({ ply }) => ply === good)
  const praise = praised ? bestOwnMove(game, side, (sfen, usi) => (sfen === praised.sfen && usi === praised.usi ? cachedReview(sfen, usi) : undefined)) : null
  if (moments.length === plies.length && (index === GOOD_MOVE ? praise : plies.length)) return { good: praise, moments, lesson: gameLesson(moments) }
  return reviewReady(game, side, knownReview, cachedReview) ? findMoments(game, side) : null
}
