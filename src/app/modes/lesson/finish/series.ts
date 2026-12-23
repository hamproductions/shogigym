import { SETUPS, type Course } from '@/utils/model'
import { coursesOf, setupOf } from '@/utils/book'
import { courseProgress } from '@/app/practice'
import type { LessonMode } from '@/app/types'
import { nextUnitAfter } from '@/data/curriculum'
import { RANDOM_KEY, store, stored } from '../reading'
import type { Lesson } from '../useLesson'

const TALLY_KEY = 'joseki-practice:random-quiz:v1'
type Tally = { questions: number; right: number; wrong: number }

function readTally(): Tally {
  try {
    return { questions: 0, right: 0, wrong: 0, ...JSON.parse(sessionStorage.getItem(TALLY_KEY) ?? '{}') }
  } catch {
    return { questions: 0, right: 0, wrong: 0 }
  }
}

function writeTally(tally: Tally | null) {
  try {
    if (tally) sessionStorage.setItem(TALLY_KEY, JSON.stringify(tally))
    else sessionStorage.removeItem(TALLY_KEY)
  } catch {
    void 0
  }
}

export type LessonSeries = ReturnType<typeof seriesOf>

export function seriesOf(course: Course, lesson: Lesson) {
  const setup = setupOf(course)
  if (!setup) return null
  const siblings = coursesOf(setup.courseIds)
  const at = siblings.findIndex((c) => c.baseId === course.baseId)
  const random = stored(RANDOM_KEY) === setup.id
  const quizzable = siblings.filter((c) => courseProgress(c).total > 0)
  const unit = setup.id.startsWith('lesson-') ? setup.id.slice('lesson-'.length) : null
  const nextUnit = unit ? nextUnitAfter(unit) : undefined
  const nextSetup = nextUnit ? SETUPS.find((s) => s.id === `lesson-${nextUnit}`) : undefined
  const go = (next: Course | undefined, mode: LessonMode, shuffled = random) => {
    if (!next) return
    if (shuffled && random) {
      const tally = readTally()
      writeTally({ questions: tally.questions + 1, right: tally.right + lesson.score.right, wrong: tally.wrong + lesson.score.wrong })
    } else writeTally(null)
    store(RANDOM_KEY, shuffled ? setup.id : null)
    lesson.open(next, mode)
  }
  const pick = () => {
    const others = quizzable.filter((c) => c.baseId !== course.baseId)
    return others[Math.floor(Math.random() * others.length)] ?? quizzable[0]
  }
  const leaveTo = (id: string) => {
    store(RANDOM_KEY, null)
    writeTally(null)
    lesson.leave()
    lesson.setPickerSetup(id)
  }
  return {
    at,
    total: siblings.length,
    random,
    tally: random ? readTally() : null,
    prev: !random && at > 0 ? (mode: LessonMode) => go(siblings[at - 1], mode) : null,
    next: random ? (mode: LessonMode) => go(pick(), mode) : at < siblings.length - 1 ? (mode: LessonMode) => go(siblings[at + 1], mode) : null,
    shuffle: quizzable.length > 1 ? () => go(pick(), 'quiz', true) : null,
    back: () => leaveTo(setup.id),
    nextTopic: nextSetup && (() => leaveTo(nextSetup.id)),
  }
}

export function chapterAfter(course: Course, lesson: Lesson) {
  const series = seriesOf(course, lesson)
  if (!series) return null
  const next = coursesOf(setupOf(course)!.courseIds)[series.at + 1]
  if (next) return { label: 'lesson.nextSequence', run: () => (store(RANDOM_KEY, null), void lesson.open(next, 'study')) }
  return series.nextTopic ? { label: 'lesson.nextArticle', run: series.nextTopic } : { label: 'lesson.backToArticle', run: series.back }
}

export function nextCourseAfter(course: Course) {
  const setup = setupOf(course)
  if (!setup) return null
  const siblings = coursesOf(setup?.courseIds ?? [])
  return siblings[siblings.findIndex((c) => c.id === course.id) + 1] ?? coursesOf(SETUPS.slice(SETUPS.indexOf(setup!) + 1).flatMap((s) => s.courseIds))[0]
}
