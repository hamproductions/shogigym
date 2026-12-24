import { PieceType, Square, type ImmutablePosition, type Move } from 'tsshogi'
import { SQ_D, squareX, squareZ } from '@/rendering/board3d/dimensions'
import { boardOnScreen, type Rect } from './quietSpot'

const AIR = 8
const GAP = 14

const overlap = (a: Rect, b: Rect) =>
  Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y))

const within = (low: number, value: number, high: number) => Math.max(low, Math.min(high, value))

/** Beside the square, in the box around the board; never over a king, the piece that moves or its square, over other pieces only when nothing else is free. */
export function promotionSpot(host: Element, box: DOMRect, size: { w: number; h: number }, position: ImmutablePosition, move: Move, flipped: boolean) {
  const at = boardOnScreen(host, flipped)
  if (!at) return null
  const cell = (square: Square): Rect => {
    const [x, z] = [squareX(square.file), squareZ(square.rank)]
    const corners = [-0.5, 0.5].flatMap((dx) => [-0.5, 0.5].map((dz) => at(x + dx, z + dz * SQ_D)))
    const left = Math.min(...corners.map((corner) => corner.x))
    const top = Math.min(...corners.map((corner) => corner.y))
    return { x: left, y: top, w: Math.max(...corners.map((corner) => corner.x)) - left, h: Math.max(...corners.map((corner) => corner.y)) - top }
  }
  const pieces = position.board.listNonEmptySquares()
  const kept = [
    move.to,
    ...(move.from instanceof Square ? [move.from] : []),
    ...pieces.filter((square) => position.board.at(square)!.type === PieceType.KING),
  ].map(cell)
  const others = pieces.map(cell)
  const edges = [cell(new Square(9, 1)), cell(new Square(1, 1)), cell(new Square(9, 9)), cell(new Square(1, 9))]
  const board = {
    left: Math.min(...edges.map((edge) => edge.x)),
    right: Math.max(...edges.map((edge) => edge.x + edge.w)),
    top: Math.min(...edges.map((edge) => edge.y)),
    bottom: Math.max(...edges.map((edge) => edge.y + edge.h)),
  }
  const goal = kept[0]
  const middle = { x: goal.x + goal.w / 2, y: goal.y + goal.h / 2 }
  const { w, h } = size
  const xs = [goal.x + goal.w + GAP, goal.x - GAP - w, middle.x - w / 2, board.right + 5 * GAP, board.left - 5 * GAP - w]
  const ys = [middle.y - h / 2, goal.y + goal.h + GAP, goal.y - GAP - h, board.bottom - h, board.bottom + GAP]
  let best = { x: box.left + (box.width - w) / 2, y: box.top + (box.height - h) / 2 }
  let least = Infinity
  for (const wantedX of xs)
    for (const wantedY of ys) {
      const x = within(box.left + AIR, wantedX, box.right - AIR - w)
      const y = within(box.top + AIR, wantedY, box.bottom - AIR - h)
      const rect = { x, y, w, h }
      const blocked = kept.reduce((sum, one) => sum + overlap(rect, one), 0)
      const covered = others.reduce((sum, one) => sum + overlap(rect, one) / Math.max(1, one.w * one.h), 0)
      const above = Math.max(0, board.top - y)
      const cost = blocked * 1000 + covered * 60 + above * 6 + Math.hypot(x + w / 2 - middle.x, y + h / 2 - middle.y)
      if (cost < least) {
        least = cost
        best = { x, y }
      }
    }
  return { left: best.x - box.left, top: best.y - box.top }
}
