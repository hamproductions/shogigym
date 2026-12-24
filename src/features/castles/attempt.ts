import { Color, Square, type PieceType } from 'tsshogi'
import { positionOf } from '@/utils/shogi'
import type { Castle } from './castles'
import { wayAfter, wayHome } from './route'
import { homeSquares, moveAlone, START } from './shape'
import { castleStars, ROUNDS, type Round } from './stars'

export type Note = { kind: 'arrived' | 'other'; piece: PieceType } | { kind: 'cannotGo' | 'theirs' }
export type Attempt = {
  round: Round
  sfens: string[]
  moves: string[]
  ways: (string[] | undefined)[]
  looked: boolean
  picture: boolean
  note: Note | null
  before: number
}
type Saved = { round: Round; moves: string[]; looked: boolean }

const KEY = 'joseki-practice:castle-attempts:v1'

export const begin = (castle: Castle, round: Round): Attempt => ({
  round,
  sfens: [START],
  moves: [],
  ways: round === 1 ? [wayHome(castle, START)] : [],
  looked: false,
  picture: false,
  note: null,
  before: castleStars(castle),
})

export const pieceOn = (sfen: string, square: Square) => positionOf(sfen).board.at(square)

export const isFinished = (castle: Castle, sfen: string) => homeSquares(castle, sfen).length === Object.keys(castle.shape).length

function noteAfter({ shape }: Castle, round: Round, sfen: string, to: Square): Note | null {
  const piece = pieceOn(sfen, to)?.type
  if (!piece || !(to.usi in shape)) return null
  if (shape[to.usi] === piece) return { kind: 'arrived', piece }
  return round === 2 ? { kind: 'other', piece } : null
}

export function afterMove(castle: Castle, attempt: Attempt, from: Square, to: Square): Attempt {
  const { round, sfens, moves, ways } = attempt
  const sfen = sfens.at(-1)!
  const step = moveAlone(sfen, from, to)
  if (!step) return { ...attempt, note: { kind: pieceOn(sfen, to)?.color === Color.WHITE ? 'theirs' : 'cannotGo' } }
  return {
    ...attempt,
    sfens: [...sfens, step.sfen],
    moves: [...moves, step.usi],
    ways: round === 1 ? [...ways, wayAfter(castle, ways.at(-1), step.usi, step.sfen)] : ways,
    picture: false,
    note: noteAfter(castle, round, step.sfen, to),
  }
}

export const takeBack = (attempt: Attempt): Attempt =>
  attempt.moves.length
    ? { ...attempt, sfens: attempt.sfens.slice(0, -1), moves: attempt.moves.slice(0, -1), ways: attempt.ways.slice(0, attempt.moves.length), note: null }
    : attempt

function savedAttempts(): Record<string, Saved | undefined> {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? '{}') ?? {}
  } catch {
    return {}
  }
}

export function keepAttempt(castle: Castle, { round, sfens, moves, looked }: Attempt) {
  const unfinished = (moves.length > 0 || looked) && !isFinished(castle, sfens.at(-1)!)
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...savedAttempts(), [castle.id]: unfinished ? { round, moves, looked } : undefined }))
  } catch (error) {
    console.warn('castle not remembered', error)
  }
}

export function resumeAttempt(castle: Castle): Attempt | undefined {
  const saved = savedAttempts()[castle.id]
  if (!saved || !ROUNDS.includes(saved.round) || !Array.isArray(saved.moves)) return undefined
  const attempt = saved.moves.reduce(
    (at, usi) => {
      const [from, to] = [Square.newByUSI(usi.slice(0, 2)), Square.newByUSI(usi.slice(2, 4))]
      return from && to ? afterMove(castle, at, from, to) : at
    },
    begin(castle, saved.round),
  )
  return { ...attempt, looked: saved.looked, note: null }
}
