import { PieceType, Square, type Move, type Position } from 'tsshogi'
import { HAND_ORDER, kingSquare, legalTargets, positionOf } from '@/utils/shogi'

export type Way = 'run' | 'take' | 'block'
export type Ways = Record<Way, boolean>
export type Guard = { square: Square; by?: Square }

export const WAYS: Way[] = ['run', 'take', 'block']

const AROUND = [
  [0, -1],
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
  [1, 0],
  [1, -1],
]

export function answers(sfen: string): Move[] {
  const position = positionOf(sfen)
  const hand = position.hand(position.color)
  const from = [...position.board.listSquaresByColor(position.color), ...HAND_ORDER.filter((type) => hand.count(type) > 0)]
  return from.flatMap((source) =>
    legalTargets(position, source).map((to) => {
      const move = position.createMove(source, to)!
      return position.isValidMove(move) ? move : move.withPromote()
    }),
  )
}

export const isMated = (sfen: string) => !answers(sfen).length

const wayOfMove = (move: Move, attackers: Square[]): Way =>
  attackers.some((square) => square.equals(move.to)) ? 'take' : move.pieceType === PieceType.KING ? 'run' : 'block'

export function waysOut(sfen: string): Ways {
  const attackers = attackersOf(sfen)
  const open = new Set(answers(sfen).map((move) => wayOfMove(move, attackers)))
  return { run: open.has('run'), take: open.has('take'), block: open.has('block') }
}

export const wayOf = (sfen: string, usi: string): Way => wayOfMove(positionOf(sfen).createMoveByUSI(usi)!, attackersOf(sfen))

export function attackersOf(sfen: string): Square[] {
  const position = positionOf(sfen)
  const king = kingSquare(sfen, position.color)
  return king ? attackersAt(position, king) : []
}

const attackersAt = (position: Position, square: Square) => position.listAttackers(square).filter((from) => position.board.at(from)?.color !== position.color)

/** Every square next to the king with the piece that guards it. No piece when the king's own piece is in the way. */
export function guardsAround(sfen: string): Guard[] {
  const position = positionOf(sfen)
  const king = kingSquare(sfen, position.color)
  if (!king) return []
  position.board.remove(king)
  return AROUND.flatMap(([file, rank]): Guard[] => {
    const square = new Square(king.file + file, king.rank + rank)
    if (!square.valid) return []
    if (position.board.at(square)?.color === position.color) return [{ square }]
    const alone = position.clone()
    alone.board.remove(square)
    const [by] = attackersAt(alone, square)
    return by ? [{ square, by }] : []
  })
}
