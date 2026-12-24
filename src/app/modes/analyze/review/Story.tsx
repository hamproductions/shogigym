import { useTranslation } from 'react-i18next'
import { Flex } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import type { RatingProgress } from '@/app/hooks/useAutoRate'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import type { Course } from '@/utils/model'
import { moveText, otherSide } from '@/utils/shogi'
import type { AnalyzeGames } from '../useAnalyzeGames'
import type { GameReviewFlow } from '../useReview'
import { Card, Headline, Small } from './review.styles'
import { useBook, usePlans, useStory } from './useStory'

type StoryProps = { flow: GameReviewFlow; games: AnalyzeGames; progress: RatingProgress | null; onCourse: (course: Course) => void }
type Told = NonNullable<ReturnType<typeof useStory>>

const PLAIN = ['stopped', 'time', 'held', 'drawn']
const NO_SIDE = ['level', 'drawn']

function headlineKey({ key, theirs }: Told, mine: boolean) {
  const turned = theirs && key === 'wonBack'
  if (!mine && !NO_SIDE.includes(key)) return turned ? 'myGames.look.turned' : `myGames.look.story.${key}`
  if (PLAIN.includes(key)) return `myGames.story.${key}`
  return turned ? 'myGames.turned.theirs' : `ideas.review.story.${key}`
}

function Begin({ flow, story }: { flow: GameReviewFlow; story: Told }) {
  const { t } = useTranslation()
  const count = story.moments.length
  if (count)
    return (
      <>
        <Button variant="primary" size="lg" minH="11" onClick={flow.begin}>
          {t('ideas.review.begin')}
        </Button>
        <span>{t(count === 1 ? 'ideas.review.moment_one' : 'ideas.review.moments', { count })}</span>
      </>
    )
  return (
    <>
      <span>{t(flow.mine ? 'ideas.review.clean' : 'myGames.look.clean')}</span>
      {story.good ? (
        <Button variant="primary" minH="11" onClick={flow.begin}>
          {t(flow.mine ? 'myGames.good.show' : 'myGames.look.show')}
        </Button>
      ) : (
        <Button minH="11" onClick={() => flow.line.show(1)}>
          {t('ideas.review.begin')}
        </Button>
      )}
    </>
  )
}

export function Story({ flow, games, progress, onCourse }: StoryProps) {
  const { t } = useTranslation()
  const { userSide } = useSession()
  const story = useStory(flow.line, games)
  const plans = usePlans(flow.line)
  const left = useBook(flow.line)
  const sides = { side: t(`common.${userSide}`), other: t(`common.${otherSide(userSide)}`) }
  return (
    <Card aria-live="polite" _compact={{ p: '3' }}>
      <Headline _compact={{ fontSize: 'lg' }}>
        <Marks>
          {story
            ? t(headlineKey(story, flow.mine), { ply: story.ply, ...sides })
            : t(progress?.quick ? 'ideas.review.reading' : 'ideas.review.deep', { ...progress })}
        </Marks>
      </Headline>
      {story && (
        <Flex align="center" gap="3" mt={{ base: '3', _compact: '2' }} flexWrap="wrap">
          <Begin flow={flow} story={story} />
        </Flex>
      )}
      {plans && <Small mt="3">{t('ideas.review.plans', plans)}</Small>}
      {left && (
        <Small mt="2">
          <Marks>{t(flow.mine ? 'ideas.review.leftBook' : 'myGames.look.leftBook', { ply: left.ply, move: moveText(left.sfen, left.usi) })}</Marks>
        </Small>
      )}
      <Flex wrap="wrap" gap="1" mt="1" _empty={{ display: 'none' }}>
        {left && (
          <Button minH="11" variant="ghost" onClick={() => onCourse(left.course)}>
            {t('ideas.review.openLesson')}
          </Button>
        )}
        {!!story?.ply && (
          <Button minH="11" variant="ghost" onClick={() => flow.line.show(story.ply)}>
            {t('myGames.turned.see', { ply: story.ply })}
          </Button>
        )}
      </Flex>
    </Card>
  )
}
