import { Color, Piece, PieceType, Square, type ImmutablePosition } from 'tsshogi'
import { finishedChapters } from '@/data/curriculum'
import { markKnown } from '@/features/sheets/sheetMarks'
import type { LessonTask, TapTask } from '@/utils/curriculum'
import { COURSES, courseLoaded, loadedCourses, walkNodes } from '@/utils/model'
import { legalTargets, positionOf, reachable } from '@/utils/shogi'
import { cardKey, getCard, isDueCard, LADDER } from '@/utils/srs'
import type { TapItem } from './cards'

const UNIT = 'lesson-rules-moves'
const ROUND = 3
const LEARNED = 4

export const PIECE_SHEET = 'piece-moves'
export const FIRST_PIECES = [
  PieceType.PAWN,
  PieceType.LANCE,
  PieceType.KNIGHT,
  PieceType.SILVER,
  PieceType.GOLD,
  PieceType.BISHOP,
  PieceType.ROOK,
  PieceType.KING,
]

const CHAPTERS: [number, PieceType[]][] = [
  [1, [PieceType.PAWN, PieceType.LANCE]],
  [2, [PieceType.KNIGHT]],
  [3, [PieceType.SILVER]],
  [4, [PieceType.GOLD]],
  [6, [PieceType.BISHOP]],
  [7, [PieceType.ROOK]],
  [8, [PieceType.KING]],
  [9, [PieceType.DRAGON, PieceType.HORSE]],
  [10, [PieceType.PROM_PAWN, PieceType.PROM_KNIGHT]],
]

export const pieceKey = (type: PieceType) => cardKey('piece', type)

export const teachesPieces = (courseId: string) => courseId.startsWith(`${UNIT}-`)

export const pieceCourses = () => COURSES.filter(({ setupId }) => setupId === UNIT)

/** Answered right again after a break of three days. */
export const pieceLearned = (type: PieceType) => (getCard(pieceKey(type))?.level ?? 0) >= LEARNED

export function starSheet() {
  if (FIRST_PIECES.every(pieceLearned)) markKnown(PIECE_SHEET)
}

const sameSquares = (reach: Square[], squares: string[]) => reach.length === squares.length && reach.every(({ usi }) => squares.includes(usi))

/** The piece whose moves a lesson task is about, and the squares it stands on there. */
export function pieceTaught(task: LessonTask, { board }: ImmutablePosition, sfen: string): { type: PieceType; squares: string[] } | undefined {
  if (task.kind === 'collect') {
    const piece = board.at(Square.newByUSI(task.piece)!)
    return piece ? { type: piece.type, squares: [task.piece, ...task.squares] } : undefined
  }
  if (task.squares.length < 2) return undefined
  const from = board.listNonEmptySquares().find((square) => board.at(square)!.color === Color.BLACK && sameSquares(reachable(sfen, square), task.squares))
  return from ? { type: board.at(from)!.type, squares: [from.usi] } : undefined
}

let places: { version: number; squares: Map<PieceType, string[]> } | null = null

function placesFromLessons() {
  if (places?.version === loadedCourses()) return places.squares
  const squares = new Map<PieceType, string[]>()
  for (const course of pieceCourses().filter(courseLoaded))
    walkNodes(course.root, ({ sfen, figures = [] }) => {
      for (const { task } of figures) {
        const taught = task && pieceTaught(task, positionOf(sfen), sfen)
        if (taught) squares.set(taught.type, [...new Set([...(squares.get(taught.type) ?? []), ...taught.squares])])
      }
    })
  places = { version: loadedCourses(), squares }
  return squares
}

function alone(type: PieceType, usi: string) {
  const { file, rank } = Square.newByUSI(usi)!
  const row = [9 - file || '', new Piece(Color.BLACK, type).sfen, file - 1 || ''].join('')
  return `${Array.from({ length: 9 }, (_, i) => (i + 1 === rank ? row : '9')).join('/')} b - 1`
}

const NO_WORDS = { ja: '', en: '' }

function pieceCard(type: PieceType): TapItem[] {
  const boards = (placesFromLessons().get(type) ?? []).flatMap((usi) => {
    const sfen = alone(type, usi)
    const squares = legalTargets(positionOf(sfen), Square.newByUSI(usi)!).map((square) => square.usi)
    return squares.length ? [{ sfen, squares }] : []
  })
  const board = boards[Math.floor(Math.random() * boards.length)]
  const task = (squares: string[]): TapTask => ({ kind: 'tap', prompt: NO_WORDS, done: NO_WORDS, squares })
  return board ? [{ kind: 'tap', key: pieceKey(type), sfen: board.sfen, side: 'sente', piece: type, task: task(board.squares) }] : []
}

function knownPieces(finished = finishedChapters()) {
  return CHAPTERS.flatMap(([chapter, types]) => types.filter((type) => finished.has(`${UNIT}-${chapter}`) || getCard(pieceKey(type))))
}

const need = (type: PieceType) => getCard(pieceKey(type)) ?? { level: 0, due: 0 }
const needFirst = (a: PieceType, b: PieceType) => need(a).level - need(b).level || need(a).due - need(b).due

export const duePieces = (now: number) =>
  knownPieces()
    .filter((type) => isDueCard(need(type), now))
    .sort(needFirst)
    .slice(0, ROUND)

export const duePieceCards = (now: number) => duePieces(now).flatMap(pieceCard)

function justAsked(type: PieceType, now: number) {
  const card = getCard(pieceKey(type))
  return !!card && now - (card.due - LADDER[card.level - 1]) < LADDER[0]
}

/** Three pieces, whether they are due or not: the ones that need it most, then new ones, and only then the ones asked a moment ago. */
export function pieceRound(now: number): TapItem[] {
  const known = knownPieces().sort(needFirst)
  const due = known.filter((type) => isDueCard(need(type), now))
  const rested = known.filter((type) => !justAsked(type, now))
  return [...new Set([...due, ...rested, ...FIRST_PIECES.filter((type) => !known.includes(type)), ...known])].slice(0, ROUND).flatMap(pieceCard)
}

/** Everything between the piece and the tapped square of a long line, so that a line takes one tap. */
export function lineTo({ sfen, task }: Pick<TapItem, 'sfen' | 'task'>, { file, rank, usi }: Square): string[] {
  const from = positionOf(sfen).board.listNonEmptySquares()[0]
  const [files, ranks] = [file - from.file, rank - from.rank]
  const steps = Math.max(Math.abs(files), Math.abs(ranks))
  if (files && ranks && Math.abs(files) !== Math.abs(ranks)) return [usi]
  return Array.from({ length: steps }, (_, i) => new Square(from.file + ((i + 1) * files) / steps, from.rank + ((i + 1) * ranks) / steps).usi).filter(
    (square) => task.squares.includes(square),
  )
}

/** Runs along lines and also steps one square beside them. */
export const stepsToo = (type: PieceType) => type === PieceType.HORSE || type === PieceType.DRAGON

export const runsFar = (type: PieceType) => [PieceType.LANCE, PieceType.BISHOP, PieceType.ROOK, PieceType.HORSE, PieceType.DRAGON].includes(type)
