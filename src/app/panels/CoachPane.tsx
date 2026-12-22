import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { useFlipped, useSession } from '@/app/hooks/session'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { FlipMarks, Marks } from '@/app/ui/SideMark'
import type { BookMove } from '@/utils/book'
import { ideaOf, ideaText } from '@/utils/coach/ideas'
import { lessonFor, type Insight } from '@/utils/coach/insight'
import { topicSetup } from '@/utils/coach/topics'
import type { Candidate } from '@/utils/engine'
import { useCourseVersion } from '@/utils/model'
import { moveText } from '@/utils/shogi'
import { MoveCard } from './MoveCard'
import { Muted } from './panels.styles'

type CoachPaneProps = {
  insights: Insight[]
  best?: Candidate
  hintMove: string | null
  onHintMove: (usi: string) => void
  onLesson: (topicId: string) => void
  onTakeBack?: () => void
  bookHere: BookMove[]
}

export function LessonLink({ insights, onLesson }: { insights: Insight[]; onLesson: (topicId: string) => void }) {
  const { t, i18n } = useTranslation()
  useCourseVersion()
  const pick = lessonFor(insights)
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

function Hint({ best, move, onMove }: { best: Candidate; move: string | null; onMove: (usi: string) => void }) {
  const { t } = useTranslation()
  const { sfen } = useSession()
  const [asked, setAsked] = useState('')
  const idea = ideaOf(sfen, best.move)
  const text = idea && ideaText(idea)
  const open = asked === sfen
  return (
    <Flex align="center" gap="3" mb="3" flexWrap="wrap">
      {open && text && (
        <styled.p flex="1 1 200px" m="0" lineHeight="normal" role="status">
          {move ? (
            <>
              <strong>
                <Marks>{moveText(sfen, move)}</Marks>
              </strong>{' '}
              {text.text}
            </>
          ) : (
            text.hint
          )}
        </styled.p>
      )}
      {!move && (
        <Button minH="11" onClick={() => (open ? onMove(best.move) : setAsked(sfen))}>
          {t(open ? 'ideas.coach.hintMove' : 'ideas.coach.hint')}
        </Button>
      )}
    </Flex>
  )
}

export function CoachPane({ insights, best, hintMove, onHintMove, onLesson, onTakeBack, bookHere }: CoachPaneProps) {
  const { t } = useTranslation()
  const flipped = useFlipped()
  const { mode, sfen, atEnd, userTurn, gameOver, play } = useSession()
  const spar = mode === 'spar'
  const erred = insights[1]?.yours && !!insights[1].problem
  const shown = !spar ? insights.slice(0, 1) : erred ? [insights[1], insights[0]] : insights
  return (
    <div className="app-coach">
      {shown.length === 0 && <Muted>{t('ideas.coach.start')}</Muted>}
      {shown.map((insight, i) => (
        <MoveCard
          key={insight.yours ? 'yours' : 'theirs'}
          insight={insight}
          fresh={i === 0}
          explain={!spar || insight.yours}
          who={spar ? t(insight.yours ? 'ideas.coach.you' : 'ideas.coach.ai') : undefined}
          onTakeBack={insight.yours ? onTakeBack : undefined}
        />
      ))}
      {spar && best && userTurn && atEnd && !gameOver && <Hint best={best} move={hintMove} onMove={onHintMove} />}
      <LessonLink insights={shown} onLesson={onLesson} />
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
