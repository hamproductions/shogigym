import { InitialPositionSFEN, Square } from 'tsshogi'
import type { SheetBoard } from '@/features/sheets/types'
import { mainBranch } from '@/utils/book'
import type { Course, JosekiNode } from '@/utils/model'
import { positionOf, sideColor } from '@/utils/shogi'
import { pictureOf } from './finish/endPosition'

const CLOSE_UP = 6
const LAST_PLACES = 5
const EDGES = [1, 2, 3, 4]

const boards = new WeakMap<Course, SheetBoard>()

const squaresOf = (usis: string[]) => usis.flatMap((usi) => Square.newByUSI(usi) ?? [])
const spread = (values: number[]) => Math.max(...values) - Math.min(...values) + 1
const fits = (squares: Square[]) =>
  squares.length > 0 && spread(squares.map(({ file }) => file)) <= CLOSE_UP && spread(squares.map(({ rank }) => rank)) <= CLOSE_UP

function firstAction({ figures, branches }: JosekiNode) {
  const task = figures?.find((figure) => figure.task)?.task
  if (task) return squaresOf([...(task.kind === 'collect' ? [task.piece] : []), ...task.squares])
  return branches.slice(0, 1).flatMap(({ usi }) => squaresOf([usi.slice(0, 2), usi.slice(2, 4)]))
}

function builtFromStart({ root, userSide }: Course) {
  const reached: string[] = []
  let node = root
  for (let branch = mainBranch(node); branch?.child; branch = mainBranch(node)) {
    reached.push(branch.usi.slice(2, 4))
    node = branch.child
  }
  const { board } = positionOf(node.sfen)
  const own = squaresOf([...new Set(reached)]).filter((square) => board.at(square)?.color === sideColor(userSide))
  return { sfen: node.sfen, squares: own.slice(-LAST_PLACES) }
}

/** The part of the board with the most pieces that still shows where the chapter begins. */
function busiest(pieces: Square[], action: Square[]) {
  const wanted = fits(action) ? action : action.slice(-1)
  const inside = (file: number, rank: number) => (square: Square) =>
    square.file >= file && square.file < file + CLOSE_UP && square.rank >= rank && square.rank < rank + CLOSE_UP
  const windows = EDGES.flatMap((file) => EDGES.map((rank) => ({ file, rank }))).filter(({ file, rank }) => wanted.every(inside(file, rank)))
  const count = ({ file, rank }: { file: number; rank: number }) => pieces.filter(inside(file, rank)).length
  return windows.toSorted((a, b) => count(b) - count(a))[0]
}

function draw(course: Course): SheetBoard {
  const { root, userSide } = course
  const flip = userSide === 'gote'
  const around = (sfen: string, squares: Square[]) => ({
    ...pictureOf(
      sfen,
      userSide,
      squares.map(({ usi }) => usi),
    ),
    good: undefined,
  })
  if (root.sfen === InitialPositionSFEN.STANDARD) {
    const { sfen, squares } = builtFromStart(course)
    if (squares.length) return around(sfen, fits(squares) ? squares : squares.slice(-1))
  }
  const pieces = positionOf(root.sfen).board.listNonEmptySquares()
  if (fits(pieces)) return around(root.sfen, pieces)
  const { file, rank } = busiest(pieces, firstAction(root))
  const [right, left, top, bottom] = [file, file + CLOSE_UP - 1, rank, rank + CLOSE_UP - 1]
  return { sfen: root.sfen, flip, crop: flip ? [right, bottom, left, top] : [left, top, right, bottom] }
}

/** The position that tells a chapter apart: what it builds from the first move, or the part of the board where it begins. Never the answer. */
export function chapterBoard(course: Course): SheetBoard {
  const known = boards.get(course)
  if (known) return known
  const board = draw(course)
  boards.set(course, board)
  return board
}
