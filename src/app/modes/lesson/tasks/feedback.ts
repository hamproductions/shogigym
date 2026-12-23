import type { TFunction } from 'i18next'
import { PieceType, type Color, type Position, type Square } from 'tsshogi'
import { PIECE_INFO } from '@/app/pieces'
import type { LessonTask, TapTask } from '@/utils/curriculum'
import { legalTargets, PIECE_CHAR } from '@/utils/shogi'

const SHAKE = [0, -5, 4, -3, 2, 0].map((x) => ({ transform: `translateX(${x}px)` }))

export function shake(selector: string) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  document.querySelector(selector)?.animate(SHAKE, { duration: 260, easing: 'ease-out' })
}

export const pieceName = (type: PieceType, lang: string) =>
  lang === 'ja' ? PIECE_CHAR[type] : PIECE_INFO[type].en.replace(/ general| \(.*\)/g, '').toLowerCase()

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
    })?.piece
}

export function missText(t: TFunction, lang: string, task: LessonTask, position: Position, square: Square, mine: Color) {
  const { board } = position
  const tapped = board.at(square)
  if (task.kind === 'collect') return t(tapped?.color === mine ? 'tasks.otherPiece' : 'tasks.cannotGo')
  const mover = moverOf(task, position)
  if (mover) return t('tasks.pieceCannotGo', { piece: pieceName(mover.type, lang), moves: PIECE_INFO[mover.type].moves })
  const wanted = board.listNonEmptySquares().filter(({ usi }) => task.squares.includes(usi))
  if (!tapped && wanted.length === task.squares.length) return t('tasks.emptySquare')
  if (tapped && !wanted.length) return t('tasks.occupied')
  if (tapped && wanted.length === task.squares.length && wanted.every((at) => board.at(at)!.color !== tapped.color))
    return t(tapped.color === mine ? 'tasks.yourPiece' : 'tasks.theirPiece')
  return t('tasks.notHere')
}
