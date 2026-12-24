import { Color, Piece, PieceType, Square } from 'tsshogi'
import { FIRST_PIECES } from '@/app/modes/drill/pieces'

export type Question = { type: PieceType; lines: boolean; choices: PieceType[] }

const AGAIN_AFTER = 4

const ALIKE: Partial<Record<PieceType, PieceType[]>> = {
  [PieceType.PAWN]: [PieceType.LANCE, PieceType.SILVER],
  [PieceType.LANCE]: [PieceType.KNIGHT, PieceType.PAWN],
  [PieceType.KNIGHT]: [PieceType.LANCE, PieceType.SILVER],
  [PieceType.SILVER]: [PieceType.GOLD, PieceType.KNIGHT],
  [PieceType.GOLD]: [PieceType.SILVER, PieceType.KING],
  [PieceType.BISHOP]: [PieceType.ROOK, PieceType.GOLD],
  [PieceType.ROOK]: [PieceType.BISHOP, PieceType.LANCE],
  [PieceType.KING]: [PieceType.GOLD, PieceType.ROOK],
}

const PLACES: Partial<Record<PieceType, string>> = { [PieceType.LANCE]: '5g', [PieceType.KNIGHT]: '5f' }

export const placeOf = (type: PieceType) => Square.newByUSI(PLACES[type] ?? '5e')!

export function boardOf(type: PieceType) {
  const { rank } = placeOf(type)
  return `${Array.from({ length: 9 }, (_, i) => (i + 1 === rank ? `4${new Piece(Color.BLACK, type).sfen}4` : '9')).join('/')} b - 1`
}

const mixed = <T>(list: T[]) =>
  list
    .map((entry) => ({ entry, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ entry }) => entry)

export function ask(type: PieceType, lines: boolean): Question {
  const [alike] = mixed(ALIKE[type] ?? [])
  const [other] = mixed(FIRST_PIECES.filter((piece) => piece !== type && piece !== alike))
  return { type, lines, choices: mixed([type, alike, other]) }
}

/** Without a piece read so far the eight pieces come with their moves first. Later only the unread ones come, and all eight once every one is read. */
export function newRound(read: PieceType[], withLines: boolean): Question[] {
  const unread = FIRST_PIECES.filter((type) => !read.includes(type))
  const plain = mixed(unread.length ? unread : FIRST_PIECES).map((type) => ask(type, false))
  return withLines && !read.length ? [...mixed(FIRST_PIECES).map((type) => ask(type, true)), ...plain] : plain
}

export function askAgain(questions: Question[], at: number): Question[] {
  const { type, lines } = questions[at]
  const place = Math.min(questions.length, at + AGAIN_AFTER)
  return [...questions.slice(0, place), ask(type, lines), ...questions.slice(place)]
}
