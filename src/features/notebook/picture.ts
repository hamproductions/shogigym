import { Color, Square } from 'tsshogi'
import type { SheetBoard } from '@/features/sheets/types'
import { kingSquare, positionOf, type Side } from '@/utils/shogi'

export type Picture = { sfen: string; side: Side; small: SheetBoard; whole: SheetBoard; theirs: string[]; yours: string[] }

const SIZE = 5
const LARGEST = 7
const FEW_PIECES = 16

const squaresOf = (usi: string) => (usi[1] === '*' ? [usi.slice(2, 4)] : [usi.slice(0, 2), usi.slice(2, 4)]).flatMap((square) => Square.newByUSI(square) ?? [])

function windowOf(weights: Map<Square, number>, must: Square[], side: Side): SheetBoard['crop'] {
  const files = must.map((square) => square.file)
  const ranks = must.map((square) => square.rank)
  const size = Math.max(SIZE, Math.max(...files) - Math.min(...files) + 1, Math.max(...ranks) - Math.min(...ranks) + 1)
  if (size > LARGEST) return undefined
  const cells = [...weights]
  const total = cells.reduce((sum, [, weight]) => sum + weight, 0) || 1
  const middle = (axis: 'file' | 'rank') => cells.reduce((sum, [square, weight]) => sum + square[axis] * weight, 0) / total
  const [centreFile, centreRank] = [middle('file'), middle('rank')]
  let best = { score: -Infinity, file: 1, rank: 1 }
  for (let file = 1; file <= 10 - size; file++)
    for (let rank = 1; rank <= 10 - size; rank++) {
      const inside = (square: Square) => square.file >= file && square.file < file + size && square.rank >= rank && square.rank < rank + size
      if (!must.every(inside)) continue
      const reach = (size - 1) / 2
      const drift = Math.abs(file + reach - centreFile) + Math.abs(rank + reach - centreRank)
      const score = cells.reduce((sum, [square, weight]) => sum + (inside(square) ? weight : 0), 0) - drift / 100
      if (score > best.score) best = { score, file, rank }
    }
  const { file, rank } = best
  const [lastFile, lastRank] = [file + size - 1, rank + size - 1]
  return side === 'gote' ? [file, lastRank, lastFile, rank] : [lastFile, rank, file, lastRank]
}

const boardOf = (sfen: string, side: Side, marks: Partial<SheetBoard>): SheetBoard => ({ sfen, ...marks, ...(side === 'gote' ? { flip: true } : {}) })

export function shapePicture(start: string, sfen: string, moves: string[], side: Side): Picture {
  const before = positionOf(start).board
  const { board: after, checked, color } = positionOf(sfen)
  const inCheck = (checked && kingSquare(sfen, color)) || undefined
  const pieces = after.listNonEmptySquares()
  const few = pieces.length <= FEW_PIECES
  const own = side === 'sente' ? Color.BLACK : Color.WHITE
  const king = kingSquare(sfen, own)
  const recent = moves.slice(-4).flatMap((usi) => Square.newByUSI(usi.slice(2, 4)) ?? [])
  const nearKing = (square: Square) => !!king && Math.max(Math.abs(square.file - king.file), Math.abs(square.rank - king.rank)) <= 2
  const weights = new Map(
    pieces.map((square) => {
      const [was, now] = [before.at(square), after.at(square)!]
      const moved = was?.type !== now.type || was.color !== now.color
      const isRecent = recent.some((other) => other.equals(square))
      const guards = nearKing(square) && now.color === own
      return [square, (few ? 1 : 0.1) + (moved ? 1 : 0) + (isRecent ? 2 : 0) + (guards ? 1 : 0) + (king?.equals(square) ? 3 : 0)]
    }),
  )
  const crop = moves.length || few ? windowOf(weights, [...recent.slice(-1), ...(inCheck ? [inCheck] : [])], side) : undefined
  const whole = boardOf(sfen, side, {})
  return { sfen, side, whole, small: crop ? { ...whole, crop } : whole, theirs: [], yours: [] }
}

export function choicePicture(sfen: string, played: string, best: string, side: Side): Picture {
  const pieces = positionOf(sfen).board.listNonEmptySquares()
  const must = [...squaresOf(played), ...squaresOf(best)]
  const crop = windowOf(new Map(pieces.map((square) => [square, 1])), must, side)
  const [theirs, yours] = [[played], [best]]
  const whole = boardOf(sfen, side, { ...(played[1] === '*' ? { bad: [played.slice(2, 4)] } : { theirs }), arrows: yours })
  return { sfen, side, whole, small: crop ? { ...whole, crop } : whole, theirs, yours }
}
