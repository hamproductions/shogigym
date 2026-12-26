import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { chapterStars, useKeptStars } from '@/features/path/chapterStars'
import type { Course } from '@/utils/model'
import type { Lesson } from '../useLesson'
import { achievementOf } from './achievement'
import { Stars } from './Stars'

export function FinishHeader({ course, lesson, moves }: { course: Course; lesson: Lesson; moves: string[] }) {
  const { t } = useTranslation()
  const { found, total, stars: won } = achievementOf(course, lesson, moves)
  const { jumped } = lesson
  useKeptStars(course.id, jumped ? 0 : won)
  const stars = jumped ? (chapterStars(course.id) ?? 0) : won
  const counted = lesson.lessonMode === 'quiz' ? 'finish.firstTry' : 'finish.found'
  const summary = total > 0 ? !jumped && t(counted, { found, count: total }) : lesson.progress?.total ? t('finish.noQuestions') : ''
  return (
    <Flex align="center" justify="space-between" gap="3" flexWrap="wrap">
      <Box minW="0" flex="1 1 9rem">
        <styled.strong display="block" fontFamily="mincho" fontWeight="heavy" fontSize="xl" lineHeight="snug">
          {t(stars === 3 ? 'finish.perfect' : 'finish.done')}
        </styled.strong>
        {summary && (
          <styled.span display="block" mt="1" fontSize="sm">
            {summary}
          </styled.span>
        )}
      </Box>
      {total > 0 && (!jumped || stars > 0) && <Stars count={stars} />}
    </Flex>
  )
}
