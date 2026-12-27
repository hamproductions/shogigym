import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { useFlipped, useSession } from '@/app/hooks/session'
import type { Coach } from '@/app/hooks/useCoach'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { FlipMarks, Marks } from '@/app/ui/SideMark'
import type { BookMove } from '@/utils/book'
import { lessonFor, type Insight, type LessonPick } from '@/utils/coach/insight'
import type { CoachMessage } from '@/utils/coach/message'
import { topicSetup } from '@/utils/coach/topics'
import { useCourseVersion } from '@/utils/model'
import { isBad } from '@/utils/mistake'
import { moveText } from '@/utils/shogi'
import { CoachMessageCard, HintRow, Rating } from './CoachMessageCard'
import { MoveCard } from './MoveCard'
import { Muted } from './panels.styles'
import { usePresents } from './usePresents'

type CoachPaneProps = {
  insights: Insight[]
  coach: Coach
  over: boolean
  onLesson: (topicId: string) => void
  bookHere: BookMove[]
}

function LessonLink({ pick, onLesson }: { pick: LessonPick | null; onLesson: (topicId: string) => void }) {
  const { t, i18n } = useTranslation()
  useCourseVersion()
  const topic = pick && topicSetup(pick.id)
  if (!topic) return null
  return (
    <styled.button
      layerStyle="card"
      display="flex"
      alignItems="center"
      gap="3"
      w="100%"
      minH="11"
      mb="3"
      p="{spacing.2.5} {spacing.4}"
      textAlign="left"
      _hover={{ background: 'card.hover' }}
      onClick={() => onLesson(pick.id)}
    >
      <Icon name="study" size={20} />
      <Box flex="1" minW="0">
        <styled.span display="block" color={pick.fix ? 'danger' : 'fg.muted'} fontSize="xs" fontWeight="bold">
          {t(pick.fix ? 'ideas.coach.learnFix' : 'ideas.coach.learn')}
        </styled.span>
        <strong>{i18n.language === 'ja' ? topic.ja : topic.name}</strong>
      </Box>
      <span aria-hidden>›</span>
    </styled.button>
  )
}

function YourMove({ insight, onTakeBack }: { insight: Insight; onTakeBack?: () => void }) {
  const { t } = useTranslation()
  if (!insight.review) return null
  return (
    <Flex align="center" gap="2" minH="11" mb="3" px="4" fontSize="sm">
      <styled.span color="fg.muted">{t('ideas.coach.you')}</styled.span>
      <strong>
        <Marks>{insight.move}</Marks>
      </strong>
      <Rating review={insight.review} />
      {onTakeBack && isBad(insight.review.label) && (
        <Button minH="11" onClick={onTakeBack}>
          {t('ideas.coach.takeBack')}
        </Button>
      )}
    </Flex>
  )
}

function useFirstTime(message: CoachMessage | null) {
  const shown = useRef(new Map<string, number>())
  if (!message) return false
  const { ply } = message.insight
  if (ply <= 2) for (const [kind, at] of shown.current) if (at > 2) shown.current.delete(kind)
  const kind = message.idea ?? message.kind
  if (!shown.current.has(kind)) shown.current.set(kind, ply)
  return shown.current.get(kind) === ply
}

export function CoachPane({ insights, coach, over, onLesson, bookHere }: CoachPaneProps) {
  const { t } = useTranslation()
  const flipped = useFlipped()
  const { mode, sfen, userTurn, play } = useSession()
  const spar = mode === 'spar'
  const { message } = coach
  const first = useFirstTime(message)
  const presents = usePresents(spar && over)
  const yours = insights.find((insight) => insight.yours)
  const wrong = message?.kind === 'mistake' && yours
  const told = message?.kind === 'idea' && message.insight.yours
  const pick = !spar ? lessonFor(insights.slice(0, 1)) : wrong ? lessonFor([yours]) : message?.topic && first ? { id: message.topic, fix: false } : null
  return (
    <div className="app-coach">
      {presents && (
        <styled.p layerStyle="card" m="0 0 {spacing.3}" p="{spacing.3} {spacing.4}" fontWeight="bold">
          {presents}
        </styled.p>
      )}
      {!insights.length && !coach.question && <Muted>{t('ideas.coach.start')}</Muted>}
      {spar ? (
        <>
          <CoachMessageCard coach={coach} explain={first} />
          {wrong && (
            <Box mb="3" px="4" lineHeight="normal">
              <HintRow coach={coach} />
            </Box>
          )}
          {yours && !wrong && !told && !coach.question && <YourMove insight={yours} onTakeBack={coach.takeBack} />}
        </>
      ) : (
        insights.slice(0, 1).map((insight) => <MoveCard key="last" insight={insight} coach={coach} />)
      )}
      <LessonLink pick={pick} onLesson={onLesson} />
      {mode === 'analyze' && bookHere.length > 0 && (
        <styled.div mt="5">
          <styled.h3 m="0 0 {spacing.1.5}" color="fg.muted" fontSize="sm" fontWeight="medium">
            {t('coach.bookMovesFromTheLessons')}
          </styled.h3>
          {bookHere.map((b) => (
            <styled.button
              key={b.usi}
              display="block"
              w="100%"
              mb="1.5"
              p="{spacing.2.5} {spacing.3}"
              borderRadius="md"
              bg="surface.2"
              textAlign="left"
              disabled={!userTurn}
              onClick={() => play(b.usi)}
            >
              <styled.strong display="block" fontFamily="mincho" fontWeight="heavy" fontSize="md">
                <FlipMarks flipped={flipped} muted>
                  {moveText(sfen, b.usi)}
                </FlipMarks>
              </styled.strong>
              {b.note && (
                <styled.span fontFamily="mincho" fontSize="sm" color="fg.muted">
                  <Marks>{b.note}</Marks>
                </styled.span>
              )}
            </styled.button>
          ))}
        </styled.div>
      )}
    </div>
  )
}
