import { getSettings } from '@/appearance/settings'
import {
  STAGES,
  STRATEGY_PAGES,
  finishedChapters,
  nextUnitAfter,
  onLessonPath,
  pageForMain,
  pathUnits,
  unitsForMain,
  type Stage,
  type StrategyPage,
} from '@/data/curriculum'
import { openingChosen } from '@/features/path/openingChoice'
import { suggestedMate } from '@/app/daily'
import { isLesson, type TsumeAttempt } from '@/app/practice'
import { coursesOf } from '@/utils/book'
import { SETUPS, type Course, type Setup } from '@/utils/model'
import type { Level } from '@/app/types'

export const setupOfUnit = (unit: string) => SETUPS.find((setup) => setup.id === `lesson-${unit}`)

export const chaptersOf = (units: string[]) => units.flatMap((unit) => coursesOf(setupOfUnit(unit)?.courseIds ?? []))

const mainNow = () => getSettings().mainStrategy

export function trackOf(course: Course): 'opening' | 'lesson' {
  if (!isLesson(course)) return 'opening'
  const unit = course.setupId.slice('lesson-'.length)
  return !onLessonPath(unit) && pageForMain(mainNow())?.units.includes(unit) ? 'opening' : 'lesson'
}

export type NextChapter = { stage: Stage; setup: Setup; course: Course }
export type Next = Pick<NextChapter, 'setup' | 'course'>

const firstUnread = (setups: Setup[], finished: Set<string>, suits: (course: Course) => boolean = () => true): Next | undefined => {
  for (const setup of setups) {
    const course = coursesOf(setup.courseIds).find((entry) => !finished.has(entry.id) && suits(entry))
    if (course) return { setup, course }
  }
  return undefined
}

const setupsOfUnits = (units: string[]) => units.flatMap((unit) => setupOfUnit(unit) ?? [])

const isStarted = ({ units }: StrategyPage, finished: Set<string>) => chaptersOf(units.filter((unit) => !onLessonPath(unit))).some(({ id }) => finished.has(id))

type Leg = { stage: Stage; units: string[] }

const MOVED = ['handicap-8', 'endgame-mate3']
const RELEASED_ORDER = ['rules', 'basics', 'first-strategy', 'tesuji', 'think', 'castles', 'endgame']

const LEGS: Leg[] = STAGES.map((stage) => ({ stage, units: pathUnits(stage) }))
const RELEASED_LEGS: Leg[] = RELEASED_ORDER.flatMap((id) => LEGS.filter(({ stage }) => stage.id === id)).map(({ stage, units }) => ({
  stage,
  units: [...(stage.id === 'endgame' ? ['endgame-mate3'] : []), ...units.filter((unit) => !MOVED.includes(unit))],
}))

/** Learners who passed the basics of the released path keep its order, so nothing that moved calls them back. */
function legsFor(finished: Set<string>) {
  const begun = (unit: string) => chaptersOf([unit]).some(({ id }) => finished.has(id))
  const [, basics] = RELEASED_LEGS
  const [handicap, mates] = MOVED.map(begun)
  return isFinished(basics.units, finished) && (!handicap || (!mates && begun('castles-first'))) ? RELEASED_LEGS : LEGS
}

export const askedUnits = (stage: Stage, finished: Set<string>) => legsFor(finished).find((leg) => leg.stage === stage)?.units ?? []

export function nextChapter(level: Level, main = mainNow(), finished = finishedChapters()): NextChapter | undefined {
  for (const { stage, units } of legsFor(finished)) {
    if (stage.id === 'rules' && level === 'rules') continue
    const next = firstUnread(setupsOfUnits(units), finished)
    if (next) return { stage, ...next }
  }
  for (const stage of STAGES.filter(({ units }) => !units.length))
    for (const page of STRATEGY_PAGES.filter(({ id }) => stage.strategies?.includes(id))) {
      if (page.mains.includes(main) || !isStarted(page, finished)) continue
      const next = firstUnread(setupsOfUnits(page.units), finished)
      if (next) return { stage, ...next }
    }
  return undefined
}

export const isFinished = (units: string[], finished = finishedChapters()) => {
  const chapters = chaptersOf(units)
  return chapters.length > 0 && chapters.every(({ id }) => finished.has(id))
}

const readyForOpenings = (level: Level, finished: Set<string>) =>
  level === 'rules' || isFinished(['basics-opening'], finished) || !['rules', 'basics'].includes(nextChapter(level, mainNow(), finished)?.stage.id ?? '')

export const mustChooseOpening = (level: Level, finished = finishedChapters()) => !openingChosen(level, finished) && readyForOpenings(level, finished)

export function openingChapter(main: string, finished = finishedChapters()): Next | undefined {
  const lines = SETUPS.filter((setup) => setup.main === main && !setup.technique)
  const own = (course: Course) => !course.notesFromOpponentView
  const units = setupsOfUnits(unitsForMain(main))
  return firstUnread(pageForMain(main)?.wing === 'both' ? [...lines, ...units] : [...units, ...lines], finished, own)
}

export const nextOpening = (level: Level, main: string, finished = finishedChapters()) =>
  openingChosen(level, finished) && readyForOpenings(level, finished) ? openingChapter(main, finished) : undefined

function unitAfter(unit: string, level: Level, finished: Set<string>) {
  const following = nextUnitAfter(unit)
  if (following && !isFinished([following], finished)) return setupOfUnit(following)
  if (unit === 'castles-first' || !onLessonPath(unit)) return undefined
  const next = nextChapter(level, mainNow(), new Set([...finished, ...chaptersOf([unit]).map(({ id }) => id)]))
  return next?.stage.units.length ? next.setup : undefined
}

export type NextTopic = { kind: 'choose' } | { kind: 'unit'; setup: Setup }

export function nextTopicAfter(course: Course, level: Level): NextTopic | undefined {
  const finished = new Set([...finishedChapters(), course.id])
  if (mustChooseOpening(level, finished)) return { kind: 'choose' }
  const own = trackOf(course) === 'opening' ? nextOpening(level, mainNow(), finished) : undefined
  const following =
    isLesson(course) && (!own || own.setup.id === course.setupId) ? unitAfter(course.setupId.slice('lesson-'.length), level, finished) : undefined
  const setup = following ?? (own ?? nextOpening(level, mainNow(), finished) ?? nextChapter(level, mainNow(), finished))?.setup
  return setup && setup.id !== course.setupId ? { kind: 'unit', setup } : undefined
}

const CHAPTERS_A_DAY: Record<string, number> = { rules: 5, basics: 3 }

export function chaptersToday(level: Level) {
  const next = nextChapter(level)
  return next ? (CHAPTERS_A_DAY[next.stage.id] ?? (nextOpening(level, mainNow()) ? 1 : 2)) : 0
}

export const knowsMate = (level: Level) => level === 'rules' || isFinished(['rules-tsume'])

const knowsMateInThree = (history: TsumeAttempt[], level: Level) =>
  level === 'rules' || finishedChapters().has('lesson-endgame-mate3-1') || history.some(({ mate, result }) => mate > 1 && result === 'solved')

export const mateToday = (history: TsumeAttempt[], level: Level) => (knowsMateInThree(history, level) ? suggestedMate(history, level) : 1)
