import { PieceType, type Color, type ImmutablePosition, type Square } from 'tsshogi'
import { EMPTY_CELL, controlMap } from '@/utils/control'
import { capturesOn, exchangeGain, opponentOf, playMove, worth } from '@/utils/coach/exchange'
import { positionOf, sideColor, type Side } from '@/utils/shogi'

export type Verdict =
  | 'yours'
  | 'theirs'
  | 'even'
  | 'nobody'
  | 'take'
  | 'trade'
  | 'costly'
  | 'cannot'
  | 'outOfReach'
  | 'safe'
  | 'guarded'
  | 'pinned'
  | 'swap'
  | 'danger'
  | 'check'
  | 'checked'
  | 'king'
  | 'yourKing'

export type SquareCount = { you: number; they: number; verdict: Verdict }

const seenBy = (sfen: string, color: Color) => {
  const position = positionOf(sfen).clone()
  position.setColor(color)
  return position
}

function captureValue(sfen: string, square: Square, color: Color) {
  const position = seenBy(sfen, color)
  const [capture] = capturesOn(position, square)
  if (!capture) return null
  return worth(position.board.at(square)!.type) - exchangeGain(playMove(position, capture), square, capture.pieceType)
}

function onEnemy(sfen: string, square: Square, color: Color, you: number): Verdict {
  if (!you) return 'outOfReach'
  const value = captureValue(sfen, square, color)
  return value === null ? 'cannot' : value > 0 ? 'take' : value < 0 ? 'costly' : 'trade'
}

function onOwn(sfen: string, square: Square, color: Color, you: number, they: number): Verdict {
  const value = they ? captureValue(sfen, square, opponentOf(color)) : null
  if (value === null) return !they ? 'safe' : you ? 'guarded' : 'pinned'
  return value > 0 ? 'danger' : value < 0 ? 'guarded' : 'swap'
}

function verdictOn(sfen: string, position: ImmutablePosition, square: Square, color: Color, you: number, they: number): Verdict {
  const piece = position.board.at(square)
  if (!piece) return you > they ? 'yours' : you < they ? 'theirs' : you ? 'even' : 'nobody'
  if (piece.type === PieceType.KING) return piece.color === color ? (they ? 'checked' : 'yourKing') : you ? 'check' : 'king'
  return piece.color === color ? onOwn(sfen, square, color, you, they) : onEnemy(sfen, square, color, you)
}

export function countSquare(sfen: string, square: Square, side: Side): SquareCount {
  const position = positionOf(sfen)
  const cell = controlMap(sfen, position).get(square.usi) ?? EMPTY_CELL
  const [you, they] = side === 'sente' ? [cell.s.length, cell.g.length] : [cell.g.length, cell.s.length]
  return { you, they, verdict: verdictOn(sfen, position, square, sideColor(side), you, they) }
}
