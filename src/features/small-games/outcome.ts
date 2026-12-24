import { PieceType, Square } from 'tsshogi'
import type { SmallGame } from '@/app/modes/lesson/finish/smallGames'
import { otherSide, PIECE_CHAR, positionOf, sideColor, type Side } from '@/utils/shogi'

const TOO_WEAK = new Set([PieceType.KING, PieceType.PAWN])

export type Taken = { yours: string[]; theirs: string[] }

export function takenBy(moves: string[], sfens: string[], take: number): Taken {
  const taken: Taken = { yours: [], theirs: [] }
  for (const [ply, usi] of moves.entries()) {
    if (taken.yours.length === take || taken.theirs.length === take) break
    const piece = positionOf(sfens[ply]).board.at(Square.newByUSI(usi.slice(2, 4))!)
    if (piece) taken[ply % 2 ? 'theirs' : 'yours'].push(PIECE_CHAR[piece.type])
  }
  return taken
}

export function canStillCatch(sfen: string, side: Side) {
  const position = positionOf(sfen)
  const color = sideColor(side)
  const { board } = position
  return (
    board.listSquaresByColor(color).some((square) => !TOO_WEAK.has(board.at(square)!.type)) ||
    position.hand(color).counts.some(({ type, count }) => count && !TOO_WEAK.has(type))
  )
}

export function winnerOf({ kind, take = Infinity }: SmallGame, moves: string[], sfens: string[], taken: Taken, you: Side): Side | null {
  if (kind === 'race') return moves.at(-1)?.endsWith('+') ? (moves.length % 2 ? you : otherSide(you)) : null
  if (kind === 'take') return taken.yours.length >= take ? you : taken.theirs.length >= take ? otherSide(you) : null
  return kind === 'hunt' && !canStillCatch(sfens.at(-1)!, you) ? otherSide(you) : null
}
