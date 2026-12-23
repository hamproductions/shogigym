import {
  Color,
  MoveType,
  Piece,
  PieceType,
  Square,
  isPromotable,
  movableDirections,
  promotedPieceType,
  resolveMoveType,
  type ImmutableBoard,
  type Move,
  type Position,
} from 'tsshogi'
import type { AiStrength } from '@/appearance/settings'
import type { Analysis, Score } from './engine'
import { hasLegalMove } from './legalMoves'
import { PIECE_VALUE } from './pieceValues'
import { positionOf } from './shogi'

type Habits = {
  careful: number
  mate: number
  take: number
  near: number
  far: number
  spread: number
}

export const HABITS: Partial<Record<AiStrength, Habits>> = {
  first: { careful: 0, mate: 0.6, take: 0.8, near: 0.75, far: 0.3, spread: 1.1 },
  novice: { careful: 0.24, mate: 0.74, take: 0.86, near: 0.82, far: 0.47, spread: 0.96 },
  learner: { careful: 0.62, mate: 0.97, take: 0.96, near: 0.94, far: 0.73, spread: 0.73 },
}

export const playsLikeHuman = (strength: AiStrength) => !!HABITS[strength]

export const usesSearch = (strength: AiStrength) => HABITS[strength]?.careful !== 0

const DECLINABLE = new Set([PieceType.SILVER, PieceType.KNIGHT])
const EDGE = 1
const CONSIDERED = 6

type Attacker = { from: Square; value: number; near: boolean }
type Threat = { square: Square; loss: number; attackers: Attacker[]; value: number }

const winRateOf = (score: Score) => ('mate' in score ? Number(score.mate > 0) : 1 / (1 + Math.exp(-score.cp / 600)))
const longMate = (score: Score) => 'mate' in score && Math.abs(score.mate) > 1
const distance = (a: Square, b: Square) => Math.max(Math.abs(a.file - b.file), Math.abs(a.rank - b.rank))

function reach(board: ImmutableBoard, from: Square, piece: Piece, visit: (to: Square, near: boolean) => void) {
  for (const direction of movableDirections(piece)) {
    const long = resolveMoveType(piece, direction) === MoveType.LONG
    let to = from.neighbor(direction)
    for (let steps = 1; to.valid; steps++) {
      visit(to, steps === 1 && piece.type !== PieceType.KNIGHT)
      if (!long || board.at(to)) break
      to = to.neighbor(direction)
    }
  }
}

function attackersBySquare(board: ImmutableBoard, color: Color) {
  const map: Attacker[][] = Array.from({ length: 81 }, () => [])
  for (const from of board.listNonEmptySquares()) {
    const piece = board.at(from)!
    if (piece.color === color) reach(board, from, piece, (to, near) => map[to.index].push({ from, value: PIECE_VALUE[piece.type], near }))
  }
  return map
}

export function legalMoves(position: Position): Move[] {
  const moves: Move[] = []
  const add = (from: Square | PieceType, to: Square) => {
    const move = position.createMove(from, to)
    if (!move) return
    const promoted = move.withPromote()
    const promotes = from instanceof Square && isPromotable(move.pieceType) && position.isValidMove(promoted)
    if (promotes) moves.push(promoted)
    if ((!promotes || DECLINABLE.has(move.pieceType)) && position.isValidMove(move)) moves.push(move)
  }
  for (const from of position.board.listSquaresByColor(position.color))
    reach(position.board, from, position.board.at(from)!, (to) => {
      if (position.board.at(to)?.color !== position.color) add(from, to)
    })
  for (const { type, count } of position.hand(position.color).counts) if (count) for (const to of Square.all) if (!position.board.at(to)) add(type, to)
  return moves
}

function mateInOne(position: Position, moves: Move[]) {
  const trial = position.clone()
  return moves.find((move) => {
    trial.doMove(move, { ignoreValidation: true })
    const mates = trial.checked && !hasLegalMove(trial)
    trial.undoMove(move)
    return mates
  })
}

function exchangeLoss(value: number, attackers: Attacker[], guarded: boolean) {
  if (!attackers.length) return 0
  return guarded ? Math.max(0, value - Math.min(...attackers.map((attacker) => attacker.value))) : value
}

