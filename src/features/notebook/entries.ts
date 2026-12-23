import { isLesson } from '@/app/practice'
import type { Text } from '@/data/strategies'
import { lessonText, mainBranch, setupOf } from '@/utils/book'
import { courseById, courseTitle, type Course } from '@/utils/model'
import { samePosition } from '@/utils/shogi'
import { shapePicture, type Picture } from './picture'

export type Learned = { id: string; course: Course; complete: boolean }
export type Note = { question?: Text; lines: Text[]; picture: Picture }

export function learnedEntries(finished: Set<string>): Learned[] {
  const taken = new Set<string>()
  return [...finished].reverse().flatMap((courseId) => {
    const course = courseById(courseId)
    if (!course) return []
    const lesson = isLesson(course)
    const id = lesson ? course.setupId : course.baseId
    if (taken.has(id)) return []
    taken.add(id)
    if (!lesson) return [{ id, course, complete: true }]
    const chapters = setupOf(course)?.courseIds ?? [courseId]
    const complete = chapters.every((chapter) => finished.has(chapter))
    return [{ id, course: (complete && courseById(chapters.at(-1)!)) || course, complete }]
  })
}

export function titleOf({ course, complete }: Learned): Text {
  const setup = complete && isLesson(course) ? setupOf(course) : undefined
  return setup ? { ja: setup.ja, en: setup.name } : { ja: courseTitle(course, 'ja'), en: courseTitle(course, 'en') }
}

function mainLine(course: Course, goal?: string) {
  const moves: string[] = []
  let node = course.root
  for (let branch = mainBranch(node); branch?.child && !(goal && samePosition(node.sfen, goal)); branch = mainBranch(node)) {
    moves.push(branch.usi)
    node = branch.child
  }
  return { node, moves }
}

export function noteOf({ course, complete }: Learned): Note {
  const { node, moves } = mainLine(course, (course as Course & { goalSfen?: string }).goalSfen)
  const picture = shapePicture(course.root.sfen, node.sfen, moves, course.userSide)
  const check = complete && isLesson(course) ? setupOf(course)?.check : undefined
  if (check) return { question: check.question, lines: [check.answer], picture }
  if (course.ideas?.length) return { lines: course.ideas, picture }
  const ja = lessonText(node.comment, node.commentEn, 'ja', course)
  return { lines: ja ? [{ ja, en: lessonText(node.comment, node.commentEn, 'en', course) ?? ja }] : [], picture }
}
