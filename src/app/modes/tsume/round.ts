import { practiceDate } from '@/app/daily'
import { groupOf } from './firstMates'
import { wasFound, type Problem, type TsumeAttempt, type TsumeResult } from './problems'

export const ROUND = 5

export type Place = TsumeResult | undefined

export function placesOf({ id }: Problem, results: TsumeResult[], found: Set<string>): Place[] {
  const group = groupOf(id)
  if (group) return group.puzzles.map((puzzle) => (found.has(puzzle.id) ? 'solved' : undefined))
  return Array.from({ length: ROUND }, (_, index) => results[index])
}

export function foundToday(history: TsumeAttempt[]) {
  const today = practiceDate().toDateString()
  const attempts = history.filter(({ at }) => practiceDate(at).toDateString() === today)
  return new Set(attempts.filter(wasFound).map(({ id }) => id)).size
}