const pieceAfter = (move: Move) => new Piece(move.color, move.promote ? promotedPieceType(move.pieceType) : move.pieceType)

function habitOf(move: Move, position: Position, ply: number, previous: string | undefined) {
  const { color, to, pieceType: type } = move
  const { board } = position
  const height = (square: Square) => (color === Color.BLACK ? 10 - square.rank : square.rank)
  const file = (square: Square) => (color === Color.BLACK ? square.file : 10 - square.file)
  const own = board.findKing(color)
  const enemy = board.findKing(color === Color.BLACK ? Color.WHITE : Color.BLACK)
  const toEnemy = enemy ? distance(to, enemy) : 9
  if (!(move.from instanceof Square)) {
    const base = toEnemy <= 2 ? 0.7 : -0.6
    if (type === PieceType.PAWN) return base + (height(to) === 6 ? 0.8 : height(to) < 4 ? -0.8 : 0)
    if (height(to) <= 3) return base - 1
    return base + (height(to) >= 7 && (type === PieceType.ROOK || type === PieceType.BISHOP) ? 1.2 : 0)
  }
  const from = move.from
  const climb = height(to) - height(from)
  const again = previous && previous.slice(2, 4) === from.usi ? (previous.slice(0, 2) === to.usi ? -3 : -0.4) : 0
  const closer = enemy && ply > 24 ? 0.15 * (distance(from, enemy) - toEnemy) : 0
  const base = again + closer + (climb < 0 ? -0.5 : 0) + (move.promote ? 1 + 0.6 * (PIECE_VALUE[promotedPieceType(type)] - PIECE_VALUE[type]) : 0)
  switch (type) {
    case PieceType.PAWN: {
      const rook = Square.all.find((square) => board.at(square)?.type === PieceType.ROOK && board.at(square)?.color === color)
      const behindRook = !!rook && rook.file === from.file && height(rook) < height(from)
      const opensBishop = ply < 20 && file(from) === 7 && height(from) === 3
      const shelter = !!own && Math.abs(own.file - from.file) <= 1 && height(from) - height(own) <= 2 && ply > 16
      return base + (opensBishop ? 1.6 : behindRook ? 1.1 : from.file === EDGE || from.file === 10 - EDGE ? 0.1 : 0.3) - (shelter ? 0.9 : 0)
    }
    case PieceType.LANCE:
      return base - (move.capturedPieceType ? 0 : 2.5)
    case PieceType.KNIGHT:
      return base - 0.3
    case PieceType.SILVER:
      return base + (climb > 0 && height(to) <= 6 ? 0.6 : 0)
    case PieceType.GOLD:
      return base + (own && distance(to, own) < distance(from, own) ? 0.5 : height(to) > 3 ? -0.8 : 0)
    case PieceType.KING: {
      if (position.checked) return base
      if (height(to) > 2) return base - 3
      const castling = ply < 40 && Math.abs(to.file - 5) > Math.abs(from.file - 5)
      return base + (castling ? 0.7 : -0.8)
    }
    default:
      return base - 0.3
  }
}

