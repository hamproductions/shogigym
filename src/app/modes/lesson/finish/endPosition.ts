import { Square } from 'tsshogi'
import type { SheetBoard } from '@/features/sheets/types'
import { engineReady, hasLegalMove, positionOf, type Side } from '@/utils/shogi'

const WHOLE_GAME = 20
const PICTURE = 5

export function pieceCount(sfen: string) {
  const [board, , hands = '-'] = sfen.split(' ')
  const held = hands === '-' ? 0 : [...hands.matchAll(/(\d*)[A-Za-z]/g)].reduce((sum, [, count]) => sum + Number(count || 1), 0)
  return board.replace(/[^A-Za-z]/g, '').length + held
}

export const isWholeGame = (sfen: string) => pieceCount(sfen) >= WHOLE_GAME

export const canPlayOn = (sfen: string) => engineReady(sfen) && hasLegalMove(positionOf(sfen))

function span(values: number[]) {
  const [low, high] = [Math.min(...values), Math.max(...values)]
  const size = Math.max(PICTURE, high - low + 1)
  const start = Math.min(Math.max(1, Math.round((low + high - size + 1) / 2)), 10 - size)
  return [start, start + size - 1]
}

export function pictureOf(sfen: string, side: Side, squares: string[]): SheetBoard {
  const marked = squares.flatMap((usi) => Square.newByUSI(usi) ?? [])
  const flip = side === 'gote'
  if (!marked.length) return { sfen, flip }
  const [right, left] = span(marked.map((square) => square.file))
  const [top, bottom] = span(marked.map((square) => square.rank))
  return { sfen, flip, good: squares, crop: flip ? [right, bottom, left, top] : [left, top, right, bottom] }
}
