import type { TFunction } from 'i18next'
import { Square } from 'tsshogi'
import { PIECE_INFO } from '@/app/pieces'
import i18n from '@/utils/i18n'
import { pieceName } from '@/utils/pieceValues'
import { PIECE_CHAR, positionOf } from '@/utils/shogi'

export function movingPiece(sfen: string, usi: string, t: TFunction) {
  const move = positionOf(sfen).createMoveByUSI(usi)
  if (!move) return ''
  const piece = i18n.language === 'ja' ? PIECE_INFO[move.pieceType].ja : `${pieceName(move.pieceType)} (${PIECE_CHAR[move.pieceType]})`
  return t(move.from instanceof Square ? 'mates.hint.onBoard' : 'mates.hint.inHand', { piece })
}
