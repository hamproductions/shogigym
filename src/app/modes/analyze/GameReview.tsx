import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import type { RatingProgress } from '@/app/hooks/useAutoRate'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { practiceItems } from '@/utils/coach/moments'
import type { Mistake } from '@/utils/mistakes'
import type { Course } from '@/utils/model'
import { GoodMoveCard } from './review/GoodMoveCard'
import { OwnRules } from './review/OwnRules'
import { Presents } from './review/Presents'
import { Question } from './review/Question'
import { Small } from './review/review.styles'
import { SidePicker } from './review/SidePicker'
import { Story } from './review/Story'
import { Takeaway } from './review/Takeaway'
import type { AnalyzeGames } from './useAnalyzeGames'
import type { GameReviewFlow } from './useReview'

type GameReviewProps = {
  flow: GameReviewFlow
  games: AnalyzeGames
  progress: RatingProgress | null
  onLesson: (topicId: string) => void
  onCourse: (course: Course) => void
  onPractice: (items: Mistake[]) => void
  children: ReactNode
}

function You({ games }: { games: AnalyzeGames }) {
  const { t } = useTranslation()
  const { userSide } = useSession()
  const label = t(games.mine ? 'ideas.review.youWere' : 'myGames.look.side')
  const name = games.players?.[userSide]
  return (
    <Flex align="center" justify="space-between" gap="2" mb="3">
      <Small>
        <Marks>{`${label}: ${t(`common.${userSide}`)}${name ? ` ${name}` : ''}`}</Marks>
      </Small>
      <Button minH="11" variant="ghost" onClick={games.switchSide}>
        {t('ideas.review.switch')}
      </Button>
    </Flex>
  )
}

export function GameReview({ flow, games, progress, onLesson, onCourse, onPractice, children }: GameReviewProps) {
  const { t } = useTranslation()
  const { userSide } = useSession()
  const { good, moment, lesson, moments } = flow
  if (games.ownRules) return <OwnRules flow={flow} games={games} />
  if (!games.sideKnown) return <SidePicker games={games} />
  if (good || moment)
    return (
      <>
        {good && <GoodMoveCard flow={flow} good={good} />}
        {moment && <Question key={moment.ply} flow={flow} moment={moment} onLesson={onLesson} />}
        <Button variant="ghost" minH="11" onClick={flow.stop}>
          {t('ideas.review.stop')}
        </Button>
      </>
    )
  return (
    <>
      {lesson ? (
        <Takeaway flow={flow} lesson={lesson} onLesson={onLesson} onPractice={() => onPractice(practiceItems(moments!))} />
      ) : (
        <Story flow={flow} games={games} progress={progress} onCourse={onCourse} />
      )}
      {lesson && <Presents flow={flow} side={userSide} except={lesson.ply} />}
      <You games={games} />
      <styled.details>
        <styled.summary cursor="pointer" py="2.5" fontWeight="bold">
          {t('ideas.review.numbers')}
        </styled.summary>
        <Box mt="3">{children}</Box>
      </styled.details>
    </>
  )
}
