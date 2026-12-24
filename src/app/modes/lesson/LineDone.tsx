import i18n from '@/utils/i18n'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Note } from '@/app/panels/panels.styles'
import type { Score } from '@/app/types'
import { useSession } from '@/app/hooks/session'
import { lessonText, setupOf } from '@/utils/book'
import type { Course } from '@/utils/model'
import { FinishCard, type FinishAction } from './finish/FinishCard'
import { achievementOf } from './finish/achievement'
import type { LessonSeries } from './finish/series'
import { surprisesOf } from './offbook/round'
import { startRound } from './offbook/startRound'
import { SquareText } from './SquareText'
import type { Lesson } from './useLesson'

function quizSummary({ right, wrong, shown = 0, retried = 0 }: Score) {
  if (right === 0 && retried === 0 && (shown > 0 || wrong > 0)) return i18n.t('lesson.youNeededHelpForEvery')
  if (wrong === 0 && shown === 0 && retried === 0) return null
  const parts = [
    i18n.t('lesson.firstTry', { count: right }),
    retried ? i18n.t('lesson.afterWrongTry', { count: retried }) : '',
    shown ? i18n.t('lesson.answersShown', { count: shown }) : '',
    wrong ? i18n.t('lesson.wrongTries', { count: wrong }) : '',
  ].filter(Boolean)
  return i18n.t('lesson.quizAgainUntilClean', { parts: parts.join(i18n.t('lesson.listSeparator')) })
}

const SOLVED = 2

type Props = { lesson: Lesson; course: Course; series: LessonSeries; nextCourse: Course | null | undefined; className?: string }

export function LineDone({ lesson, course, series, nextCourse, className }: Props) {
  const { t } = useTranslation()
  const { lessonMode, score, jumped } = lesson
  const { game } = useSession()
  const quiz = lessonMode === 'quiz'
  const surprises = useMemo(() => surprisesOf(course).length, [course])
  const surprise = quiz && !series?.random && surprises > 0 && achievementOf(course, lesson, game.moves).stars >= SOLVED
  const endComment = lessonText(lesson.node?.comment, lesson.node?.commentEn, i18n.language, course)
  const summary = quiz ? quizSummary(score) : jumped === 'map' ? t('lesson.endOfThisBranchYou') : null
  const choices: (FinishAction | false | null | undefined)[] = [
    surprise && { label: t('offBook.round.start'), hint: t('offBook.round.hint'), run: () => void startRound(lesson, course) },
    !quiz && { label: t('lesson.quizThisLine'), run: () => void lesson.open(course, 'quiz') },
    series?.next && {
      label: series.random ? t('lesson.nextQuestion') : t('lesson.nextSequence'),
      run: () => series.next!(series.random ? 'quiz' : lessonMode),
    },
    nextCourse && { label: t('lesson.nextLesson'), run: () => void lesson.open(nextCourse, lessonMode) },
    series && !series.next && !series.random && series.nextTopic && { label: t(series.topicLabel), run: series.nextTopic },
    { label: t('lesson.startAgain'), run: () => void lesson.open(course, lessonMode) },
    { label: series ? t('lesson.backToArticle') : t('lesson.otherLessons'), run: series ? series.back : lesson.leave },
  ]
  return (
    <FinishCard
      course={course}
      lesson={lesson}
      actions={choices.filter((choice): choice is FinishAction => !!choice)}
      unitEnd={!!series && series.at === series.total - 1 && !series.random}
      playFirst={!series?.random}
      check={series && !series.next ? setupOf(course)?.check : undefined}
      className={className}
    >
      {summary && <p>{summary}</p>}
      {endComment && (
        <styled.details mt="3">
          <styled.summary py="2.5" cursor="pointer" fontSize="sm" fontWeight="bold">
            {t('finish.about')}
          </styled.summary>
          <Note tone="end">
            <SquareText text={endComment} />
          </Note>
        </styled.details>
      )}
    </FinishCard>
  )
}
