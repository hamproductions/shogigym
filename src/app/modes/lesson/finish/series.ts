import { SETUPS, type Course } from '@/utils/model'
import { coursesOf, setupOf, strip } from '@/utils/book'
import { courseProgress } from '@/app/practice'
import type { LessonMode } from '@/app/types'
import { savedLevel } from '@/app/hooks/useLevel'
import { chaptersOf, nextTopicAfter } from '@/app/path'
import { finishedChapters, nextUnitAfter } from '@/data/curriculum'
import { openLearn, openLibrary } from '../learnView'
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

/** Without the lines for a side the learner has not started yet: the turned board is a lesson of its own. */
export function onKnownSide(courses: Course[], side = courses[0]?.userSide) {
  const finished = finishedChapters()
  const known = new Set([side, ...courses.filter((c) => finished.has(c.id) || courseProgress(c).learned > 0).map((c) => c.userSide)])
  return courses.filter((c) => known.has(c.userSide))
}

export type LessonSeries = ReturnType<typeof seriesOf>

function studyChapter(course: Course, lesson: Lesson) {
  return () => {
    store(RANDOM_KEY, null)
    writeTally(null)
    void lesson.open(course, 'study')
  }
}

export function lessonFromHere(course: Course, sfen: string, lesson: Lesson) {
  const next = nextUnitAfter(course.setupId.slice('lesson-'.length))
  if (!next) return undefined
  const start = strip(sfen)
  const target = chaptersOf([next]).find((chapter) => chapter.userSide === course.userSide && strip(chapter.root.sfen) === start)
  return target && studyChapter(target, lesson)
}

export function seriesOf(course: Course, lesson: Lesson) {
  const setup = setupOf(course)
  if (!setup) return null
  const siblings = coursesOf(setup.courseIds)
  const at = siblings.findIndex((c) => c.baseId === course.baseId)
  const random = stored(RANDOM_KEY) === setup.id
  const quizzable = siblings.filter((c) => courseProgress(c).total > 0)
  const following = setup.path && at === siblings.length - 1 ? nextTopicAfter(course, savedLevel()) : undefined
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
    const others = onKnownSide(quizzable, course.userSide).filter((c) => c.baseId !== course.baseId)
    return others[Math.floor(Math.random() * others.length)] ?? course
  }
  const leaveTo = (id: string | null) => {
    store(RANDOM_KEY, null)
    writeTally(null)
    openLearn('lessons')
    lesson.leave()
    lesson.setPickerSetup(id)
  }
  const goOn = () => {
    if (following?.kind === 'choose') openLibrary('choose')
    leaveTo(following?.kind === 'unit' ? following.setup.id : null)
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
    nextTopic: following && goOn,
    topicLabel: following?.kind === 'choose' ? 'path.choose.title' : 'lesson.nextArticle',
  }
}

export function chapterAfter(course: Course, lesson: Lesson) {
  const series = seriesOf(course, lesson)
  if (!series) return null
  const next = coursesOf(setupOf(course)!.courseIds)[series.at + 1]
  if (next) return { label: 'lesson.nextSequence', run: studyChapter(next, lesson) }
  return series.nextTopic ? { label: series.topicLabel, run: series.nextTopic } : { label: 'lesson.backToArticle', run: series.back }
}

export function nextCourseAfter(course: Course) {
  const setup = setupOf(course)
  if (!setup) return null
  const siblings = coursesOf(setup?.courseIds ?? [])
  return siblings[siblings.findIndex((c) => c.id === course.id) + 1] ?? coursesOf(SETUPS.slice(SETUPS.indexOf(setup!) + 1).flatMap((s) => s.courseIds))[0]
}
