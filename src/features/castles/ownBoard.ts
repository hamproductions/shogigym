import { Color, MoveType, Piece, PieceType, Square, movableDirections, resolveMoveType } from 'tsshogi'
import { positionOf } from '@/utils/shogi'

export type OwnBoard = (PieceType | undefined)[]

const TOP_RANK = 4

const SQUARES = Array.from({ length: (10 - TOP_RANK) * 9 }, (_, i) => new Square((i % 9) + 1, Math.floor(i / 9) + TOP_RANK))
const numberOf = ({ file, rank }: Square) => (rank - TOP_RANK) * 9 + file - 1
const rays = new Map<PieceType, number[][][]>()

export const squareNumber = (usi: string) => numberOf(Square.newByUSI(usi)!)

export const usiOf = (from: number, to: number) => SQUARES[from].usi + SQUARES[to].usi

export function ownBoard(sfen: string): OwnBoard {
  const { board } = positionOf(sfen)
  return SQUARES.map((square) => {
    const piece = board.at(square)
    return piece?.color === Color.BLACK ? piece.type : undefined
  })
}

export function raysOf(type: PieceType) {
  const known = rays.get(type)
  if (known) return known
  const piece = new Piece(Color.BLACK, type)
  const made = SQUARES.map((from) =>
    movableDirections(piece).map((direction) => {
      const ray: number[] = []
      for (let to = from.neighbor(direction); to.valid && to.rank >= TOP_RANK; to = to.neighbor(direction)) {
        ray.push(numberOf(to))
        if (resolveMoveType(piece, direction) !== MoveType.LONG) break
      }
      return ray
    }),
  )
  rays.set(type, made)
  return made
}

export function moved(board: OwnBoard, from: number, to: number) {
  const next = [...board]
  next[to] = next[from]
  next[from] = undefined
  return next
}

export function movesOf(board: OwnBoard, mayMove: (type: PieceType, at: number) => boolean) {
  const moves: [from: number, to: number][] = []
  board.forEach((type, from) => {
    if (!type || !mayMove(type, from)) return
    for (const ray of raysOf(type)[from])
      for (const to of ray) {
        if (board[to]) break
        moves.push([from, to])
      }
  })
  return moves
}

export function canGo(board: OwnBoard, from: number, to: number) {
  const type = board[from]
  const ray = type && raysOf(type)[from].find((squares) => squares.includes(to))
  return !!ray && ray.slice(0, ray.indexOf(to) + 1).every((at) => !board[at])
}
