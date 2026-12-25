import type { TFunction } from 'i18next'
import { PieceType, Square } from 'tsshogi'
import type { Lang } from '@/appearance/settings'
import { sees } from '@/app/pieces'
import { pieceName } from '@/utils/pieceValues'
import { applyUsi, hasLegalMove, positionOf } from '@/utils/shogi'
import { outcome } from './exchange'
import type { TesujiItem } from './pick'

const WORTH_MARKING = new Set([
  PieceType.KING,
  PieceType.ROOK,
  PieceType.BISHOP,
  PieceType.GOLD,
  PieceType.SILVER,
  PieceType.DRAGON,
  PieceType.HORSE,
  PieceType.PROM_SILVER,
])

const WINS = 2

export const landing = (usi: string) => usi.slice(2, 4)

function mates(sfen: string, usi: string) {
  const next = applyUsi(sfen, usi)
  const position = next && positionOf(next)
  return !!position && position.checked && !hasLegalMove(position)
}

export const isRight = ({ sfen, answer, also }: TesujiItem, usi: string) => usi === answer || !!also?.includes(usi) || (mates(sfen, answer) && mates(sfen, usi))

/** Another move than the one of the trick. Where the trick has its own text, every accepted move is that trick. */
export const isOther = ({ answer, gain }: TesujiItem, usi: string) => !gain && usi.slice(0, 4) !== answer.slice(0, 4)

/** The pieces a played move attacks: the ones named by the trick, otherwise every valuable one it reaches. */
export function gainMarks({ sfen, answer, marks, gain }: TesujiItem): string[] {
  if (gain) return marks ?? []
  const next = applyUsi(sfen, answer)
  if (!next) return []
  const { board } = positionOf(next)
  const mover = positionOf(sfen).color
  return sees(next, Square.newByUSI(landing(answer))!)
    .filter((square) => {
      const piece = board.at(square)
      return !!piece && piece.color !== mover && WORTH_MARKING.has(piece.type)
    })
    .map((square) => square.usi)
}

/** What a first hint points at: the pieces the trick is about, or the piece the answer takes. */
export function lookSquares(item: TesujiItem): string[] {
  const { board } = positionOf(item.sfen)
  const taken = board.at(Square.newByUSI(landing(item.answer))!) ? [landing(item.answer)] : []
  if (item.mistake && taken.length) return taken
  const marks = gainMarks(item)
  return marks.length ? marks : taken
}

export function gainText(item: TesujiItem, lang: Lang, t: TFunction): string {
  if (item.gain) return item.gain[lang]
  const next = applyUsi(item.sfen, item.answer)
  if (!next) return ''
  if (mates(item.sfen, item.answer)) return t('tactics.gain.mate')
  const position = positionOf(next)
  const hit = gainMarks(item).map((usi) => position.board.at(Square.newByUSI(usi)!)!.type)
  const others = hit.filter((type) => type !== PieceType.KING)
  const wins = others.length > 0 && (outcome(item.sfen, item.answer)?.gain ?? 0) >= WINS
  if (position.checked) return wins ? t('tactics.gain.checkAnd', { piece: pieceName(others[0]) }) : t('tactics.gain.check')
  if (others.length > 1 && wins) return t('tactics.gain.both', { a: pieceName(others[0]), b: pieceName(others[1]) })
  return others.length ? t('tactics.gain.one', { piece: pieceName(others[0]) }) : ''
}

export type Spoiler = { reply: string; text: string }

/** The answer that lets the opponent off after a wrong move, and what it does in a few words. */
export function spoilerOf(item: TesujiItem, usi: string, t: TFunction): Spoiler | null {
  const reply = outcome(item.sfen, usi)?.reply
  const next = applyUsi(item.sfen, usi)
  const move = reply && next ? positionOf(next).createMoveByUSI(reply) : null
  if (!reply || !next || !move) return null
  const text = () => {
    if (move.capturedPieceType) {
      const piece = pieceName(move.capturedPieceType)
      return move.to.usi === landing(usi) ? t('tactics.spoil.taken', { piece }) : t('tactics.spoil.loses', { piece })
    }
    if (move.pieceType === PieceType.KING) return t('tactics.spoil.king')
    if (move.from instanceof Square && [...gainMarks(item), landing(item.answer)].includes(move.from.usi))
      return t('tactics.spoil.runs', { piece: pieceName(move.pieceType) })
    return t('tactics.spoil.quiet')
  }
  return { reply, text: text() }
}