export function naturalMove(position: Position, moves: Move[], habits: Habits, history: readonly string[], random: () => number): Move | undefined {
  const { board, color } = position
  const other = color === Color.BLACK ? Color.WHITE : Color.BLACK
  const ours = attackersBySquare(board, color)
  const theirs = attackersBySquare(board, other)
  const noticed = new Map<number, boolean>()
  const seen = new Map<number, boolean>()
  const roll = (memo: Map<number, boolean>, key: number, chance: number) => {
    if (!memo.has(key)) memo.set(key, random() < chance)
    return memo.get(key)!
  }
  const sees = (square: Square, attackers: Attacker[]) =>
    attackers.length > 0 && roll(noticed, square.index, attackers.some((attacker) => attacker.near) ? habits.near : habits.far)

  const threats: Threat[] = board.listSquaresByColor(color).flatMap((square) => {
    const piece = board.at(square)!
    const attackers = theirs[square.index]
    if (piece.type === PieceType.KING || !sees(square, attackers)) return []
    const value = PIECE_VALUE[piece.type]
    const loss = exchangeLoss(value, attackers, ours[square.index].length > 0)
    return loss ? [{ square, loss, attackers, value }] : []
  })
  const previous = history.at(-2)

  const scored = moves.flatMap((move) => {
    const { to } = move
    const from = move.from instanceof Square ? move.from : null
    const piece = pieceAfter(move)
    const value = PIECE_VALUE[piece.type]
    const near = !from || distance(from, to) === 1
    if (move.capturedPieceType && !roll(seen, to.index, near ? Math.min(1, habits.take + 0.1) : habits.take)) return []
    const guarded = ours[to.index].some((attacker) => !attacker.from.equals(from))
    const risk = sees(to, theirs[to.index]) ? exchangeLoss(value, theirs[to.index], guarded) : 0
    let score = habitOf(move, position, history.length, previous) - risk
    if (move.capturedPieceType) score += PIECE_VALUE[move.capturedPieceType]
    const guards = new Set<number>()
    const aims: number[] = []
    let check = false
    reach(board, to, piece, (square) => {
      const target = board.at(square)
      if (!target) return
      if (target.color === color) guards.add(square.index)
      else if (target.type === PieceType.KING) check = true
      else aims.push(theirs[square.index].length ? Math.max(0, PIECE_VALUE[target.type] - value) : PIECE_VALUE[target.type])
    })
    for (const threat of threats) {
      if (from?.equals(threat.square) || (threat.attackers.length === 1 && threat.attackers[0].from.equals(to))) score += threat.loss
      else if (guards.has(threat.square.index)) score += threat.loss - exchangeLoss(threat.value, threat.attackers, true)
    }
    if (!risk) {
      aims.sort((a, b) => b - a)
      score += 0.2 * (aims[0] ?? 0) + 0.25 * (aims[1] ?? 0) + (check ? 0.7 : 0)
    }
    return [{ move, score }]
  })
  if (!scored.length) return moves[Math.floor(random() * moves.length)]
  scored.sort((a, b) => b.score - a.score)
  const pool = scored.slice(0, CONSIDERED).map(({ move, score }) => ({ move, weight: Math.exp((score - scored[0].score) / habits.spread) }))
  let at = random() * pool.reduce((sum, { weight }) => sum + weight, 0)
  return pool.find(({ weight }) => (at -= weight) <= 0)?.move ?? pool[0].move
}

function givesAway(position: Position, usi: string) {
  const move = position.createMoveByUSI(usi)
  if (!move) return true
  const other = move.color === Color.BLACK ? Color.WHITE : Color.BLACK
  const after = position.clone()
  after.doMove(move, { ignoreValidation: true })
  const attackers = attackersBySquare(after.board, other)[move.to.index]
  const guarded = attackersBySquare(after.board, move.color)[move.to.index].length > 0
  const gain = move.capturedPieceType ? PIECE_VALUE[move.capturedPieceType] : 0
  return exchangeLoss(PIECE_VALUE[pieceAfter(move).type], attackers, guarded) - gain > 1
}

type Choice = {
  sfen: string
  strength: AiStrength
  maxLoss: number
  analysis?: Analysis
  history?: readonly string[]
  random?: () => number
}

export function chooseOpponentMove({ sfen, strength, maxLoss, analysis, history = [], random = Math.random }: Choice): string {
  const { candidates = [], bestmove = 'resign' } = analysis ?? {}
  const any = <T>(list: T[]) => list[Math.floor(random() * list.length)] as T | undefined
  const best = candidates[0]
  const within = (loss: number) => candidates.filter((candidate) => winRateOf(best.score) - winRateOf(candidate.score) <= loss)
  const habits = HABITS[strength]
  if (!habits) return any(within(maxLoss))?.move ?? bestmove

  const position = positionOf(sfen)
  const moves = legalMoves(position)
  if (!moves.length) return 'resign'
  const mate = random() < habits.mate ? mateInOne(position, moves) : undefined
  if (mate) return mate.usi
  if (best && !longMate(best.score) && random() < habits.careful) {
    const careful = any(within(maxLoss).filter((candidate) => !givesAway(position, candidate.move)))
    if (careful) return careful.move
  }
  return naturalMove(position, moves, habits, history, random)?.usi ?? bestmove
}
