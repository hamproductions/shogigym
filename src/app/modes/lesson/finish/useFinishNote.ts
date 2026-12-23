import { useEffect } from 'react'
import { dayLog, noteIdea, useDaily } from '@/app/daily'
import { useSession } from '@/app/hooks/session'
import type { Text } from '@/data/strategies'
import { courseTitle, type Course } from '@/utils/model'
import type { Lesson } from '../useLesson'
import { ringOnce } from './finishSound'

export function useFinishNote(course: Course, lesson: Lesson, first: Text | undefined, squares: string[]) {
  const { liveSfen, userSide } = useSession()
  useDaily()
  const note = (text: Text | undefined, chosen: boolean) =>
    noteIdea(
      { course: course.id, title: { ja: courseTitle(course, 'ja'), en: courseTitle(course, 'en') }, text, sfen: liveSfen, side: userSide, squares },
      chosen,
    )
  useEffect(() => {
    note(first, false)
    ringOnce(`${course.id}:${lesson.lessonMode}:${lesson.attempts().answered.length}`)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id, lesson.lessonMode])
  const { idea } = dayLog()
  return { kept: idea?.kept && idea.course === course.id ? idea.text?.ja : undefined, keep: (text: Text) => note(text, true) }
}
