import type { TFunction } from 'i18next'
import { Square } from 'tsshogi'
import { squareName } from '@/utils/notation'
import { pieceName } from '@/utils/pieceValues'
import { positionOf } from '@/utils/shogi'

export function pieceHint(sfen: string, usi: string, t: TFunction) {
  const move = positionOf(sfen).createMoveByUSI(usi)
  if (!move) return ''
  const piece = pieceName(move.pieceType)
  if (usi[1] === '*') return `${t('review.hintDrop', { piece })}${t('tactics.hint.near')}`
  return t('review.hintPiece', { piece, square: squareName(Square.newByUSI(usi.slice(0, 2))!) })
}
