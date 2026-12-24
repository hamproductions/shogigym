import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { SquareText } from '@/app/modes/lesson/SquareText'
import type { Coach } from '@/app/hooks/useCoach'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { ideaText } from '@/utils/coach/ideas'
import { harmText } from '@/utils/coach/danger'
import type { Insight } from '@/utils/coach/insight'
import { BetterMove, Rating } from './CoachMessageCard'

const Point = styled('div', {
  base: { mt: '3', pl: '3', borderLeft: '3px solid', fontSize: 'sm', lineHeight: 'normal' },
  variants: { tone: { quiet: { borderLeftColor: 'border.strong' }, danger: { borderLeftColor: 'danger' }, success: { borderLeftColor: 'success' } } },
})

export function MoveCard({ insight, coach }: { insight: Insight; coach: Coach }) {
  const { t } = useTranslation()
  const { yours, move, review, idea, note, next, problem } = insight
  const text = idea && ideaText(idea)
  const wrong = yours && !!problem
  const { message, hint, hintStep, nextHint } = coach
  const told = note ?? text?.text
  const marked = message?.kind === 'idea' && message.insight === insight
  const chance = message && ['chance', 'mate'].includes(message.kind) ? message : null
  return (
    <styled.article layerStyle="card" mb="3" p="{spacing.3} {spacing.4}">
      <Flex align="center" gap="2" mb="1.5" minH="7">
        <styled.strong fontFamily="mincho" fontWeight="heavy" fontSize="lg">
          <Marks>{move}</Marks>
        </styled.strong>
        {review && <Rating review={review} />}
      </Flex>
      {told && !wrong && (
        <>
          {text && <strong>{text.name}</strong>}
          <styled.p m="0" lineHeight="normal">
            {marked ? <SquareText text={told} /> : <Marks>{told}</Marks>}
          </styled.p>
          {!note && text && (
            <styled.p m="{spacing.1.5} 0 0" color="fg.muted" fontSize="sm" lineHeight="normal">
              {text.why}
            </styled.p>
          )}
        </>
      )}
      {wrong && !insight.vague && (
        <Point tone="danger" mt="0">
          <Marks>{problem}</Marks>
        </Point>
      )}
      {wrong && <BetterMove insight={insight} />}
      {chance ? (
        <Point tone="success">
          <styled.strong display="block" color="success">
            {chance.title}
          </styled.strong>
          <Marks>{hint?.text ?? chance.text}</Marks>
          {nextHint && (
            <Button display="flex" minH="11" mt="2" onClick={nextHint}>
              {t(hintStep ? 'ideas.coach.hintMove' : 'ideas.coach.hint')}
            </Button>
          )}
        </Point>
      ) : (
        next?.harm && (
          <Point tone={yours ? 'quiet' : 'danger'}>
            <Marks>{harmText(next.harm, true)}</Marks>
          </Point>
        )
      )}
      {!told && <Box color="fg.muted">{t('coachSays.reading')}</Box>}
    </styled.article>
  )
}
