import type { Course } from '@/utils/model'
import type { Lesson } from '../useLesson'
import { pickSurprise, setRound } from './round'

export async function startRound(lesson: Lesson, course: Course, last?: string[]) {
  const next = pickSurprise(course, last)
  await lesson.open(course, 'quiz')
  if (next) setRound({ courseId: course.id, path: next.path })
}
