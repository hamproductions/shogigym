import { PieceType, Square, type ImmutablePosition } from 'tsshogi'
import { SQ_D, squareX, squareZ } from './board3d/dimensions'

export type CheckLine = { from: Square; steps: Square[]; leap: boolean }
export type CheckScene = { king: Square; lines: CheckLine[] }
export type Spot = { x: number; z: number }

export const WORD = { halfW: 2.05, halfD: 0.72 }

const LANES = [-2.4, -1.5, -0.5, 0, 0.5, 1.5, 2.4]
const ROWS = Array.from({ length: 17 }, (_, i) => (i - 8) / 2)

function stepsBetween(from: Square, to: Square) {
  const file = to.file - from.file
  const rank = to.rank - from.rank
  const count = Math.max(Math.abs(file), Math.abs(rank))
  return Array.from({ length: count - 1 }, (_, i) => new Square(from.file + Math.sign(file) * (i + 1), from.rank + Math.sign(rank) * (i + 1)))
}

export function checkScene(position: ImmutablePosition): CheckScene | null {
  const king = position.checked ? position.board.findKing(position.color) : undefined
  if (!king) return null
  const lines = position
    .listAttackers(king)
    .filter((from) => position.board.at(from)?.color !== position.color)
    .map((from) => {
      const leap = position.board.at(from)?.type === PieceType.KNIGHT
      return { from, leap, steps: leap ? [] : stepsBetween(from, king) }
    })
  return { king, lines }
}

const covers = (spot: Spot, square: Square) =>
  Math.abs(squareX(square.file) - spot.x) < WORD.halfW + 0.45 && Math.abs(squareZ(square.rank) - spot.z) < WORD.halfD + 0.45 * SQ_D

/** The place for the word: never over the king, the checking pieces or their way, and over as few other pieces as possible. */
export function wordSpot(position: ImmutablePosition, { king, lines }: CheckScene): Spot {
  const kept = [king, ...lines.flatMap(({ from, steps }) => [from, ...steps])]
  const pieces = position.board.listNonEmptySquares()
  const at = { x: squareX(king.file), z: squareZ(king.rank) }
  let best: Spot = { x: 0, z: 0 }
  let least = Infinity
  for (const row of ROWS)
    for (const x of LANES) {
      const spot = { x, z: row * SQ_D }
      const near = Math.hypot(spot.x - at.x, spot.z - at.z)
      const cost =
        kept.filter((square) => covers(spot, square)).length * 100 +
        pieces.filter((square) => covers(spot, square)).length * 0.8 +
        (Math.abs(spot.z - at.z) < WORD.halfD + 1.5 * SQ_D && Math.abs(spot.x - at.x) < WORD.halfW + 1.5 ? 2 : 0) +
        near * 0.45 +
        Math.abs(x) * 0.1
      if (cost < least) {
        least = cost
        best = spot
      }
    }
  return best
}
