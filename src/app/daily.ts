import { useSyncExternalStore } from 'react'
import type { Level } from '@/app/types'
import type { TsumeAttempt } from '@/app/practice'
import type { Text } from '@/data/strategies'
import { sharedStore } from '@/utils/sharedStore'
import type { Side } from '@/utils/shogi'

export type StepKind = 'tsume' | 'review' | 'opening' | 'lesson' | 'tesuji'
export type Counts = Partial<Record<StepKind, number>>
export type DayIdea = { course: string; title: Text; text?: Text; sfen: string; side: Side; squares: string[] }
export type DayLog = { done: Counts; goals?: Counts; flexible?: boolean; games?: number; idea?: DayIdea & { kept?: boolean } }
type Daily = { days: Record<string, DayLog>; seen: { day: string; keys: string[] } }

export const STEP_ORDER: StepKind[] = ['review', 'opening', 'lesson', 'tesuji', 'tsume']

const KEY = 'joseki-practice:daily:v1'
const HOUR = 3600_000
const DAY_STARTS_AT = 4 * HOUR
const EMPTY: DayLog = { done: {} }
export const REVIEW_LIMIT = 10
const FIRST_REVIEWS = 3
const SHORT_ROUND = 3
export const LONG_BREAK = 7
const REVIEW_AFTER_BREAK = 5

const pad = (value: number) => String(value).padStart(2, '0')
const keyOf = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const practiceDate = (now = Date.now()) => new Date(now - DAY_STARTS_AT)

export const practiceDay = (now = Date.now()) => keyOf(practiceDate(now))

function boundary(now: number, days: number) {
  const day = practiceDate(now)
  return new Date(day.getFullYear(), day.getMonth(), day.getDate() + days).getTime() + DAY_STARTS_AT
}

export const startOfPracticeDay = (now = Date.now()) => boundary(now, 0)
export const endOfPracticeDay = (now = Date.now()) => boundary(now, 1)

export function dayBefore(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - days, 12)
}

const store = sharedStore<Daily>(KEY, ({ days, seen }) => ({
  days: Object.fromEntries(Object.entries({ ...(days as Daily['days']) }).filter(([, log]) => !!log?.done)),
  seen: Array.isArray((seen as Daily['seen'])?.keys) ? (seen as Daily['seen']) : { day: '', keys: [] },
}))

export const useDaily = () => useSyncExternalStore(store.subscribe, store.get, store.get)

export const dayLog = (date = practiceDate()) => store.get().days[keyOf(date)] ?? EMPTY

function update(edit: (log: DayLog) => DayLog) {
  const day = practiceDay()
  store.change((daily) => {
    const log = daily.days[day] ?? EMPTY
    const next = edit(log)
    return next === log ? daily : { ...daily, days: { ...daily.days, [day]: next } }
  })
}

function firstToday(key: string) {
  const day = practiceDay()
  let first = false
  store.change((daily) => {
    const keys = daily.seen.day === day ? daily.seen.keys : []
    first = !keys.includes(key)
    return first ? { ...daily, seen: { day, keys: [...keys, key] } } : daily
  })
  return first
}

export function logPractice(kind: StepKind, id: string) {
  if (firstToday(`${kind}#${id}`)) update((log) => ({ ...log, done: { ...log.done, [kind]: (log.done[kind] ?? 0) + 1 } }))
}

export function logGame(id: string) {
  if (firstToday(`game#${id}`)) update((log) => ({ ...log, games: (log.games ?? 0) + 1 }))
}

export const noteIdea = (idea: DayIdea, kept: boolean) => update((log) => (!kept && log.idea?.kept ? log : { ...log, idea: kept ? { ...idea, kept } : idea }))

export const stepsOf = (goals: Counts = {}) => STEP_ORDER.filter((kind) => (goals[kind] ?? 0) > 0)

export function activityFor(log: DayLog, kind: StepKind) {
  if (kind !== 'lesson' || !log.flexible || log.done.lesson) return kind
  if (log.games) return 'play'
  if ((log.done.tsume ?? 0) >= SHORT_ROUND) return 'tsume'
  if ((log.done.tesuji ?? 0) >= SHORT_ROUND) return 'tesuji'
  return kind
}

