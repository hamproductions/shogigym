import { type PieceType, unpromotedPieceType } from 'tsshogi'
import { applyUsi, positionOf } from '@/utils/shogi'
import { PIECE_VALUE } from '@/utils/pieceValues'

export type Haul = { yours: PieceType[]; theirs: PieceType[] }

/** What each side has taken after these captures, the learner first. */
export function haulOf(sfen: string, line: string[]): Haul {
  const haul: Haul = { yours: [], theirs: [] }
  let now = sfen
  for (const [i, usi] of line.entries()) {
    const type = positionOf(now).createMoveByUSI(usi)?.capturedPieceType
    if (type) (i % 2 ? haul.theirs : haul.yours).push(unpromotedPieceType(type))
    now = applyUsi(now, usi) ?? now
  }
  return haul
}

export const worthOf = (types: PieceType[]) => types.reduce((sum, type) => sum + PIECE_VALUE[type], 0)
