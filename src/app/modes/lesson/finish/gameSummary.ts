import { isBad } from '@/utils/mistake'
import { applyUsi, colorSide, positionOf, type Side } from '@/utils/shogi'
import { cachedReview } from '@/app/memory'
import type { Game } from '@/app/types'

type BadMove = { ply: number; sfen: string; usi: string; loss: number }

export function gameSummary({ start, moves }: Game, userSide: Side) {
  let at = start
  let own = 0
  let reviewed = 0
  let bad = 0
  let worst: BadMove | null = null
  for (let i = 0; i < moves.length; i++) {
    const yours = colorSide(positionOf(at).color) === userSide
    const review = yours ? cachedReview(at, moves[i]) : undefined
    if (yours) own++
    if (review) reviewed++
    if (review && isBad(review.label)) {
      bad++
      if (!worst || review.loss > worst.loss) worst = { ply: i + 1, sfen: at, usi: moves[i], loss: review.loss }
    }
    at = applyUsi(at, moves[i]) ?? at
  }
  return { moves: moves.length, own, reviewed, bad, worst }
}

export type GameSummary = ReturnType<typeof gameSummary>
