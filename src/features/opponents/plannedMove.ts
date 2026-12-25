import { Color, type Move, type Position } from 'tsshogi'
import { attackersBySquare, exchangeLoss, legalMoves, mateInOne, otherColor } from '@/utils/attackers'
import { flipBookMove } from '@/utils/bookPosition'
import { PIECE_VALUE } from '@/utils/pieceValues'
import { positionOf } from '@/utils/shogi'
import { openingPlan } from './plans'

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

function keepsEverything(position: Position, move: Move) {
  const next = after(position, move)
  const theirs = attackersBySquare(next.board, next.color)
  const ours = attackersBySquare(next.board, move.color)
  const loses = next.board.listSquaresByColor(move.color).some((square) => {
    if (square.equals(move.to)) return false
    return exchangeLoss(PIECE_VALUE[next.board.at(square)!.type], theirs[square.index], ours[square.index].length > 0) > 0
  })
  return !loses && lossOn(next, move, move.color) <= valueOf(move.capturedPieceType) && !mateInOne(next, legalMoves(next))
}

const winsSomething = (position: Position, move: Move) =>
  !!move.capturedPieceType && valueOf(move.capturedPieceType) > lossOn(after(position, move), move, move.color)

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
  const steps = stillToPlay(openingPlan(strategy, position.color === Color.WHITE ? history[0] : undefined).map(turned), own).flatMap((step) => step.split('|'))
  if (!steps.length) return undefined
  const moves = legalMoves(position)
  if (mateInOne(position, moves) || moves.some((move) => !steps.includes(move.usi) && winsSomething(position, move))) return undefined
  return steps.find((usi) => {
    const move = position.createMoveByUSI(usi)
    return !!move && position.isValidMove(move) && keepsEverything(position, move)
  })
}
