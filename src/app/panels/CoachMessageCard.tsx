import { useTranslation } from 'react-i18next'
import { Box, Flex, styled, Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import type { Coach } from '@/app/hooks/useCoach'
import { SquareText } from '@/app/modes/lesson/SquareText'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import type { MoveReview } from '@/utils/analysis'
import { LABELS } from '@/utils/analysis'
import { ideaText } from '@/utils/coach/ideas'
import type { Insight } from '@/utils/coach/insight'
import { cardText, type MessageKind } from '@/utils/coach/message'
import { LabelBadge } from './panels.styles'

const Edge = styled('article', {
  base: { layerStyle: 'card', mb: '3', p: '{spacing.3} {spacing.4}', borderLeft: '4px solid', lineHeight: 'normal', _short: { py: '1.5', px: '3' } },
  variants: {
    tone: {
      quiet: { borderLeftColor: 'border.strong' },
      good: { borderLeftColor: 'success' },
      danger: { borderLeftColor: 'danger' },
    },
  },
})

const Title = styled('strong', {
  base: { display: 'flex', alignItems: 'center', gap: '2', minH: '7', mb: '1', fontSize: 'lg', _short: { mb: '0', fontSize: 'md' } },
  variants: { tone: { quiet: {}, good: { color: 'success' }, danger: { color: 'danger' } } },
})

const TONES = {
  reading: 'quiet',
  check: 'danger',
  mate: 'good',
  chance: 'good',
  danger: 'danger',
  mistake: 'danger',
  idea: 'quiet',
} as const satisfies Record<MessageKind, string>

const Quiet = styled('p', { base: { m: '{spacing.1.5} 0 0', color: 'fg.muted', fontSize: 'sm' } })

export function Rating({ review }: { review: MoveReview }) {
  const label = LABELS[review.label]
  return (
    <styled.span
      flex="none"
      ml="auto"
      fontSize="sm"
      fontWeight="normal"
      color="light-dark(color-mix(in srgb, var(--label) 55%, #000), var(--label))"
      style={{ ['--label' as string]: label.color }}
    >
      <Flex align="center" gap="1.5">
        {label.text}
        <LabelBadge w="22px" h="22px" fontSize="xs">
          {label.symbol}
        </LabelBadge>
      </Flex>
    </styled.span>
  )
}

export function BetterMove({ insight: { ply, idea, better }, onTakeBack }: { insight: Insight; onTakeBack?: () => void }) {
  const { t } = useTranslation()
  const { setPreview, setPlaying } = useSession()
  if (!better) return null
  const showLine = () => {
    setPreview({ base: ply - 1, moves: better.line.slice(0, 5), step: 0, title: t('ideas.coach.better') })
    setPlaying(true)
  }
  return (
    <Box mt="3">
      <styled.span display="block" color="success" fontSize="xs" fontWeight="bold">
        {t('ideas.coach.better')}
      </styled.span>
      <strong>
        <Marks>{better.move}</Marks>
      </strong>{' '}
      {better.idea && better.idea.kind !== idea?.kind && ideaText(better.idea).text}
      <Wrap gap="2" mt="2">
        <Button minH="11" onClick={showLine}>
          {t('ideas.coach.showLine')}
        </Button>
        {onTakeBack && (
          <Button minH="11" variant="primary" onClick={onTakeBack}>
            {t('ideas.coach.takeBack')}
          </Button>
        )}
      </Wrap>
    </Box>
  )
}

export function HintRow({ coach: { hint, hintStep, nextHint } }: { coach: Coach }) {
  const { t } = useTranslation()
  return (
    <>
      {hint && (
        <styled.p m="{spacing.3} 0 0" pl="3" borderLeft="3px solid" borderLeftColor="highlight" role="status">
          <Marks>{hint.text}</Marks>
        </styled.p>
      )}
      {nextHint && (
        <Button minH="11" mt="3" onClick={nextHint}>
          {t(hintStep ? 'ideas.coach.hintMove' : 'ideas.coach.hint')}
        </Button>
      )}
    </>
  )
}

export function CoachMessageCard({ coach, explain }: { coach: Coach; explain: boolean }) {
  const { t } = useTranslation()
  const { message, takeBack } = coach
  if (!message) return null
  const { kind, title, why, insight } = message
  const text = cardText(message)
  const tone = TONES[kind]
  const quiet = tone === 'quiet'
  return (
    <Edge tone={tone}>
      {kind === 'idea' && (
        <Flex align="center" minH="6" color="fg.muted" fontSize="sm">
          <span>
            {t(insight.yours ? 'ideas.coach.you' : 'ideas.coach.ai')} <Marks>{insight.move}</Marks>
          </span>
          {insight.yours && insight.review && <Rating review={insight.review} />}
        </Flex>
      )}
      <Title tone={tone} aria-live="polite">
        <Marks>{title}</Marks>
        {kind === 'mistake' && insight.review && <Rating review={insight.review} />}
      </Title>
      {!(kind === 'mistake' && insight.vague) && <styled.p m="0">{quiet ? <SquareText text={text} /> : <Marks>{text}</Marks>}</styled.p>}
      {why && explain && text === message.text && <Quiet>{why}</Quiet>}
      {kind === 'mistake' && <BetterMove insight={insight} onTakeBack={takeBack} />}
      {kind !== 'mistake' && <HintRow coach={coach} />}
    </Edge>
  )
}
