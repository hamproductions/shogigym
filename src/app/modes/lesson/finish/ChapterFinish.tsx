import { useTranslation } from 'react-i18next'
import { Box } from 'styled-system/jsx'
import { BuildAfterLesson } from '@/features/castles/BuildCastle'
import { teachesMate } from '@/features/is-it-mate/MateRoundOffer'
import { ReadAfterLesson } from '@/features/read-pieces/ReadOffer'
import { StageRival } from '@/features/path/StageRival'
import { startMateRound } from '@/utils/events'
import { isBeginnerUnit } from './beginner'
import { FinishCard, type FinishAction, type FinishCardProps } from './FinishCard'
import { chapterAfter } from './series'

type ChapterFinishProps = Pick<FinishCardProps, 'course' | 'lesson' | 'check' | 'covered' | 'children' | 'playSlot'> & {
  shuffle?: (() => void) | null
  end: boolean
}

export function ChapterFinish({ course, lesson, check, shuffle, end, covered, playSlot, children }: ChapterFinishProps) {
  const { t } = useTranslation()
  const next = isBeginnerUnit(course) && chapterAfter(course, lesson)
  const actions: FinishAction[] = []
  if (next) actions.push({ label: t(next.label), run: next.run })
  if (end && teachesMate(course.setupId)) actions.push({ label: t('isItMate.offer'), run: startMateRound })
  if (lesson.progress?.total) actions.push({ label: t('finish.quizChapter'), run: () => void lesson.open(course, 'quiz') })
  if (end && shuffle) actions.push({ label: t('finish.quizAll'), run: shuffle })
  return (
    <Box pb="24" css={{ '& button': { scrollMarginBottom: '{spacing.24}' } }}>
      {end && <StageRival course={course} />}
      <FinishCard course={course} lesson={lesson} actions={actions} unitEnd={end} check={end ? check : undefined} covered={covered} playSlot={playSlot}>
        {children}
      </FinishCard>
      {end && <BuildAfterLesson setupId={course.setupId} leave={lesson.leave} />}
      {end && <ReadAfterLesson setupId={course.setupId} leave={lesson.leave} />}
    </Box>
  )
}
