import { Square } from 'tsshogi'
import type { BoardArrow } from '@/rendering/Board3D'
import { otherSide, sideColor, type Side } from '@/utils/shogi'
import { guardedAround, kingExits } from './escape'
import { hintStep } from './hints'
import type { TsumeState } from './state'

const YOURS = '#4f8a2a'
const THEIRS = '#d2402a'
const GUARDED = { color: 0x3f9a4f, opacity: 0.45 }
const EXIT = { color: 0xd2402a, opacity: 0.45 }

type Heat = { square: Square; color: number; opacity: number }
type Marks = { arrows: BoardArrow[]; heat: Heat[] }
type Board = { sfen: string; sfens: string[]; cursor: number; atEnd: boolean; userSide: Side }

const NONE: Marks = { arrows: [], heat: [] }

const tint = (squares: Square[], look: Omit<Heat, 'square'>): Heat[] => squares.map((square) => ({ square, ...look }))

const exitsNow = (sfen: string, userSide: Side) => kingExits(sfen, sideColor(otherSide(userSide)))

export function exitHint(state: TsumeState, sfen: string, userSide: Side): 'exits' | 'stuck' | undefined {
  if (state.status !== 'playing' || hintStep(state) !== 'exits') return undefined
  return exitsNow(sfen, userSide).length ? 'exits' : 'stuck'
}

function escapeMarks({ miss, reply, before }: TsumeState, { sfens, cursor, userSide }: Board): Marks {
  if (!reply || !before || cursor !== before.ply + 2) return NONE
  const landing = Square.newByUSI(reply.slice(2, 4))!
  const squares = miss === 'runs' ? kingExits(sfens[before.ply + 1], sideColor(otherSide(userSide))) : [landing]
  return { arrows: reply[1] === '*' ? [] : [{ usi: reply, color: THEIRS }], heat: tint(squares, EXIT) }
}

export function tsumeMarks(state: TsumeState, board: Board): Marks {
  const { status, problem, hintUsi } = state
  const { sfen, cursor, atEnd, userSide } = board
  if (status === 'shown' && !atEnd) return { arrows: [{ usi: problem.pv[cursor], color: cursor % 2 ? THEIRS : YOURS }], heat: [] }
  if (status === 'solved' || status === 'shown') return atEnd ? { arrows: [], heat: tint(guardedAround(sfen), GUARDED) } : NONE
  if (status === 'wrong') return escapeMarks(state, board)
  if (status !== 'playing' || !atEnd) return NONE
  if (exitHint(state, sfen, userSide)) return { arrows: [], heat: tint(exitsNow(sfen, userSide), EXIT) }
  return hintStep(state) === 'arrow' && hintUsi ? { arrows: [{ usi: hintUsi, color: YOURS }], heat: [] } : NONE
}
