import {
  Color,
  MoveType,
  Piece,
  PieceType,
  Square,
  isPromotable,
  movableDirections,
  resolveMoveType,
  type ImmutableBoard,
  type Move,
  type Position,
} from 'tsshogi'
import { hasLegalMove } from './legalMoves'
import { PIECE_VALUE } from './pieceValues'

const DECLINABLE = new Set([PieceType.SILVER, PieceType.KNIGHT])

export type Attacker = { from: Square; value: number; near: boolean }

export const distance = (a: Square, b: Square) => Math.max(Math.abs(a.file - b.file), Math.abs(a.rank - b.rank))

export const otherColor = (color: Color) => (color === Color.BLACK ? Color.WHITE : Color.BLACK)

export function reach(board: ImmutableBoard, from: Square, piece: Piece, visit: (to: Square, near: boolean) => void) {
  for (const direction of movableDirections(piece)) {
    const long = resolveMoveType(piece, direction) === MoveType.LONG
    let to = from.neighbor(direction)
    for (let steps = 1; to.valid; steps++) {
      visit(to, steps === 1 && piece.type !== PieceType.KNIGHT)
      if (!long || board.at(to)) break
      to = to.neighbor(direction)
    }
  }
}

export function attackersBySquare(board: ImmutableBoard, color: Color) {
  const map: Attacker[][] = Array.from({ length: 81 }, () => [])
  for (const from of board.listNonEmptySquares()) {
    const piece = board.at(from)!
    if (piece.color === color) reach(board, from, piece, (to, near) => map[to.index].push({ from, value: PIECE_VALUE[piece.type], near }))
  }
  return map
}

export function legalMoves(position: Position, { allPromotions = false } = {}): Move[] {
  const moves: Move[] = []
  const add = (from: Square | PieceType, to: Square) => {
    const move = position.createMove(from, to)
    if (!move) return
    const promoted = move.withPromote()
    const promotes = from instanceof Square && isPromotable(move.pieceType) && position.isValidMove(promoted)
    if (promotes) moves.push(promoted)
    if ((!promotes || allPromotions || DECLINABLE.has(move.pieceType)) && position.isValidMove(move)) moves.push(move)
  }
  for (const from of position.board.listSquaresByColor(position.color))
    reach(position.board, from, position.board.at(from)!, (to) => {
      if (position.board.at(to)?.color !== position.color) add(from, to)
    })
  for (const { type, count } of position.hand(position.color).counts) if (count) for (const to of Square.all) if (!position.board.at(to)) add(type, to)
  return moves
}

export function mateInOne(position: Position, moves: Move[]) {
  const trial = position.clone()
  return moves.find((move) => {
    trial.doMove(move, { ignoreValidation: true })
    const mates = trial.checked && !hasLegalMove(trial)
    trial.undoMove(move)
    return mates
  })
}

export function exchangeLoss(value: number, attackers: Attacker[], guarded: boolean) {
  if (!attackers.length) return 0
  return guarded ? Math.max(0, value - Math.min(...attackers.map((attacker) => attacker.value))) : value
}
