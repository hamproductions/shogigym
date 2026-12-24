import { Color, Square, type ImmutablePosition } from 'tsshogi'
import i18n from '@/utils/i18n'
import { spokenSquare } from '@/features/board-keys/words'
import { pieceWord } from '@/utils/coach/names'

export function boardLabel(position: ImmutablePosition, lastMove?: string) {
  const to = lastMove ? Square.newByUSI(lastMove.slice(2, 4)) : null
  const piece = to && position.board.at(to)
  return [
    i18n.t('board.shogiBoard'),
    piece && i18n.t('access.lastMove', { piece: pieceWord(piece.type), square: spokenSquare(to) }),
    i18n.t(position.color === Color.BLACK ? 'access.senteToMove' : 'access.goteToMove'),
  ]
    .filter(Boolean)
    .join('')
}
