import { Color, PieceType, Position, Square } from 'tsshogi'
import { attackersOf } from '@/features/is-it-mate/ways'
import { SERIOUS } from '@/utils/coach/scene'
import { capturesOn, grabs, passed, type Grab } from '@/utils/coach/exchange'
import { hasLegalMove } from '@/utils/legalMoves'
import { legalMoves } from '@/utils/opponentMove'
import { kingSquare, positionOf } from '@/utils/shogi'

export type SignId = 'check' | 'mate' | 'danger' | 'free' | 'sleep'

/** What one sign finds. `small` is true but only a pawn or a little more, `covered` is attacked but guarded well enough. */
export type Sign = { id: SignId; found: string[]; small: string[]; covered: string[]; arrows: string[] }

export const SIGNS: SignId[] = ['check', 'mate', 'danger', 'free', 'sleep']

const START = new Position()
const GUARDS = new Set([PieceType.SILVER, PieceType.GOLD])

const usiOf = (squares: Square[]) => [...new Set(squares.map(({ usi }) => usi))]

const signOf = (id: SignId, found: string[], more: Partial<Sign> = {}): Sign => ({ id, found, small: [], covered: [], arrows: [], ...more })

function checks(sfen: string, position: Position) {
  const king = kingSquare(sfen, position.color)
  const from = position.checked ? usiOf(attackersOf(sfen)) : []
  return signOf('check', from, { arrows: king ? from.map((usi) => usi + king.usi) : [] })
}

function mates(position: Position) {
  const trial = position.clone()
  const mating = legalMoves(position).filter((move) => {
    trial.doMove(move, { ignoreValidation: true })
    const mate = trial.checked && !hasLegalMove(trial)
    trial.undoMove(move)
    return mate
  })
  return signOf('mate', usiOf(mating.map(({ to }) => to)))
}

function taken(id: SignId, position: Position | null, arrow: boolean) {
  if (!position) return signOf(id, [])
  const all = grabs(position)
  const squares = (kept: Grab[]) => usiOf(kept.map(({ target }) => target))
  const serious = all.filter(({ gain }) => gain >= SERIOUS)
  const others = position.board
    .listNonEmptySquares()
    .filter((square) => !all.some(({ target }) => target.equals(square)) && capturesOn(position, square).length)
  return signOf(id, squares(serious), {
    small: squares(all.filter(({ gain }) => gain < SERIOUS)),
    covered: usiOf(others),
    arrows: arrow ? serious.map(({ move }) => move.usi) : [],
  })
}

const hasOwn = (position: Position, square: Square, type: PieceType) => {
  const piece = position.board.at(square)
  return piece?.type === type && piece.color === position.color
}

/** Golds and silvers wait at home until the king lives next to them, a rook until the pawn in front of it has left. */
function isAsleep(sfen: string, position: Position, square: Square) {
  const { type } = position.board.at(square)!
  if (type === PieceType.ROOK) return hasOwn(position, new Square(square.file, square.rank + (position.color === Color.BLACK ? -1 : 1)), PieceType.PAWN)
  if (!GUARDS.has(type)) return false
  const king = kingSquare(sfen, position.color)
  const moved = !!king && START.board.at(king)?.type !== PieceType.KING
  return !moved || Math.max(Math.abs(king.file - square.file), Math.abs(king.rank - square.rank)) > 2
}

function sleeping(sfen: string, position: Position) {
  const movable = new Set(legalMoves(position).flatMap(({ from }) => (from instanceof Square ? [from.usi] : [])))
  const asleep = position.board.listSquaresByColor(position.color).filter((square) => {
    const [piece, first] = [position.board.at(square)!, START.board.at(square)]
    return first?.type === piece.type && first.color === piece.color && movable.has(square.usi) && isAsleep(sfen, position, square)
  })
  return signOf('sleep', usiOf(asleep))
}

export function signAt(id: SignId, sfen: string): Sign {
  const position = positionOf(sfen)
  if (id === 'check') return checks(sfen, position)
  if (id === 'mate') return mates(position)
  if (id === 'danger') return taken('danger', passed(position), true)
  return id === 'free' ? taken('free', position, false) : sleeping(sfen, position)
}
