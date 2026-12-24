import { PieceType, Square } from 'tsshogi'

const DROPS: Record<string, PieceType> = {
  P: PieceType.PAWN,
  L: PieceType.LANCE,
  N: PieceType.KNIGHT,
  S: PieceType.SILVER,
  G: PieceType.GOLD,
  B: PieceType.BISHOP,
  R: PieceType.ROOK,
}

export type Mark = { from: Square | null; to: Square; drop?: PieceType }

export function parse(usi: string): Mark | null {
  const to = Square.newByUSI(usi.slice(2, 4))
  if (!to) return null
  if (usi[1] === '*') return DROPS[usi[0]] ? { from: null, to, drop: DROPS[usi[0]] } : null
  const from = Square.newByUSI(usi.slice(0, 2))
  return from ? { from, to } : null
}

export const squares = (list: string[] | undefined) => (list ?? []).flatMap((usi) => Square.newByUSI(usi) ?? [])
