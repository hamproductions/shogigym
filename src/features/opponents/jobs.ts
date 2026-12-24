import { Color, PieceType, Square, type Move, type Position } from 'tsshogi'
import { attackersBySquare, exchangeLoss, otherColor, reach } from '@/utils/attackers'
import { PIECE_VALUE } from '@/utils/pieceValues'
import { colorSide, positionOf, sideColor, type Side } from '@/utils/shogi'

export type JobId = 'free' | 'guard' | 'silver' | 'king' | 'fork' | 'dragon' | 'edge' | 'horse' | 'castle' | 'check'

export type Played = { moves: readonly string[]; sfens: readonly string[]; side: Side }
type Step = { move: Move; before: Position; after: Position; trades: boolean }

const CENTRE = 5

const attackersOf = (position: Position, square: Square, color: Color) => attackersBySquare(position.board, color)[square.index]
const landsSafely = ({ move, after }: Step) => !attackersOf(after, move.to, after.color).length
const opens = (type: PieceType, step: Step) => step.move.promote && step.move.pieceType === type

function forks({ move, after }: Step) {
  const piece = after.board.at(move.to)!
  const theirs = attackersBySquare(after.board, after.color)
  let targets = 0
  reach(after.board, move.to, piece, (square) => {
    const target = after.board.at(square)
    if (!target || target.color === piece.color || target.type === PieceType.PAWN) return
    if (
      target.type === PieceType.KING ||
      exchangeLoss(PIECE_VALUE[target.type], [{ from: move.to, value: PIECE_VALUE[piece.type], near: false }], theirs[square.index].length > 0) > 0
    )
      targets++
  })
  return targets > 1
}

function hitsTheEdge({ move, before }: Step) {
  const king = before.board.findKing(otherColor(move.color))
  if (move.pieceType !== PieceType.PAWN || !king || king.file === CENTRE || move.to.file !== (king.file < CENTRE ? 1 : 9)) return false
  const front = before.board.at(new Square(move.to.file, move.to.rank + (move.color === Color.BLACK ? -1 : 1)))
  return move.capturedPieceType === PieceType.PAWN || (front?.type === PieceType.PAWN && front.color !== move.color)
}

export const guardedSquare = (side: Side) => (side === 'sente' ? '8g' : '2c')

function guardsTheRookFile({ move, after }: Step) {
  const square = Square.newByUSI(guardedSquare(colorSide(move.color)))!
  if (after.board.at(square)?.color !== move.color) return false
  return attackersOf(after, square, move.color).some(({ from }) => [PieceType.GOLD, PieceType.SILVER].includes(after.board.at(from)!.type))
}

const JUDGES: Record<Exclude<JobId, 'castle' | 'king'>, (step: Step) => boolean> = {
  free: (step) => {
    const { capturedPieceType: taken } = step.move
    return !!taken && taken !== PieceType.PAWN && !step.trades && landsSafely(step)
  },
  guard: guardsTheRookFile,
  silver: ({ move }) => move.capturedPieceType === PieceType.SILVER || move.capturedPieceType === PieceType.PROM_SILVER,
  fork: (step) => landsSafely(step) && forks(step),
  dragon: (step) => opens(PieceType.ROOK, step),
  horse: (step) => opens(PieceType.BISHOP, step) && landsSafely(step),
  edge: hitsTheEdge,
  check: ({ after }) => after.checked,
}

function takenAt({ moves, sfens }: Played, ply: number) {
  const to = Square.newByUSI(moves[ply].slice(2, 4))
  return to ? positionOf(sfens[ply]).board.at(to)?.type : undefined
}

function tradesAt(played: Played, ply: number) {
  if (!ply || played.moves[ply - 1].slice(2, 4) !== played.moves[ply].slice(2, 4)) return false
  const lost = takenAt(played, ply - 1)
  return !!lost && lost !== PieceType.PAWN
}

function stepAt(played: Played, ply: number): Step | undefined {
  const { moves, sfens } = played
  const before = positionOf(sfens[ply])
  const move = before.createMoveByUSI(moves[ply])
  return move ? { move, before, after: positionOf(sfens[ply + 1]), trades: tradesAt(played, ply) } : undefined
}

function kingWalks(played: Played) {
  for (let ply = 0; ply < played.moves.length && !takenAt(played, ply); ply++) {
    const king = positionOf(played.sfens[ply + 1]).board.findKing(sideColor(played.side))
    if (king && Math.abs(king.file - CENTRE) >= 2) return ply + 1
  }
  return undefined
}

export function doneAt(job: Exclude<JobId, 'castle'>, played: Played): number | undefined {
  if (job === 'king') return kingWalks(played)
  for (let ply = 0; ply < played.moves.length; ply++) {
    if (colorSide(positionOf(played.sfens[ply]).color) !== played.side) continue
    const step = stepAt(played, ply)
    if (step && JUDGES[job](step)) return ply + 1
  }
  return undefined
}
