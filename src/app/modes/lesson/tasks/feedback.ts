import type { TFunction } from 'i18next'
import { PieceType, type Color, type Position, type Square } from 'tsshogi'
import { PIECE_INFO } from '@/app/pieces'
import { lessonText } from '@/utils/book'
import type { LessonTask, TapTask } from '@/utils/curriculum'
import type { Course, JosekiNode } from '@/utils/model'
import { legalTargets, PIECE_CHAR } from '@/utils/shogi'

const SHAKE = [0, -5, 4, -3, 2, 0].map((x) => ({ transform: `translateX(${x}px)` }))

export function shake(selector: string) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  document.querySelector(selector)?.animate(SHAKE, { duration: 260, easing: 'ease-out' })
}

export const pieceName = (type: PieceType, lang: string) =>
  lang === 'ja' ? PIECE_CHAR[type] : PIECE_INFO[type].en.replace(/ general| \(.*\)/g, '').toLowerCase()

export function triedLine(node: JosekiNode | undefined, usi: string, lang: string, course: Pick<Course, 'baseId'>) {
  const texts: string[] = []
  let at = node?.branches.find((branch) => branch.usi === usi && branch.kind === 'deviation')?.child
  while (at) {
    texts.push(lessonText(at.comment, at.commentEn, lang, course) ?? '')
    at = (at.branches.find((branch) => branch.kind === 'main') ?? at.branches[0])?.child
  }
  return texts.some(Boolean) ? texts : []
}

function moverOf({ squares }: TapTask, position: Position) {
  if (squares.length < 2) return undefined
  return position.board
    .listNonEmptySquares()
    .map((from) => ({ from, piece: position.board.at(from)! }))
    .find(({ from, piece }) => {
      const own = position.clone()
      own.setColor(piece.color)
      const reach = legalTargets(own, from)
      return reach.length === squares.length && reach.every(({ usi }) => squares.includes(usi))
    })
}

const nextTo = (a: Square, b: Square) => Math.max(Math.abs(a.file - b.file), Math.abs(a.rank - b.rank)) === 1

export function missText(t: TFunction, lang: string, task: LessonTask, position: Position, square: Square, mine: Color) {
  const { board } = position
  const tapped = board.at(square)
  if (task.kind === 'collect') return t(tapped?.color === mine ? 'tasks.otherPiece' : 'tasks.cannotGo')
  const mover = moverOf(task, position)
  if (mover?.piece.type === PieceType.KING && nextTo(mover.from, square))
    return t(tapped?.color === mover.piece.color ? 'miss.kingBlocked' : 'miss.kingAttacked')
  if (mover) return t('tasks.pieceCannotGo', { piece: pieceName(mover.piece.type, lang), moves: PIECE_INFO[mover.piece.type].moves })
  const wanted = board.listNonEmptySquares().filter(({ usi }) => task.squares.includes(usi))
  if (!tapped && wanted.length === task.squares.length) return t('tasks.emptySquare')
  if (tapped && !wanted.length) return t('tasks.occupied')
  if (tapped && wanted.length === task.squares.length && wanted.every((at) => board.at(at)!.color !== tapped.color))
    return t(tapped.color === mine ? 'tasks.yourPiece' : 'tasks.theirPiece')
  return t('tasks.notHere')
}
