import { useEffect, useRef } from 'react'
import { cachedReview, reviewKey, useReviewVersion } from '@/app/memory'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { colorSide, positionOf } from '@/utils/shogi'
import { keepGoodMove } from './goodMoves'

/** Collects the tricks of a real game as soon as each move has been rated. */
export function useAlbum({ sfens, game, userSide }: BoardSession, real: boolean, playedAt?: number) {
  const version = useReviewVersion()
  const looked = useRef(new Set<string>())
  useEffect(() => {
    if (!real) return
    for (const [index, usi] of game.moves.entries()) {
      const sfen = sfens[index]
      if (!sfen || looked.current.has(reviewKey(sfen, usi)) || colorSide(positionOf(sfen).color) !== userSide) continue
      const review = cachedReview(sfen, usi)
      if (!review) continue
      looked.current.add(reviewKey(sfen, usi))
      keepGoodMove(sfen, usi, index + 1, review, playedAt)
    }
  }, [real, playedAt, version, sfens, game.moves, userSide])
}
