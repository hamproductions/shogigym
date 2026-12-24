import { Square, type Color, type Move, type Position } from 'tsshogi'
import { positionOf } from '@/utils/shogi'
import { exchangeGain, opponentOf, playMove, worth } from './exchange'

export const SERIOUS = 6
export const SURE_MATE = 7

export type Values = Record<string, string | number>
export type Idea = { kind: string; values: Values; tactic?: string; formation?: string }
export type Scene = { before: Position; move: Move; after: Position; me: Color; foe: Color; to: Square; from: Square | null; loss: number }

export function sceneOf(sfen: string, usi: string): Scene | null {
  const before = positionOf(sfen)
  const move = before.createMoveByUSI(usi)
  if (!move || move.usi !== usi || !before.isValidMove(move)) return null
  const after = playMove(before, move)
  const { color, to } = move
  const loss = exchangeGain(after, to, move.pieceType) - (move.capturedPieceType ? worth(move.capturedPieceType) : 0)
  return { before, move, after, me: color, foe: opponentOf(color), to, from: move.from instanceof Square ? move.from : null, loss }
}
