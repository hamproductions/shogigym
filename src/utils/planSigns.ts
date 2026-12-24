import { Square } from 'tsshogi'
import type { PlanBranch } from './plans'
import { colorSide, positionOf, type Side } from './shogi'

export function shows(sign: string, sfen: string, side: Side) {
  const [type, usi] = sign.split('@')
  const seen = Square.newByUSI(usi)!
  const piece = positionOf(sfen).board.at(side === 'sente' ? seen : seen.opposite)
  return piece?.type === type && colorSide(piece.color) !== side
}

const from = (usi: string) => (usi[1] === '*' ? [] : [usi.slice(0, 2)])

type Look = Pick<PlanBranch, 'sfen' | 'side' | 'theirs' | 'sign' | 'look'>

/** The squares that give a branch away: its rings, or else where its first arrow starts. */
export const tellingSquares = ({ look, theirs }: Pick<Look, 'look' | 'theirs'>) => (Array.isArray(look) ? look : theirs.slice(0, 1).flatMap(from))

/** The square as the player of `side` sees it, as if they moved first. */
const seenBy = (usi: string, side: Side) => (side === 'sente' ? Square.newByUSI(usi)! : Square.newByUSI(usi)!.opposite)

function pieceAt(sfen: string, square: Square, side: Side) {
  const piece = positionOf(sfen).board.at(side === 'sente' ? square : square.opposite)
  return piece && `${piece.type}${colorSide(piece.color) === side}`
}

/** Whether a position shows what gives the branch away. */
export function looksLike(branch: Look, sfen: string, side: Side) {
  if (branch.sign) return branch.sign.every((sign) => shows(sign, sfen, side))
  const squares = tellingSquares(branch).map((usi) => seenBy(usi, branch.side))
  return squares.length > 0 && squares.every((square) => pieceAt(sfen, square, side) === pieceAt(branch.sfen, square, branch.side))
}
