import { PieceType, type Position, type Square } from 'tsshogi'
import i18n from '@/utils/i18n'
import { squareName } from '@/utils/notation'
import { pieceName } from '@/utils/pieceValues'

const PROMOTED: Partial<Record<PieceType, string>> = {
  [PieceType.PROM_LANCE]: '成香',
  [PieceType.PROM_KNIGHT]: '成桂',
  [PieceType.PROM_SILVER]: '成銀',
}

export const pieceWord = (type: PieceType) => (i18n.language === 'ja' && PROMOTED[type]) || pieceName(type)

export function pieceInText(type: PieceType) {
  if (i18n.language === 'ja') {
    if (type === PieceType.PROM_PAWN) return 'と金'
    if (type === PieceType.ROOK) return '飛車'
    if (type === PieceType.KNIGHT) return '桂馬'
  }
  return pieceWord(type)
}

export const named = (position: Position, square: Square) => ({ piece: pieceWord(position.board.at(square)!.type), square: squareName(square) })
