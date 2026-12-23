import { dayLog, practiceDate, type DayIdea } from '@/app/daily'
import { pictureOf } from '@/app/modes/lesson/finish/endPosition'
import { attackerOf, loadProblems, problemById, type TsumeAttempt } from '@/app/practice'
import type { SheetBoard } from '@/features/sheets/types'

export type DayPicture = { kind: 'idea'; idea: DayIdea; board: SheetBoard } | { kind: 'mate'; mate: number; board: SheetBoard }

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
  const side = attackerOf(problem)
  return { kind: 'mate', mate: problem.mate, board: { ...pictureOf(problem.sfen, side, [first.slice(2, 4)]), good: undefined, arrows: [first] } }
}
