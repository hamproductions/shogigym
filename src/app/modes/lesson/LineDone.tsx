import i18n from '@/utils/i18n'
import { useTranslation } from 'react-i18next'
import { styled, Wrap } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { Note } from '@/app/panels/panels.styles'
import type { Score } from '@/app/types'
import { lessonText } from '@/utils/book'
import type { Course } from '@/utils/model'
import type { LessonSeries } from './LessonPane'
import { LineIdeas } from './LineIdeas'
import { SquareText } from './SquareText'
import type { Lesson } from './useLesson'

function quizSummary({ right, wrong, shown = 0, retried = 0 }: Score) {
  if (right === 0 && retried === 0 && (shown > 0 || wrong > 0)) return i18n.t('lesson.youNeededHelpForEvery')
  if (wrong === 0 && shown === 0 && retried === 0)
    return right === 1 ? i18n.t('lesson.yourMoveWasRightNo') : i18n.t('lesson.allMovesRightNoMistakes', { right })
  const parts = [
    i18n.t('lesson.firstTry', { count: right }),
    retried ? i18n.t('lesson.afterWrongTry', { count: retried }) : '',
    shown ? i18n.t('lesson.answersShown', { count: shown }) : '',
    wrong ? i18n.t('lesson.wrongTries', { count: wrong }) : '',
  ].filter(Boolean)
  return i18n.t('lesson.quizAgainUntilClean', { parts: parts.join(i18n.t('lesson.listSeparator')) })
}

type Props = { lesson: Lesson; course: Course; series: LessonSeries; nextCourse: Course | null | undefined; endRate: number | null; className?: string }

export function LineDone({ lesson, course, series, nextCourse, endRate, className }: Props) {
  const { t } = useTranslation()
  const { lessonMode, score, jumped } = lesson
  const endComment = lessonText(lesson.node?.comment, lesson.node?.commentEn, i18n.language, course)
  return (
    <Card tone="good" className={className}>
      <strong>{t('lesson.lineComplete')}</strong>
      {!!course.ideas?.length && <LineIdeas ideas={course.ideas} />}
      {endComment && (
        <Note tone="end">
          <SquareText text={endComment} />
        </Note>
      )}
      <Wrap gap="2" align="center">
        {lessonMode === 'study' && (
          <Button variant="primary" onClick={() => lesson.open(course, 'quiz')}>
            {t('lesson.quizThisLine')}
          </Button>
        )}
        {series?.next && (
          <Button variant={lessonMode === 'quiz' ? 'primary' : 'secondary'} onClick={() => series.next!(series.random ? 'quiz' : lessonMode)}>
            {series.random ? t('lesson.nextQuestion') : t('lesson.nextSequence')}
          </Button>
        )}
        {nextCourse && (
          <Button variant={lessonMode === 'quiz' ? 'primary' : 'secondary'} onClick={() => lesson.open(nextCourse, lessonMode)}>
            {t('lesson.nextLesson')}
          </Button>
        )}
        <Button onClick={() => lesson.open(course, lessonMode)}>{t('lesson.startAgain')}</Button>
        {series && !series.next && !series.random && series.nextTopic && (
          <Button variant={lessonMode === 'quiz' ? 'primary' : 'secondary'} onClick={series.nextTopic}>
            {t('lesson.nextArticle')}
          </Button>
        )}
        <Button onClick={series ? series.back : lesson.leave}>{series ? t('lesson.backToArticle') : t('lesson.otherLessons')}</Button>
      </Wrap>
      {lesson.asks.length > 0 && lessonMode === 'study' && (
        <styled.p fontWeight="bold">
          {t('lesson.foundOnYourOwn', { found: lesson.asks.filter((result) => result === 'found').length, count: lesson.asks.length })}
        </styled.p>
      )}
      <p>{lessonMode === 'quiz' ? quizSummary(score) : jumped ? t('lesson.endOfThisBranchYou') : t('lesson.youHaveSeenTheWhole')}</p>
      {endRate !== null && (
        <styled.p
          fontWeight="bold"
          css={{ '&[data-outcome=ahead]': { color: 'success' }, '&[data-outcome=behind]': { color: 'danger' } }}
          data-outcome={endRate >= 0.55 ? 'ahead' : endRate <= 0.45 ? 'behind' : undefined}
        >
          {endRate >= 0.55
            ? t('lesson.aiSViewOfThe', { value: Math.round(endRate * 100) })
            : endRate <= 0.45
              ? t('lesson.aiSViewOfThe2', { value: Math.round(endRate * 100) })
              : t('lesson.aiSViewOfThe3', { value: Math.round(endRate * 100) })}
        </styled.p>
      )}
    </Card>
  )
}
