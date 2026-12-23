import type { TFunction } from 'i18next'
import { Square } from 'tsshogi'
import { PIECE_INFO } from '@/app/pieces'
import { squareName } from '@/utils/notation'
import { positionOf } from '@/utils/shogi'

export function pieceHint(sfen: string, usi: string, t: TFunction) {
  const move = positionOf(sfen).createMoveByUSI(usi)
  if (!move) return ''
  const piece = PIECE_INFO[move.pieceType].ja.slice(0, 1)
  return usi[1] === '*' ? t('review.hintDrop', { piece }) : t('review.hintPiece', { piece, square: squareName(Square.newByUSI(usi.slice(0, 2))!) })
}
