import { Color, PieceType, Square, type Move, type Position } from 'tsshogi'
import { attackersBySquare, exchangeLoss, legalMoves, mateInOne, otherColor } from '@/utils/attackers'
import { flipBookMove } from '@/utils/bookPosition'
import { PIECE_VALUE } from '@/utils/pieceValues'
import { positionOf } from '@/utils/shogi'
import { openingPlan, type RookPlan } from './plans'

export const PLAN_PLIES = 36

const valueOf = (type: Move['capturedPieceType']) => (type ? PIECE_VALUE[type] : 0)

function lossOn(position: Position, move: Pick<Move, 'to' | 'pieceType'>, color: Color) {
  const attackers = attackersBySquare(position.board, otherColor(color))[move.to.index]
  return exchangeLoss(PIECE_VALUE[move.pieceType], attackers, attackersBySquare(position.board, color)[move.to.index].length > 0)
}

function after(position: Position, move: Move) {
  const next = position.clone()
  next.doMove(move, { ignoreValidation: true })
  return next
}

/** What the side to move wins on one square when both sides take there with their cheapest piece for as long as it pays. */
function wonOn(position: Position, square: Square): number {
  const [cheapest] = attackersBySquare(position.board, position.color)[square.index].sort((a, b) => a.value - b.value)
  const move = cheapest && position.createMove(cheapest.from, square)
  return move ? Math.max(0, valueOf(position.board.at(square)!.type) - wonOn(after(position, move), square)) : 0
}

function keepsEverything(position: Position, move: Move) {
  const next = after(position, move)
  const loses = next.board.listSquaresByColor(move.color).some((square) => !square.equals(move.to) && wonOn(next, square) > 0)
  return !loses && lossOn(next, move, move.color) <= valueOf(move.capturedPieceType) && !mateInOne(next, legalMoves(next))
}

const winsSomething = (position: Position, move: Move) =>
  !!move.capturedPieceType && valueOf(move.capturedPieceType) > lossOn(after(position, move), move, move.color)

function rookPlan({ board }: Position, color: Color): RookPlan {
  const at = (file: number, rank: number) => board.at(color === Color.BLACK ? new Square(file, rank) : new Square(10 - file, 10 - rank))
  const rook = board.listSquaresByColor(color).find((square) => board.at(square)?.type === PieceType.ROOK)
  const file = rook && (color === Color.BLACK ? rook.file : 10 - rook.file)
  if (file && file >= 5) return 'swung'
  const unmoved = [6, 7].some((rank) => at(2, rank)?.type === PieceType.PAWN && at(2, rank)?.color === color)
  return file === 2 && unmoved ? 'waiting' : 'home'
}

const GATE = ';'

function stillToPlay(plan: string[], played: string[]) {
  const left = [...played]
  const open = plan.filter((step) => {
    const at = left.findIndex((usi) => step.split('|').includes(usi))
    if (at >= 0) left.splice(at, 1)
    return at < 0
  })
  const gate = open.indexOf(GATE)
  return gate > 0 ? open.slice(0, gate) : open.filter((step) => step !== GATE)
}

export function plannedMove(strategy: string, sfen: string, history: readonly string[]): string | undefined {
  if (history.length >= PLAN_PLIES) return undefined
  const position = positionOf(sfen)
  if (position.checked) return undefined
  const turned = (steps: string) => (position.color === Color.BLACK ? flipBookMove(steps) : steps)
  const own = history.filter((_, ply) => (history.length - ply) % 2 === 0)
  const seen = { firstMove: position.color === Color.WHITE ? history[0] : undefined, rook: rookPlan(position, otherColor(position.color)) }
  const steps = stillToPlay(openingPlan(strategy, seen).map(turned), own).flatMap((step) => step.split('|'))
  if (!steps.length) return undefined
  const moves = legalMoves(position)
  if (mateInOne(position, moves) || moves.some((move) => !steps.includes(move.usi) && winsSomething(position, move))) return undefined
  return steps.find((usi) => {
    const move = position.createMoveByUSI(usi)
    return !!move && position.isValidMove(move) && keepsEverything(position, move)
  })
}
