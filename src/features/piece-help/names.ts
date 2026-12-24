import { PieceType } from 'tsshogi'
import type { HelpCode } from '@/appearance/pieceHelp'
import i18n from '@/utils/i18n'
import { pieceName } from '@/utils/pieceValues'

export const HELP_TYPES: Record<HelpCode, PieceType[]> = {
  FU: [PieceType.PAWN],
  KY: [PieceType.LANCE],
  KE: [PieceType.KNIGHT],
  GI: [PieceType.SILVER],
  KI: [PieceType.GOLD],
  KA: [PieceType.BISHOP],
  HI: [PieceType.ROOK],
  OU: [PieceType.KING],
  TO: [PieceType.PROM_PAWN, PieceType.PROM_KNIGHT, PieceType.PROM_SILVER, PieceType.PROM_LANCE],
  UM: [PieceType.HORSE],
  RY: [PieceType.DRAGON],
}

export const helpName = (code: HelpCode) => (code === 'TO' ? i18n.t('menus.promoted') : pieceName(HELP_TYPES[code][0]))

export const helpNames = (codes: HelpCode[]) => {
  const names = codes.map((code) => (i18n.language === 'ja' ? helpName(code) : i18n.t('menus.the', { name: helpName(code) })))
  return new Intl.ListFormat(i18n.language, { type: 'conjunction' }).format(names)
}
