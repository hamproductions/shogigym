import { useSyncExternalStore } from 'react'
import type { Level } from '@/app/types'
import type { TsumeAttempt } from '@/app/practice'
import type { Text } from '@/data/strategies'
import type { Side } from '@/utils/shogi'

export type StepKind = 'tsume' | 'review' | 'opening' | 'lesson' | 'tesuji'
export type Counts = Partial<Record<StepKind, number>>
export type DayIdea = { course: string; title: Text; text?: Text; sfen: string; side: Side; squares: string[] }
export type DayLog = { done: Counts; goals?: Counts; games?: number; idea?: DayIdea & { kept?: boolean } }
type Daily = { days: Record<string, DayLog>; seen: { day: string; keys: string[] } }

export const STEP_ORDER: StepKind[] = ['tsume', 'review', 'opening', 'lesson', 'tesuji']

const KEY = 'joseki-practice:daily:v1'
const HOUR = 3600_000
const DAY_STARTS_AT = 4 * HOUR
const EMPTY: DayLog = { done: {} }
export const REVIEW_LIMIT = 10

const pad = (value: number) => String(value).padStart(2, '0')
const keyOf = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const practiceDate = (now = Date.now()) => new Date(now - DAY_STARTS_AT)

export function dayBefore(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - days, 12)
}

function load(): Daily {
  const empty: Daily = { days: {}, seen: { day: '', keys: [] } }
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return empty
  }
}

let daily = load()
const listeners = new Set<() => void>()

function save(next: Daily) {
  daily = next
  try {
    localStorage.setItem(KEY, JSON.stringify(daily))
  } catch (error) {
    console.warn('daily log not persisted', error)
  }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const snapshot = () => daily
export const useDaily = () => useSyncExternalStore(subscribe, snapshot, snapshot)

export const dayLog = (date = practiceDate()) => daily.days[keyOf(date)] ?? EMPTY

const update = (log: DayLog) => save({ ...daily, days: { ...daily.days, [keyOf(practiceDate())]: log } })

function firstToday(key: string) {
  const day = keyOf(practiceDate())
  const keys = daily.seen.day === day ? daily.seen.keys : []
  if (keys.includes(key)) return false
  daily = { ...daily, seen: { day, keys: [...keys, key] } }
  return true
}

export function logPractice(kind: StepKind, id: string) {
  if (!firstToday(`${kind}#${id}`)) return
  const log = dayLog()
  update({ ...log, done: { ...log.done, [kind]: (log.done[kind] ?? 0) + 1 } })
}

export function logGame(id: string) {
  if (!firstToday(`game#${id}`)) return
  const log = dayLog()
  update({ ...log, games: (log.games ?? 0) + 1 })
}

export function noteIdea(idea: DayIdea, kept: boolean) {
  const log = dayLog()
  if (!kept && log.idea?.kept) return
  update({ ...log, idea: kept ? { ...idea, kept } : idea })
}

export const stepsOf = (goals: Counts = {}) => STEP_ORDER.filter((kind) => (goals[kind] ?? 0) > 0)

export const stepDone = (log: DayLog, kind: StepKind) => (log.done[kind] ?? 0) >= (log.goals?.[kind] ?? 1)

export type DayState = 'none' | 'some' | 'full'

export function dayState(log: DayLog): DayState {
  const steps = stepsOf(log.goals)
  const finished = steps.filter((kind) => stepDone(log, kind))
  if (steps.length && finished.length === steps.length) return 'full'
  return finished.length || log.games ? 'some' : 'none'
}

export function planGoals({
  level,
  due,
  knowsMate,
  hasLesson,
  hasOpening,
}: {
  level: Level
  due: number
  knowsMate: boolean
  hasLesson: boolean
  hasOpening: boolean
}): Counts {
  const beginner = level === 'new' && !knowsMate
  return {
    tsume: beginner ? 0 : level === 'new' ? 3 : 5,
    review: Math.min(REVIEW_LIMIT, due),
    opening: hasOpening ? 1 : 0,
    lesson: hasLesson ? (beginner ? 2 : 1) : 0,
    tesuji: level === 'new' ? 0 : 3,
  }
}

export function setGoals(goals: Counts) {
  const log = dayLog()
  if (log.goals && Object.values(log.done).some(Boolean)) return
  if (STEP_ORDER.every((kind) => (log.goals?.[kind] ?? 0) === (goals[kind] ?? 0)) && log.goals) return
  update({ ...log, goals })
}

export function streak(now = Date.now()) {
  const today = practiceDate(now)
  let count = 0
  for (let back = dayState(dayLog(today)) === 'none' ? 1 : 0; dayState(dayLog(dayBefore(today, back))) !== 'none'; back++) count++
  return count
}

const MATES = [1, 3, 5, 7]
const RECENT = 10

export function suggestedMate(history: TsumeAttempt[], level: Level) {
  for (const mate of level === 'new' ? MATES : MATES.slice(1)) {
    const recent = history.filter((attempt) => attempt.mate === mate).slice(0, RECENT)
    if (recent.length < RECENT || recent.filter((attempt) => attempt.result === 'solved').length < 8) return mate
  }
  return MATES[MATES.length - 1]
}
