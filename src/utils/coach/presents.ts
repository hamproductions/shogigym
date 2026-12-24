import { Square } from 'tsshogi'
import { playerMoves, type GameLike } from '@/utils/learning'
import { positionOf, type Side } from '@/utils/shogi'
import { captureOf, chanceOf, tookOn, type Capture } from './chance'
import { linePositions, type ReviewOf } from './moments'
import { SERIOUS } from './scene'

export type Gift = { ply: number; sfen: string; usi: string }
export type Presents = { taken: number; total: number; missed: Gift[] }

const FAIR = 0.05

export function presentsOf(game: GameLike, side: Side, reviewOf: ReviewOf): Presents {
  const sfens = linePositions(game)
  const gift = (capture: Capture | null, ply: number) =>
    capture?.free && capture.gain >= SERIOUS && !(ply > 1 && tookOn(sfens[ply - 2], game.moves[ply - 2], capture.target)) ? capture : null
  const missed = new Map<string, string>()
  const left = new Map<string, Gift>()
  let taken = 0
  let total = 0
  for (const { ply, sfen, usi } of playerMoves(game, side)) {
    const review = reviewOf(sfen, usi)
    if (!review) continue
    const { board } = positionOf(sfen)
    for (const [square, piece] of missed) if (board.at(Square.newByUSI(square)!)?.type !== piece) missed.delete(square)
    const capture = gift(captureOf(sfen, usi), ply)
    const played = capture && (review.loss <= FAIR || missed.has(capture.target.usi)) ? capture : null
    const offered = gift(chanceOf(sfen, [review.best]), ply)
    if (played) {
      taken++
      left.delete(played.target.usi)
      if (!missed.delete(played.target.usi)) total++
    } else if (offered && !missed.has(offered.target.usi)) {
      total++
      missed.set(offered.target.usi, offered.piece)
      left.set(offered.target.usi, { ply, sfen, usi: offered.usi })
    }
  }
  return { taken, total, missed: [...left.values()] }
}
