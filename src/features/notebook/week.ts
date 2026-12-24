import { dayBefore, dayLog, practiceDate, practisedOn, type StepKind } from '@/app/daily'
import { loadTsumeHistory, wasFound, type TsumeAttempt } from '@/app/practice'

export type WeekDay = { date: Date; practised: boolean }
export type Progress =
  | { kind: 'solveMore'; mate: number; now: number; nowOf: number; before: number; beforeOf: number }
  | { kind: 'solveFaster'; mate: number; now: number; before: number }
  | { kind: 'moreDays' | 'days'; now: number; before: number }
  | { kind: 'start'; now: number }
  | { kind: 'first' }
export type Week = { days: WeekDay[]; practised: number; mates: string[]; tactics: number; chapters: number; progress: Progress }

const LENGTH = 7
const HISTORY_LIMIT = 500
const LOOK_BACK = 400
const ENOUGH = 5
const CLEARLY_MORE = 0.1
const CLEARLY_FASTER = 0.9

const median = (values: number[]) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]

const solvedIn = (attempts: TsumeAttempt[]) => attempts.filter((attempt) => attempt.result === 'solved')

function mateProgress(now: TsumeAttempt[], before: TsumeAttempt[]): Progress | undefined {
  const lengths = [...new Set(now.map((attempt) => attempt.mate))].sort((a, b) => b - a)
  const pairs = lengths.map((mate) => ({
    mate,
    now: now.filter((attempt) => attempt.mate === mate),
    before: before.filter((attempt) => attempt.mate === mate),
  }))
  for (const pair of pairs) {
    if (pair.now.length < ENOUGH || pair.before.length < ENOUGH) continue
    const [solved, solvedBefore] = [solvedIn(pair.now).length, solvedIn(pair.before).length]
    if (solved / pair.now.length >= solvedBefore / pair.before.length + CLEARLY_MORE)
      return { kind: 'solveMore', mate: pair.mate, now: solved, nowOf: pair.now.length, before: solvedBefore, beforeOf: pair.before.length }
  }
  for (const pair of pairs) {
    const [solved, solvedBefore] = [solvedIn(pair.now), solvedIn(pair.before)]
    if (solved.length < ENOUGH || solvedBefore.length < ENOUGH) continue
    const [time, timeBefore] = [solved, solvedBefore].map((attempts) => Math.round(median(attempts.map((attempt) => attempt.ms)) / 1000))
    if (time <= timeBefore * CLEARLY_FASTER) return { kind: 'solveFaster', mate: pair.mate, now: time, before: timeBefore }
  }
  return undefined
}

export function readWeek(now = Date.now()): Week {
  const today = practiceDate(now)
  const span = (from: number) => Array.from({ length: LENGTH }, (_, index) => dayBefore(today, from + LENGTH - 1 - index))
  const dates = span(0)
  const [logs, logsBefore] = [dates, span(LENGTH)].map((days) => days.map(dayLog))
  const sum = (kind: StepKind) => logs.reduce((total, log) => total + (log.done[kind] ?? 0), 0)
  const history = loadTsumeHistory()
  const daysAgo = (at: number) => Math.round((dayBefore(today, 0).getTime() - dayBefore(practiceDate(at), 0).getTime()) / 86_400_000)
  const thisWeek = history.filter((attempt) => daysAgo(attempt.at) < LENGTH)
  const lastWeek = history.filter((attempt) => daysAgo(attempt.at) >= LENGTH && daysAgo(attempt.at) < 2 * LENGTH)
  const complete = history.length < HISTORY_LIMIT || daysAgo(history.at(-1)!.at) >= 2 * LENGTH
  const practised = logs.filter(practisedOn).length
  const before = logsBefore.filter(practisedOn).length
  const wholeWeekBefore = Array.from({ length: LOOK_BACK }, (_, index) => dayBefore(today, 2 * LENGTH - 1 + index)).some((date) => practisedOn(dayLog(date)))
  const inDays = (): Progress => {
    if (!wholeWeekBefore) return { kind: 'start', now: practised }
    return before ? { kind: practised > before ? 'moreDays' : 'days', now: practised, before } : { kind: 'first' }
  }
  const progress = (complete && mateProgress(thisWeek, lastWeek)) || inDays()
  return {
    days: dates.map((date, index) => ({ date, practised: practisedOn(logs[index]) })),
    practised,
    mates: [...new Set(thisWeek.filter(wasFound).map(({ id }) => id))],
    tactics: sum('tesuji'),
    chapters: sum('opening') + sum('lesson'),
    progress,
  }
}
