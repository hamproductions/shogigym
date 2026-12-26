import { Square, type PieceType } from 'tsshogi'
import { dayLog, practiceDate, type DayIdea } from '@/app/daily'
import { pictureOf } from '@/app/modes/lesson/finish/endPosition'
import { attackerOf, loadProblems, problemById, type TsumeAttempt } from '@/app/practice'
import type { SheetBoard } from '@/features/sheets/types'
import { positionOf } from '@/utils/shogi'

export type DayPicture =
  { kind: 'idea'; idea: DayIdea; board: SheetBoard } | { kind: 'mate'; mate: number; board: SheetBoard; first: string; drop?: PieceType; guard?: PieceType }

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString()

export async function pictureOfToday(history: TsumeAttempt[]): Promise<DayPicture | null> {
  const { idea } = dayLog()
  if (idea) return { kind: 'idea', idea, board: pictureOf(idea.sfen, idea.side, idea.squares) }
  const today = history.filter((attempt) => sameDay(practiceDate(attempt.at), practiceDate()))
  const attempt = today.find(({ result }) => result !== 'solved') ?? today[0]
  if (!attempt) return null
  await loadProblems()
  const problem = problemById(attempt.id)
  if (!problem) return null
  const [first] = problem.pv
  const position = positionOf(problem.sfen)
  const move = first && position.createMoveByUSI(first)
  if (!move) return null
  const from = move.from instanceof Square ? move.from : null
  const support = !from && position.listAttackers(move.to).find((square) => position.board.at(square)?.color === move.color)
  const guard = support ? position.board.at(support)?.type : undefined
  if (!position.doMove(move)) return null
  const king = position.board.findKing(position.color)
  const squares = [from, move.to, support, king].flatMap((square) => (square ? [square.usi] : []))
  const side = attackerOf(problem)
  return {
    kind: 'mate',
    mate: problem.mate,
    board: { ...pictureOf(problem.sfen, side, squares), good: undefined, arrows: [first] },
    first,
    drop: from ? undefined : move.pieceType,
    guard,
  }
}
