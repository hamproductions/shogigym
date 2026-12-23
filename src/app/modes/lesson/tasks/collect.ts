import { PieceType, Square, type Color, type Position } from 'tsshogi'
import { legalTargets, positionOf, promotionOptions } from '@/utils/shogi'

const SEARCH_LIMIT = 60000

export function turnTo(sfen: string, color: Color) {
  const position = positionOf(sfen)
  position.setColor(color)
  return position.sfen
}

export const collectTargets = (position: Position, from: Square) =>
  legalTargets(position, from).filter((square) => position.board.at(square)?.type !== PieceType.KING)

export function collectStep(sfen: string, usi: string) {
  const position = positionOf(sfen)
  const { color } = position
  const move = position.createMoveByUSI(usi)
  if (!move || !position.isValidMove(move) || !position.doMove(move)) return null
  position.setColor(color)
  return position.sfen
}

export const starsFor = (moves: number, best: number) => (moves <= best ? 3 : moves === best + 1 ? 2 : 1)

type State = { sfen: string; at: Square; left: string[]; line: string[] }

export function solveCollect(start: string, piece: string, squares: string[]): string[] | 'unreachable' | 'too large' {
  const from = Square.newByUSI(piece)
  const mover = from && positionOf(start).board.at(from)
  if (!from || !mover) return 'unreachable'
  const first: State = { sfen: turnTo(start, mover.color), at: from, left: squares, line: [] }
  const seen = new Set<string>()
  const queue = [first]
  for (let head = 0; head < queue.length; head++) {
    if (head > SEARCH_LIMIT) return 'too large'
    const { sfen, at, left, line } = queue[head]
    const position = positionOf(sfen)
    for (const to of collectTargets(position, at)) {
      const rest = left.filter((usi) => usi !== to.usi)
      for (const move of promotionOptions(position, at, to).reverse()) {
        const next = collectStep(sfen, move.usi)
        if (!next) continue
        if (!rest.length) return [...line, move.usi]
        const key = `${next.split(' ')[0]}|${rest.join()}`
        if (seen.has(key)) continue
        seen.add(key)
        queue.push({ sfen: next, at: to, left: rest, line: [...line, move.usi] })
      }
    }
  }
  return 'unreachable'
}
