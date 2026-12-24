import { Color, InitialPositionSFEN, PieceType, Square, type Position } from 'tsshogi'
import { collectStep } from '@/app/modes/lesson/tasks/collect'
import type { SheetBoard } from '@/features/sheets/types'
import { legalTargets, positionOf, promotionOptions } from '@/utils/shogi'
import type { Castle } from './castles'

export const START = InitialPositionSFEN.STANDARD

const standsAt = ({ board }: Position, usi: string) => {
  const square = Square.newByUSI(usi)
  const piece = square && board.at(square)
  return piece?.color === Color.BLACK ? piece.type : undefined
}

export function homeSquares({ shape }: Castle, sfen: string) {
  const position = positionOf(sfen)
  return Object.keys(shape).filter((usi) => standsAt(position, usi) === shape[usi])
}

const canLeave = (sfen: string, usi: string) => {
  const position = positionOf(sfen)
  return legalTargets(position, Square.newByUSI(usi)!).some((to) => !position.board.at(to))
}

export type InTheWay = { piece: PieceType; stuck: boolean; pawn?: string }

export function inTheWay({ shape, line }: Castle, sfen: string): InTheWay | undefined {
  const position = positionOf(sfen)
  const wrong = Object.keys(shape).filter((usi) => standsAt(position, usi) && standsAt(position, usi) !== shape[usi])
  const at = wrong.find((usi) => canLeave(sfen, usi)) ?? wrong[0]
  if (!at) return undefined
  const opens = (usi: string) => {
    const next = standsAt(position, usi.slice(0, 2)) === PieceType.PAWN && collectStep(sfen, usi)
    return !!next && canLeave(next, at)
  }
  const stuck = !canLeave(sfen, at)
  return { piece: standsAt(position, at)!, stuck, pawn: stuck ? line.find(opens)?.slice(0, 2) : undefined }
}

export function lanceTooFar({ shape }: Castle, sfen: string) {
  const position = positionOf(sfen)
  return Object.entries(shape).some(
    ([usi, type]) => type === PieceType.LANCE && !['g', 'h', 'i'].some((rank) => rank >= usi[1] && standsAt(position, usi[0] + rank) === PieceType.LANCE),
  )
}

export function moveAlone(sfen: string, from: Square, to: Square) {
  const position = positionOf(sfen)
  const [move] = position.board.at(to) ? [] : promotionOptions(position, from, to)
  const next = move && collectStep(sfen, move.usi)
  return next ? { usi: move.usi, sfen: next } : undefined
}

export const afterLine = (line: string[], start = START) => line.reduce((sfen, usi) => collectStep(sfen, usi) ?? sfen, start)

export const shapeBoard = (castle: Castle): SheetBoard => ({ sfen: afterLine(castle.line), crop: castle.crop, good: Object.keys(castle.shape) })
