import type { BoardArrow } from '@/rendering/Board3D'
import { Square } from 'tsshogi'
import { kingSquare, positionOf } from '@/utils/shogi'
import { attackersOf, type Guard } from './ways'

const RED = '#d2402a'
const GREEN = '#4f8a2a'
const GUARDED = { color: 0x3f9a4f, opacity: 0.45 }
const OWN_PIECE = { color: 0x7a7064, opacity: 0.45 }
const SAVED = { color: 0x4f8a2a, opacity: 0.5 }

export type CheckMarks = { arrows: BoardArrow[]; heat: { square: Square; color: number; opacity: number }[] }

export const NO_MARKS: CheckMarks = { arrows: [], heat: [] }

export function checkArrows(sfen: string): BoardArrow[] {
  const king = kingSquare(sfen, positionOf(sfen).color)
  return king ? attackersOf(sfen).map((from) => ({ usi: from.usi + king.usi, color: RED })) : []
}

export const wayOut = (usi: string): BoardArrow => ({ usi, color: GREEN })

/** The squares looked at so far. Only the newest one has an arrow, so the eye follows one piece at a time. At the end every guard shows its arrow. */
export function proofMarks(guards: Guard[], lit: number): CheckMarks {
  const shown = lit < guards.length ? guards.slice(lit - 1, lit) : guards
  return {
    arrows: shown.flatMap(({ square, by }) => (by ? [{ usi: by.usi + square.usi, color: GREEN }] : [])),
    heat: guards.slice(0, lit).map(({ square, by }) => ({ square, ...(by ? GUARDED : OWN_PIECE) })),
  }
}

export const savedMarks = (usi: string): CheckMarks => ({ arrows: [], heat: [{ square: Square.newByUSI(usi.slice(2, 4))!, ...SAVED }] })
