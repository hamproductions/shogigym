import type { TFunction } from 'i18next'
import { Color, PieceType, type ImmutablePosition, type Square } from 'tsshogi'
import { pieceWord } from '@/utils/coach/names'
import i18n from '@/utils/i18n'
import { spellMarks, squareName } from '@/utils/notation'
import { pieceName } from '@/utils/pieceValues'
import { PIECE_CHAR, moveText, positionOf, sideColor, type Side } from '@/utils/shogi'

const japanese = () => i18n.language === 'ja'

/** An English voice cannot read the kanji of a square, so it gets two numbers. */
export const spokenSquare = (square: Square) => (japanese() ? squareName(square) : `${square.file} ${square.rank}`)

const NAMED: Record<string, PieceType> = {
  ...Object.fromEntries(Object.entries(PIECE_CHAR).map(([type, char]) => [char, type as PieceType])),
  と金: PieceType.PROM_PAWN,
  成香: PieceType.PROM_LANCE,
  成桂: PieceType.PROM_KNIGHT,
  成銀: PieceType.PROM_SILVER,
  王: PieceType.KING,
  竜: PieceType.DRAGON,
}
const PIECES = Object.keys(NAMED)
  .sort((a, b) => b.length - a.length)
  .join('|')
const PIECE = new RegExp(PIECES, 'g')
const PIECE_AGAIN = new RegExp(`([a-z]+?)(s?) \\((${PIECES})\\)`, 'gi')
const RANKS = '一二三四五六七八九'
const SQUARE = new RegExp(`([1-9１-９])([${RANKS}])`, 'g')

/** A text of the board in words that a voice can read in the language of the app. */
export function speakable(text: string, lang: string) {
  const spelled = spellMarks(text, lang)
  if (lang === 'ja') return spelled
  return spelled
    .replace(PIECE_AGAIN, (all, word: string, plural: string, char: string) => (pieceName(NAMED[char]).endsWith(word.toLowerCase()) ? word + plural : all))
    .replace(SQUARE, (_, file: string, rank: string) => ` ${file.normalize('NFKC')} ${RANKS.indexOf(rank) + 1} `)
    .replace(PIECE, (char) => ` ${pieceName(NAMED[char])} `)
    .replace(/\s+([.,:;!?)])/g, '$1')
    .replace(/\(\s+/g, '(')
    .replace(/\s+/g, ' ')
    .trim()
}

const englishMove = (sfen: string, usi: string) => {
  const move = positionOf(sfen).createMoveByUSI(usi)
  if (!move) return usi
  const verb = usi[1] === '*' ? 'dropped on' : move.capturedPieceType ? 'takes on' : 'to'
  return `${pieceName(move.pieceType)} ${verb} ${spokenSquare(move.to)}${move.promote ? ', promotes' : ''}`
}

export const spokenMove = (sfen: string, usi: string, before?: string) =>
  japanese() ? moveText(sfen, usi, before).slice(1).replace('\u3000', '') : englishMove(sfen, usi)

export function whatStands(t: TFunction, position: ImmutablePosition, square: Square, own: Side | null) {
  const piece = position.board.at(square)
  if (!piece) return t('tasks.padEmpty')
  const name = { piece: pieceWord(piece.type) }
  if (own) return t(piece.color === sideColor(own) ? 'tasks.padMine' : 'tasks.padTheirs', name)
  return t(piece.color === Color.BLACK ? 'access.pieceSente' : 'access.pieceGote', name)
}

const FEW = 6

export function whereItGoes(t: TFunction, targets: Square[], nameOf: (square: Square) => string) {
  if (!targets.length) return t('access.goesNowhere')
  if (targets.length > FEW) return t('access.goesMany', { count: targets.length })
  return t('access.goesTo', { squares: targets.map(nameOf).join(japanese() ? '、' : ', ') })
}
