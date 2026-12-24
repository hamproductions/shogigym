import type { PieceType } from 'tsshogi'
import type { Plan } from './lessonOrder'
import { raysOf, type OwnBoard } from './ownBoard'

export const FAR = 99
const OCCUPIED = 1

function stepsFrom(board: OwnBoard, type: PieceType, from: number) {
  const steps = board.map(() => FAR)
  const rings: number[][] = [[from]]
  steps[from] = 0
  for (let at = 0; at < rings.length; at++)
    for (const square of rings[at] ?? [])
      if (steps[square] === at)
        for (const [to] of raysOf(type)[square]) {
          const next = at + 1 + (board[to] ? OCCUPIED : 0)
          if (to === undefined || next >= steps[to]) continue
          steps[to] = next
          ;(rings[next] ??= []).push(to)
        }
  return steps
}

const cheapest = (pieces: number[][], [target, ...others]: number[]): number =>
  target === undefined ? 0 : Math.min(FAR, ...pieces.map((steps, i) => steps[target] + cheapest(pieces.toSpliced(i, 1), others)))

export function stepsLeft({ shape }: Plan, board: OwnBoard) {
  const blocked = shape.filter(([at, type]) => board[at] && board[at] !== type).length
  return [...new Set(shape.map(([, type]) => type))].reduce((sum, type) => {
    const targets = shape.flatMap(([at, wanted]) => (wanted === type ? [at] : []))
    const pieces = board.flatMap((own, at) => (own === type ? [stepsFrom(board, type, at)] : []))
    return sum + cheapest(pieces, targets)
  }, blocked)
}
