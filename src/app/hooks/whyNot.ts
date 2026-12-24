import type { TFunction } from 'i18next'
import { Color, PieceType, Square, type ImmutablePosition, type Piece } from 'tsshogi'
import { PIECE_INFO, sees } from '@/app/pieces'
import { pieceName } from '@/app/modes/lesson/tasks/feedback'
import { faceText } from '@/rendering/koma'

/** The sign as it stands on the board, where the two kings differ. */
export const signOf = ({ type, color }: Pick<Piece, 'type' | 'color'>) => faceText(type, color, 'one')

const holds = (squares: Square[], to: Square) => squares.some((square) => square.equals(to))

const reachAlone = (type: PieceType, color: Color, from: Square) => {
  const sign = color === Color.BLACK ? 1 : -1
  return PIECE_INFO[type].steps.flatMap(({ dx, dy, slide }) =>
    Array.from({ length: slide ? 8 : 1 }, (_, i) => new Square(from.file - dx * sign * (i + 1), from.rank + dy * sign * (i + 1))).filter(({ valid }) => valid),
  )
}

function whyNoDrop(t: TFunction, piece: string, position: ImmutablePosition, type: PieceType, to: Square) {
  const { board, color, checked } = position
  if (board.at(to)) return t('miss.dropOccupied')
  const own = board.listNonEmptySquares().some((at) => at.file === to.file && board.at(at)!.type === PieceType.PAWN && board.at(at)!.color === color)
  if (type === PieceType.PAWN && own) return t('miss.twoPawns')
  if (!reachAlone(type, color, to).length) return t('miss.deadEnd', { piece })
  if (checked) return t('miss.inCheck')
  return t(type === PieceType.PAWN ? 'miss.pawnMate' : 'miss.dropOccupied')
}

/** Why the piece the learner holds cannot go to this square, in words a beginner knows. */
export function whyNot(t: TFunction, lang: string, position: ImmutablePosition, sfen: string, from: Square | PieceType, to: Square) {
  const type = from instanceof Square ? position.board.at(from)?.type : from
  if (!type) return null
  const piece = pieceName(type, lang)
  if (!(from instanceof Square)) return whyNoDrop(t, piece, position, type, to)
  if (position.board.at(to)?.color === position.color) return t('miss.ownPiece')
  const inReach = holds(sees(sfen, from), to)
  if (type === PieceType.KING) return t(inReach ? 'miss.kingAttacked' : 'miss.kingFar', { king: signOf({ type, color: position.color }) })
  if (inReach) return t(position.checked ? 'miss.inCheck' : 'app.thatMoveWouldLeaveYour')
  if (holds(reachAlone(type, position.color, from), to)) return t('miss.blocked', { piece })
  return t('tasks.pieceCannotGo', { piece, moves: PIECE_INFO[type].moves })
}

/** Name and moves of a piece, and whether it is stuck right now. */
export function lookUp(t: TFunction, lang: string, piece: Pick<Piece, 'type' | 'color'>, stuck: boolean) {
  const { type } = piece
  const ja = lang === 'ja'
  const sign = signOf(piece)
  const name = pieceName(type, lang)
  const { moves } = PIECE_INFO[type]
  const words =
    type === PieceType.KING
      ? t('miss.lookUpKing', { sign })
      : ja
        ? t('miss.lookUp', { piece: name, moves })
        : t('miss.lookUp', { piece: name[0].toUpperCase() + name.slice(1), sign, moves: moves[0].toLowerCase() + moves.slice(1) })
  return stuck ? `${words}${ja ? '' : ' '}${t('miss.stuckNow')}` : words
}
