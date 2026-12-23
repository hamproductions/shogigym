import type { Text } from '@/data/strategies'
import type { Course } from '@/utils/model'
import { ChapterFinish } from '../finish/ChapterFinish'
import type { Lesson } from '../useLesson'

type Props = {
  course: Course
  lesson: Lesson
  check?: { question: Text; answer: Text }
  shuffle?: (() => void) | null
  end: boolean
}

export const GuideReview = ({ course, lesson, check, shuffle, end }: Props) => (
  <ChapterFinish course={course} lesson={lesson} check={check} shuffle={shuffle} end={end} />
)
