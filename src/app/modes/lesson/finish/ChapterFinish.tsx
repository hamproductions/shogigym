import { useTranslation } from 'react-i18next'
import { Box } from 'styled-system/jsx'
import type { Text } from '@/data/strategies'
import type { Course } from '@/utils/model'
import type { Lesson } from '../useLesson'
import { isBeginnerUnit } from './beginner'
import { FinishCard, type FinishAction } from './FinishCard'
import { chapterAfter } from './series'

type ChapterFinishProps = { course: Course; lesson: Lesson; check?: { question: Text; answer: Text }; shuffle?: (() => void) | null; end: boolean }

export function ChapterFinish({ course, lesson, check, shuffle, end }: ChapterFinishProps) {
  const { t } = useTranslation()
  const next = isBeginnerUnit(course) && chapterAfter(course, lesson)
  const actions: FinishAction[] = []
  if (next) actions.push({ label: t(next.label), run: next.run })
  if (lesson.progress?.total) actions.push({ label: t('finish.quizChapter'), run: () => void lesson.open(course, 'quiz') })
  if (end && shuffle) actions.push({ label: t('finish.quizAll'), run: shuffle })
  return (
    <Box pb="24" css={{ '& button': { scrollMarginBottom: '{spacing.24}' } }}>
      <FinishCard course={course} lesson={lesson} actions={actions} unitEnd={end} check={end ? check : undefined} />
    </Box>
  )
}
