import { pictureOf } from '@/app/modes/lesson/finish/endPosition'
import { attackerOf, type Problem } from '@/app/practice'
import type { SheetBoard } from '@/features/sheets/types'
import { applyUsi, kingSquare, otherSide, sideColor } from '@/utils/shogi'

const boards = new Map<string, SheetBoard>()

function drawMate({ sfen, pv, ...problem }: Problem): SheetBoard {
  const last = pv.at(-1)!
  const before = pv.slice(0, -1).reduce((at, usi) => applyUsi(at, usi) ?? at, sfen)
  const side = attackerOf({ ...problem, sfen, pv })
  const king = kingSquare(before, sideColor(otherSide(side)))
  return { ...pictureOf(before, side, [last.slice(2, 4), ...(king ? [king.usi] : [])]), good: undefined, arrows: [last] }
}

export function mateBoard(problem: Problem) {
  const known = boards.get(problem.id) ?? drawMate(problem)
  boards.set(problem.id, known)
  return known
}
