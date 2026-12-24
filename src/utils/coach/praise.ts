import type { MoveReview } from '@/utils/analysis'
import { playerMoves, type GameLike, type RatedMove } from '@/utils/learning'
import { positionOf, type Side } from '@/utils/shogi'
import { ideaOf, type Idea } from './ideas'
import { linePositions, type ReviewOf } from './moments'

export type GoodMove = RatedMove & { idea: Idea }

const WORTH: Record<string, number> = {
  mate: 10,
  checkFork: 9,
  fork: 9,
  tactic: 8,
  mating: 7,
  free: 7,
  winTrade: 6,
  saveMove: 5,
  saveGuard: 5,
  saveBlock: 5,
  promotion: 5,
  attackFree: 4,
  attack: 3,
}
const EXTRA: Partial<Record<MoveReview['label'], number>> = { brilliant: 2, great: 1 }
const SOUND = 0.02

/** A capture just before makes the next capture on that square a recapture, which is no achievement. */
function capturedBefore(game: GameLike, ply: number, sfens: string[]) {
  const usi = game.moves[ply - 2]
  return usi && positionOf(sfens[ply - 2]).createMoveByUSI(usi)?.capturedPieceType ? usi : undefined
}

/** One move worth being proud of, or nothing: only moves whose point can be said and shown. */
export function bestOwnMove(game: GameLike, side: Side, reviewOf: ReviewOf): GoodMove | null {
  const sfens = linePositions(game)
  const good = playerMoves(game, side).flatMap((move) => {
    const review = reviewOf(move.sfen, move.usi)
    if (!review || review.loss > SOUND) return []
    const idea = ideaOf(move.sfen, move.usi, { review, approved: review.best.move === move.usi, previous: capturedBefore(game, move.ply, sfens) })
    const worth = idea && WORTH[idea.kind]
    return worth ? [{ move: { ...move, review, idea }, worth: worth + (EXTRA[review.label] ?? 0) }] : []
  })
  return good.reduce<(typeof good)[number] | null>((best, next) => (!best || next.worth >= best.worth ? next : best), null)?.move ?? null
}
