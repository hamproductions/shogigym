import { Color, PieceType, Position, Square, reverseColor } from 'tsshogi'
import type { SheetBoard } from '../../src/features/sheets/types'
import { branchBoards } from '../../src/features/sheets/planFlow'
import type { PlanBranch } from '../../src/utils/plans'

type Fail = (message: string) => void
type Placed = { sfen: string; side: string }

const NAMED: [RegExp, PieceType][] = [
  [/飛車/, PieceType.ROOK],
  [/玉/, PieceType.KING],
  [/銀/, PieceType.SILVER],
  [/金/, PieceType.GOLD],
]
const YOURS = /あなたの(飛車|玉|銀|金)/g

const colorOf = (side: string, mine: boolean) => ((side === 'sente') === mine ? Color.BLACK : Color.WHITE)

function play(position: Position, usi: string, color: Color) {
  position.setColor(color)
  const move = position.createMoveByUSI(usi)
  if (!move || !position.isValidMove(move)) return false
  position.doMove(move)
  return true
}

type Arrows = { yours: string[]; theirs: string[] }
type Turn = { position: Position; yours: number; theirs: number }

const fromOf = (usi: string) => usi.slice(0, 2)
const targetOf = (usi: string) => usi.slice(2, 4)
function after(position: Position, usi: string, color: Color, reached: string[]) {
  const next = position.clone()
  if (play(next, usi, color)) return next
  const traded = position.clone()
  if (!reached.includes(targetOf(usi))) return null
  traded.board.remove(Square.newByUSI(targetOf(usi))!)
  return play(traded, usi, color) ? traded : null
}
const isFork = (moves: string[], at: number) => at > 0 && fromOf(moves[at]) === fromOf(moves[at - 1])
export function checkArrows({ yours, theirs }: Arrows, { sfen, side }: Placed, fail: Fail) {
  const start = Position.newBySFEN(sfen)!
  const all = [...yours, ...theirs]
  const wrong = all.filter((usi) => !/^([1-9][a-i][1-9][a-i]\+?|[RBGSNLP]\*[1-9][a-i])$/.test(usi))
  if (wrong.length) return fail(`bad arrows ${wrong.join(' ')}`)
  for (const usi of all) if (usi[1] === '*' && start.board.at(Square.newByUSI(targetOf(usi))!)) fail(`${usi} drops on a square that is taken in the picture`)
  const step = ({ position, yours: i, theirs: j }: Turn, own: string[], other: string[]): boolean => {
    if (i === own.length && j === other.length) return true
    const go = (moves: string[], at: number, mine: boolean) => {
      if (at >= moves.length) return false
      const played = after(position, moves[at], colorOf(side, mine), moves.slice(0, at).map(targetOf))
      const next = played ?? (isFork(moves, at) && after(start, moves[at], colorOf(side, mine), []) ? position : null)
      return !!next && step({ position: next, yours: i + Number(mine), theirs: j + Number(!mine) }, own, other)
    }
    return go(own, i, true) || go(other, j, false)
  }
  const works = (own: string[], other: string[]) => step({ position: start, yours: 0, theirs: 0 }, own, other)
  if (!works(yours, theirs) && !(works(yours, []) && works([], theirs)))
    fail(`the arrows ${yours.join(' ')} | ${theirs.join(' ')} are not legal moves in any order`)
}

const inside = ({ crop }: SheetBoard, { file, rank }: Square) => {
  const [left, top, right, bottom] = crop!
  return file >= Math.min(left, right) && file <= Math.max(left, right) && rank >= Math.min(top, bottom) && rank <= Math.max(top, bottom)
}

export function checkSign(branch: PlanBranch, fail: Fail) {
  const { board } = Position.newBySFEN(branch.sfen)!
  const { look } = branch
  if (Array.isArray(look)) for (const usi of look) if (!board.at(Square.newByUSI(usi)!)) fail(`look: no piece on ${usi}`)
  const { sign } = branchBoards(branch)
  if (!sign || look) return
  const foe = reverseColor(colorOf(branch.side, true))
  const shown = board.listNonEmptySquares().flatMap((square) => (board.at(square)!.color === foe && inside(sign, square) ? [board.at(square)!.type] : []))
  const words = branch.see.ja.replace(YOURS, '')
  for (const [name, type] of NAMED)
    if (name.test(words) && !shown.includes(type)) fail(`the sign names a ${type}, but its picture shows none; name its square in look`)
}
