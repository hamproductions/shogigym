import type { Square } from 'tsshogi'
import { isBad } from '@/utils/mistake'
import { colorSide, positionOf, type Side } from '@/utils/shogi'
import { cachedReview } from '@/app/memory'
import type { Game } from '@/app/types'

export type GameTurn = { ply: number; sfen: string; usi: string; reply?: string; best?: string; previousCapture?: Square; forced?: 'mate' | 'perpetual' }
type BadMove = GameTurn & { loss: number }

export function gameSummary({ start, moves }: Game, userSide: Side) {
  const position = positionOf(start)
  let at = start
  let own = 0
  let reviewed = 0
  let bad = 0
  let worst: BadMove | null = null
  let previousCapture: Square | undefined
  for (const [i, usi] of moves.entries()) {
    const yours = colorSide(position.color) === userSide
    const move = position.createMoveByUSI(usi)
    if (!move || move.usi !== usi || !position.doMove(move)) break
    const review = yours ? cachedReview(at, usi) : undefined
    if (yours) own++
    if (review?.usi === usi && Number.isFinite(review.loss)) {
      reviewed++
      if (isBad(review.label)) {
        bad++
        if (!worst || review.loss > worst.loss)
          worst = {
            ply: i + 1,
            sfen: at,
            usi,
            loss: review.loss,
            reply: moves[i + 1],
            best: typeof review.best?.move === 'string' ? review.best.move : undefined,
            previousCapture,
          }
      }
    }
    previousCapture = move.capturedPieceType ? move.to : undefined
    at = position.sfen
  }
  return { moves: moves.length, own, reviewed, bad, worst }
}

export type GameSummary = ReturnType<typeof gameSummary>
