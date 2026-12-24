import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { styled, Wrap } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { problemOf } from '@/utils/coach/problem'
import { ruleLesson, type GameLesson } from '@/utils/coach/rule'
import { moveText } from '@/utils/shogi'
import type { GameReviewFlow } from '../useReview'
import { LessonButton } from './LessonButton'
import { Card, Headline, Small, Told } from './review.styles'

type TakeawayProps = { flow: GameReviewFlow; lesson: GameLesson; onLesson: (id: string) => void; onPractice: () => void }

/** The end of a review: the board stands on the biggest mistake, and one line is kept. */
export function Takeaway({ flow, lesson, onLesson, onPractice }: TakeawayProps) {
  const { t, i18n } = useTranslation()
  const { sfen, usi, review, rule } = lesson
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const problem = useMemo(() => problemOf(sfen, usi, review, true), [lesson, i18n.language])
  return (
    <Card>
      <Small fontWeight="bold">{t('myGames.lesson.title')}</Small>
      <Headline mt="1">{t(`myGames.rule.${rule}`)}</Headline>
      <Told tone="bad">
        <strong>
          <Marks>{moveText(sfen, usi)}</Marks>
        </strong>{' '}
        <Marks>{problem}</Marks>
      </Told>
      <Button variant="primary" minH="11" mt="3" onClick={flow.playOn}>
        {t('myGames.lesson.playOn')}
      </Button>
      <Small mt="2" role="status">
        {t(flow.nudged ? 'myGames.lesson.notThis' : 'myGames.lesson.tryIt')}
      </Small>
      {flow.mine && <Small mt="2">{t('myGames.lesson.kept')}</Small>}
      <styled.details mt="2">
        <styled.summary cursor="pointer" py="2.5" fontWeight="bold">
          {t('myGames.lesson.more')}
        </styled.summary>
        <Wrap gap="2" mt="1">
          <Button minH="11" onClick={onPractice}>
            {t('ideas.review.practise')}
          </Button>
          <Button minH="11" onClick={flow.begin}>
            {t('ideas.review.again')}
          </Button>
          <LessonButton id={ruleLesson(rule)} onLesson={onLesson} />
        </Wrap>
      </styled.details>
    </Card>
  )
}
