import { Square } from 'tsshogi'
import type { BoardArrow } from '@/rendering/Board3D'
import { sees } from '@/app/pieces'
import { positionOf } from '@/utils/shogi'
import { gainMarks, landing, lookSquares } from './marks'
import { boardOf } from './round'
import { isDone, type TesujiState } from './state'

type Heat = { square: Square; color: number; opacity: number }

const GREEN = '#4f8a2a'
const BLUE = '#1f7ae0'
const RED = '#d2402a'
const FOUND = { color: 0x3f9a4f, opacity: 0.5 }
const LOOK = { color: 0x1f7ae0, opacity: 0.5 }
const NEAR = { color: 0x4aa3d9, opacity: 0.4 }
const MISSED = { color: 0xd2402a, opacity: 0.35 }

const tint = (squares: string[], look: Omit<Heat, 'square'>): Heat[] => squares.map((usi) => ({ square: Square.newByUSI(usi)!, ...look }))

function around(usi: string) {
  const { file, rank } = Square.newByUSI(usi)!
  return [-1, 0, 1]
    .flatMap((x) => [-1, 0, 1].map((y) => [file + x, rank + y]))
    .filter(([x, y]) => x >= 1 && x <= 9 && y >= 1 && y <= 9)
    .map(([x, y]) => new Square(x, y).usi)
}

function reachArrows(sfen: string, usi: string): BoardArrow[] {
  const { board, color } = positionOf(sfen)
  return board
    .listNonEmptySquares()
    .filter((from) => sees(sfen, from).some((square) => square.usi === usi))
    .map((from) => ({ usi: `${from.usi}${usi}`, color: board.at(from)!.color === color ? BLUE : RED }))
}

export function boardArrows({ item, status, swap, hint, round, seat, played }: TesujiState, cursor: number): BoardArrow[] {
  if (swap) return status === 'deciding' && hint ? reachArrows(item.sfen, landing(item.answer)) : []
  if (round && boardOf(round).quiet) return (status === 'shown' || status === 'right') && cursor === 0 ? [{ usi: item.answer, color: RED }] : []
  if (seat) return [{ usi: item.mistake!, color: RED }, ...(isDone({ status }) && cursor === 0 ? [{ usi: item.answer, color: GREEN }] : [])]
  if ((status === 'shown' || (status === 'picture' && hint)) && cursor === 0) return [{ usi: item.answer, color: GREEN }]
  if (status === 'right' && cursor === 1) {
    const answer = played ?? item.answer
    return gainMarks({ ...item, answer }).map((mark) => ({ usi: `${landing(answer)}${mark}`, color: GREEN }))
  }
  return []
}

export function boardHeat({ item, status, targets, found, wrong, hint, swap }: TesujiState): Heat[] {
  if (status === 'picture' && hint) return tint([landing(item.answer)], FOUND)
  if (swap) return status === 'deciding' ? tint([landing(item.answer)], LOOK) : []
  if (status === 'aiming')
    return [...tint(found, FOUND), ...tint(hint ? targets.filter((usi) => !found.includes(usi)) : [], LOOK), ...tint(wrong ? [wrong] : [], MISSED)]
  if (status !== 'asking') return []
  if (hint > 1 && item.answer[1] === '*') return tint(around(landing(item.answer)), NEAR)
  if (targets.length) return tint(targets, FOUND)
  return hint ? tint(lookSquares(item), LOOK) : []
}
