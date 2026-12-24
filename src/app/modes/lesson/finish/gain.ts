import { PieceType, unpromotedPieceType, type Color, type Position, type Square } from 'tsshogi'
import { exchangeGain } from '@/utils/coach/exchange'
import { formationOf, QUIET_NAMES } from '@/utils/formation'
import { PIECE_VALUE } from '@/utils/pieceValues'
import { applyUsi, hasLegalMove, positionOf, sideColor, type Side } from '@/utils/shogi'

export type Gain =
  | { kind: 'mate' | 'dragon' | 'horse' | 'tokin' | 'shape'; squares: string[] }
  | { kind: 'won'; piece: PieceType; squares: string[] }
  | { kind: 'traded'; pieces: PieceType[]; gave: PieceType; squares: string[] }
  | { kind: 'castle'; name: string; squares: string[] }

type Capture = { type: PieceType; at: Square }

const WORTH_TELLING = 3
const PROMOTED = [
  ['dragon', PieceType.DRAGON],
  ['horse', PieceType.HORSE],
  ['tokin', PieceType.PROM_PAWN],
] as const

const total = (captures: Capture[]) => captures.reduce((sum, { type }) => sum + PIECE_VALUE[type], 0)

function unpaid(mine: Capture[], theirs: Capture[]) {
  const rest = [...theirs]
  const left = mine.filter(({ type }) => {
    const at = rest.findIndex((other) => other.type === type)
    if (at >= 0) rest.splice(at, 1)
    return at < 0
  })
  const byValue = (a: Capture, b: Capture) => PIECE_VALUE[b.type] - PIECE_VALUE[a.type]
  return { gained: left.sort(byValue), given: rest.sort(byValue) }
}

const own = (position: Position, color: Color, type: PieceType) =>
  position.board.listSquaresByColor(color).filter((square) => position.board.at(square)!.type === type)

export function gainOf(start: string, moves: string[], side: Side): Gain {
  const color = sideColor(side)
  const captures = { mine: [] as Capture[], theirs: [] as Capture[] }
  const sfens = [start]
  let last: Square | undefined
  for (const usi of moves) {
    const move = positionOf(sfens.at(-1)!).createMoveByUSI(usi)
    const next = move && applyUsi(sfens.at(-1)!, usi)
    if (!next) break
    sfens.push(next)
    if (move.color === color) last = move.to
    if (move.capturedPieceType) captures[move.color === color ? 'mine' : 'theirs'].push({ type: unpromotedPieceType(move.capturedPieceType), at: move.to })
  }
  const end = positionOf(sfens.at(-1)!)
  const before = positionOf(start)
  if (end.color !== color && end.checked && !hasLegalMove(end))
    return { kind: 'mate', squares: own(end, end.color, PieceType.KING).map((square) => square.usi) }
  const loss = (square: Square) => (end.color === color ? 0 : exchangeGain(end, square) / 2)
  const safe = (square: Square) => loss(square) === 0
  const { gained, given } = unpaid(captures.mine, captures.theirs)
  const ahead = total(captures.mine) - total(captures.theirs) - Math.max(...end.board.listSquaresByColor(color).map(loss))
  for (const [kind, type] of PROMOTED.slice(0, 2)) {
    const pieces = own(end, color, type)
    if (pieces.length > own(before, color, type).length && pieces.every(safe)) return { kind, squares: pieces.map((square) => square.usi) }
  }
  if (gained.length && ahead >= WORTH_TELLING) {
    const [first, second] = gained
    const squares = [first.at.usi]
    if (!given.length || PIECE_VALUE[given[0].type] < WORTH_TELLING) return { kind: 'won', piece: first.type, squares }
    const bigger = PIECE_VALUE[first.type] > PIECE_VALUE[given[0].type]
    return { kind: 'traded', pieces: bigger || !second ? [first.type] : [first.type, second.type], gave: given[0].type, squares }
  }
  const { castle, squares } = formationOf(end, color, { sfens, moves, cursor: sfens.length - 1 })
  if (castle && squares.length && !QUIET_NAMES.includes(castle)) return { kind: 'castle', name: castle, squares: squares.map((square) => square.usi) }
  const tokins = own(end, color, PieceType.PROM_PAWN)
  if (tokins.length > own(before, color, PieceType.PROM_PAWN).length && tokins.some(safe)) return { kind: 'tokin', squares: tokins.map((square) => square.usi) }
  return { kind: 'shape', squares: last ? [last.usi] : [] }
}