export const stepDone = (log: DayLog, kind: StepKind) => activityFor(log, kind) !== kind || (log.done[kind] ?? 0) >= (log.goals?.[kind] ?? 1)

export type DayState = 'none' | 'some' | 'full'

export const practisedOn = (log: DayLog) => !!log.games || Object.values(log.done).some(Boolean)

export function dayState(log: DayLog): DayState {
  const steps = stepsOf(log.goals)
  const finished = steps.filter((kind) => stepDone(log, kind))
  if (steps.length && finished.length === steps.length) return 'full'
  return practisedOn(log) ? 'some' : 'none'
}

export function reviewGoal(level: Level, knowsMate: boolean, due: number, away = 0) {
  const limit = level === 'new' && !knowsMate ? FIRST_REVIEWS : away >= LONG_BREAK ? REVIEW_AFTER_BREAK : REVIEW_LIMIT
  return Math.min(limit, due)
}

export function planGoals({
  level,
  mate,
  due,
  knowsMate,
  chapters,
  hasOpening,
  away = 0,
}: {
  level: Level
  mate?: number
  due: number
  knowsMate: boolean
  chapters: number
  hasOpening: boolean
  away?: number
}): Counts {
  const review = reviewGoal(level, knowsMate, due, away)
  if (away >= LONG_BREAK && due + chapters > 0) return { review, lesson: Math.min(1, chapters) }
  const beginner = level === 'new' && !knowsMate
  return {
    tsume: beginner ? 0 : level === 'new' || mate === 1 ? SHORT_ROUND : 5,
    review,
    opening: hasOpening ? 1 : 0,
    lesson: chapters,
    tesuji: beginner ? 0 : SHORT_ROUND,
  }
}

export const setGoals = (goals: Counts, flexible = false) =>
  update((log) => {
    if (log.goals && practisedOn(log)) return log
    if (log.goals && !!log.flexible === flexible && STEP_ORDER.every((kind) => (log.goals?.[kind] ?? 0) === (goals[kind] ?? 0))) return log
    return { ...log, goals, flexible }
  })

export function daysAway(now = Date.now()) {
  const today = practiceDay(now)
  const { days } = store.get()
  const last = Object.keys(days)
    .filter((day) => day < today && practisedOn(days[day]))
    .sort()
    .at(-1)
  return last ? Math.round((Date.parse(today) - Date.parse(last)) / (24 * HOUR)) : 0
}

export function streak(now = Date.now()) {
  const today = practiceDate(now)
  let count = 0
  for (let back = dayState(dayLog(today)) === 'none' ? 1 : 0; dayState(dayLog(dayBefore(today, back))) !== 'none'; back++) count++
  return count
}

const MATES = [1, 3, 5, 7]
const RECENT = 10
const RIGHT_TO_CLIMB = 8
const FIRST_TRIES = 3
const LAST_TRIES = 5
const EASY_BEFORE_THREE = 24

export function suggestedMate(history: TsumeAttempt[], level: Level) {
  const tries: boolean[][] = MATES.map(() => [])
  const easy = new Set<string>()
  let at = 0
  let fell = false
  for (const { id, mate, result } of [...history].reverse()) {
    const length = MATES.indexOf(mate)
    if (length < at) continue
    if (!length && result === 'solved') easy.add(id)
    tries[length] = [...tries[length], result === 'solved'].slice(-RECENT)
    const last = tries[length].slice(-LAST_TRIES)
    const lastRight = last.filter(Boolean).length
    if (length > at && lastRight >= FIRST_TRIES) at = length
    if (length !== at) continue
    const right = tries[at].filter(Boolean).length
    const quick = level === 'rules' && !fell && tries[at].length === FIRST_TRIES && right === FIRST_TRIES
    const steady = right >= RIGHT_TO_CLIMB && (at > 0 || level === 'rules' || easy.size >= EASY_BEFORE_THREE)
    if (quick || steady) at = Math.min(at + 1, MATES.length - 1)
    else if (at > 0 && last.length === LAST_TRIES && lastRight <= 1) {
      tries[at] = []
      at--
      tries[at] = []
      fell = true
    }
  }
  return MATES[at]
}
