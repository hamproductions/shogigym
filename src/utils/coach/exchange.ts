import { Color, type Move, PieceType, Square, unpromotedPieceType, type Position } from 'tsshogi'
import { PIECE_VALUE } from '@/utils/pieceValues'

export const opponentOf = (color: Color) => (color === Color.BLACK ? Color.WHITE : Color.BLACK)

export const worth = (type: PieceType) => PIECE_VALUE[type] + PIECE_VALUE[unpromotedPieceType(type)]

export function passed(position: Position): Position | null {
  if (position.checked) return null
  const next = position.clone()
  next.setColor(opponentOf(position.color))
  return next
}

export function legalMove(position: Position, from: Square | PieceType, to: Square): Move | null {
  const move = position.createMove(from, to)
  if (!move) return null
  return [move.withPromote(), move].find((candidate) => position.isValidMove(candidate)) ?? null
}

export function capturesOn(position: Position, target: Square): Move[] {
  const piece = position.board.at(target)
  if (!piece || piece.color === position.color) return []
  return position
    .listAttackers(target)
    .filter((from) => position.board.at(from)?.color === position.color)
    .flatMap((from) => legalMove(position, from, target) ?? [])
    .sort((a, b) => PIECE_VALUE[a.pieceType] - PIECE_VALUE[b.pieceType])
}

export function playMove(position: Position, move: Move): Position {
  const next = position.clone()
  next.doMove(move)
  return next
}

export function exchangeGain(position: Position, target: Square, standing = position.board.at(target)?.type, depth = 0): number {
  const [capture] = depth > 9 ? [] : capturesOn(position, target)
  if (!standing || !capture) return 0
  return Math.max(0, worth(standing) - exchangeGain(playMove(position, capture), target, capture.pieceType, depth + 1))
}

export type Grab = { move: Move; target: Square; piece: PieceType; gain: number; free: boolean }

export function grabAt(position: Position, target: Square): Grab | null {
  const piece = position.board.at(target)
  const [move] = capturesOn(position, target)
  if (!piece || !move || piece.type === PieceType.KING) return null
  const reply = exchangeGain(playMove(position, move), target, move.pieceType)
  const gain = worth(piece.type) - reply
  return gain > 0 ? { move, target, piece: piece.type, gain, free: !capturesOn(playMove(position, move), target).length } : null
}

export function grabs(position: Position): Grab[] {
  return position.board
    .listSquaresByColor(opponentOf(position.color))
    .flatMap((target) => grabAt(position, target) ?? [])
    .sort((a, b) => b.gain - a.gain)
}

export function aimedAt(position: Position, target: Square, color: Color): number {
  const board = position.clone()
  let count = 0
  for (;;) {
    const attackers = board.listAttackers(target).filter((from) => board.board.at(from)?.color === color)
    if (!attackers.length) return count
    count += attackers.length
    for (const from of attackers) board.board.remove(from)
  }
}
