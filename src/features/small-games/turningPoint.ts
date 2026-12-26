import type { Move, Position } from 'tsshogi'
import { legalMoves, mateInOne } from '@/utils/attackers'
import { positionOf } from '@/utils/shogi'
import { oneAway, scores, type Objective } from './goal'

export type TurningPoint = {
  base: number
  sfen: string
  small: Objective
  aim: 'finish' | 'protect' | 'opponent'
  example: Move
  needed?: number
}

export type Attempt = { move: Move; result: 'win' | 'safe' | 'miss' | 'reply' | 'mate'; reply?: Move }

const LOOK_BACK = 12

function after(position: Position, move: Move, small: Objective): Attempt {
  const replies = legalMoves(position)
  if (!replies.length) return { move, result: 'win' }
  const reply = replies.find((other) => scores(small, other))
  if (reply) return { move, result: 'reply', reply }
  const mate = mateInOne(position, replies)
  return mate ? { move, result: 'mate', reply: mate } : { move, result: 'safe' }
}

export function tryMove({ sfen, small, aim }: TurningPoint, usi: string): Attempt | null {
  const position = positionOf(sfen)
  const move = position.createMoveByUSI(usi)
  if (!move || !position.doMove(move)) return null
  if (aim !== 'protect') {
    const result = scores(small, move) || !legalMoves(position).length ? 'win' : 'miss'
    return { move, result }
  }
  return after(position, move, small)
}

export function turningPoint(small: Objective, moves: string[], sfens: string[], won: boolean): TurningPoint | null {
  const end = moves.length
  if (end < 1 || sfens.length !== end + 1 || (small.kind !== 'race' && small.kind !== 'take')) return null
  const last = positionOf(sfens[end - 1]).createMoveByUSI(moves[end - 1])
  if (!last || !scores(small, last) || (end % 2 === 1) !== won) return null
  const taken = [0, 0]
  if (small.kind === 'take') {
    for (const [ply, move] of moves.entries()) {
      if (positionOf(sfens[ply]).createMoveByUSI(move)?.capturedPieceType) taken[ply % 2]++
      if (ply < end - 1 && taken[ply % 2] === small.take) return null
    }
    if (taken[(end - 1) % 2] !== small.take) return null
  } else if (moves.slice(0, -1).some((move) => move.endsWith('+'))) return null
  if (won) return { base: end - 1, sfen: sfens[end - 1], small, aim: 'finish', example: last }
  let count = taken[0]
  let needed = 0
  for (let base = end - 2; base >= Math.max(0, end - LOOK_BACK); base -= 2) {
    const sfen = sfens[base]
    const p = positionOf(sfen)
    const actual = p.createMoveByUSI(moves[base])
    if (!actual) return null
    if (actual.capturedPieceType) count--
    const next = positionOf(sfens[base + 1])
    if (small.kind === 'take' && next.createMoveByUSI(moves[base + 1])?.capturedPieceType) needed++
    const options = legalMoves(p)
    if (oneAway(small, count)) {
      const example = options.find((move) => scores(small, move))
      if (example) return { base, sfen, small, aim: 'finish', example }
    }
    if (!legalMoves(next).some((move) => scores(small, move))) continue
    const example = options.find((move) => {
      p.doMove(move)
      const { result } = after(p, move, small)
      p.undoMove(move)
      return result === 'safe' || result === 'win'
    })
    if (example) return { base, sfen, small, aim: 'protect', example, needed }
  }
  return { base: end - 1, sfen: sfens[end - 1], small, aim: 'opponent', example: last }
}
