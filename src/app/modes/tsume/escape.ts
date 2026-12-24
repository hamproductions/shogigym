import { Color, PieceType, Square, type ImmutablePosition } from 'tsshogi'
import { HAND_ORDER, kingSquare, legalTargets, positionOf, reachable } from '@/utils/shogi'

export type Escape = 'kingTakes' | 'taken' | 'runs' | 'blocked'

const EASIEST: Escape[] = ['kingTakes', 'taken', 'runs', 'blocked']

export function escapeKind(sfen: string, usi: string): Escape {
  const move = positionOf(sfen).createMoveByUSI(usi)
  if (move?.pieceType === PieceType.KING) return move.capturedPieceType ? 'kingTakes' : 'runs'
  return move?.capturedPieceType ? 'taken' : 'blocked'
}

function* movesFrom(position: ImmutablePosition, from: Square | PieceType) {
  for (const to of legalTargets(position, from)) {
    const move = position.createMove(from, to)!
    yield position.isValidMove(move) ? move.usi : move.withPromote().usi
  }
}

export function easiestEscape(sfen: string): { miss: Escape; reply: string } {
  const position = positionOf(sfen)
  const hand = position.hand(position.color)
  const own = position.board.listNonEmptySquares().filter((square) => position.board.at(square)!.color === position.color)
  const sources = [...own, ...HAND_ORDER.filter((type) => hand.count(type) > 0)]
  const replies = sources.flatMap((from) => [...movesFrom(position, from)]).map((reply) => ({ miss: escapeKind(sfen, reply), reply }))
  return replies.reduce((best, entry) => (EASIEST.indexOf(entry.miss) < EASIEST.indexOf(best.miss) ? entry : best))
}

export function kingExits(sfen: string, color: Color): Square[] {
  const king = kingSquare(sfen, color)
  return king ? reachable(sfen, king) : []
}

export function guardedAround(sfen: string): Square[] {
  const position = positionOf(sfen)
  const king = kingSquare(sfen, position.color)
  if (!king) return []
  const around = [-1, 0, 1].flatMap((file) => [-1, 0, 1].map((rank) => new Square(king.file + file, king.rank + rank)))
  return around.filter((square) => square.valid && !square.equals(king) && position.board.at(square)?.color !== position.color)
}
