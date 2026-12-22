import { STAGES, STRATEGY_PAGES, finishedChapters, pageForMain, stageUnits, type Stage } from '@/data/curriculum'
import { isLesson } from '@/app/practice'
import { coursesOf } from '@/utils/book'
import { SETUPS, type Course, type Setup } from '@/utils/model'
import type { Level } from '@/app/types'

const setupOfUnit = (unit: string) => SETUPS.find((setup) => setup.id === `lesson-${unit}`)

const STRATEGY_UNITS = new Set(STRATEGY_PAGES.flatMap((page) => page.units))

export const trackOf = (course: Course): 'opening' | 'lesson' =>
  isLesson(course) && !STRATEGY_UNITS.has(course.setupId.slice('lesson-'.length)) ? 'lesson' : 'opening'

export type NextChapter = { stage: Stage; setup: Setup; course: Course }

const firstUnread = (setups: Setup[], finished: Set<string>, suits: (course: Course) => boolean = () => true) => {
  for (const setup of setups) {
    const course = coursesOf(setup.courseIds).find((entry) => !finished.has(entry.id) && suits(entry))
    if (course) return { setup, course }
  }
  return undefined
}

const setupsOfUnits = (units: string[]) => units.flatMap((unit) => setupOfUnit(unit) ?? [])

export function nextChapter(level: Level): NextChapter | undefined {
  const finished = finishedChapters()
  for (const stage of STAGES) {
    if (stage.id === 'rules' && level === 'rules') continue
    const next = firstUnread(setupsOfUnits(stage.id === 'first-strategy' ? stage.units : stageUnits(stage)), finished)
    if (next) return { stage, ...next }
  }
  return undefined
}

const READY_FOR_OPENINGS = STAGES.findIndex((stage) => stage.id === 'first-strategy')

export function nextOpening(level: Level, main: string): { setup: Setup; course: Course } | undefined {
  const next = nextChapter(level)
  if (level === 'new' && next && STAGES.indexOf(next.stage) < READY_FOR_OPENINGS) return undefined
  const lines = SETUPS.filter((setup) => setup.main === main && !setup.technique)
  const own = (course: Course) => !course.notesFromOpponentView
  return firstUnread([...setupsOfUnits(pageForMain(main)?.units ?? []), ...lines], finishedChapters(), own)
}

export function knowsMate(level: Level) {
  if (level === 'rules') return true
  const finished = finishedChapters()
  return coursesOf(setupOfUnit('rules-checkmate')?.courseIds ?? []).some((course) => finished.has(course.id))
}
