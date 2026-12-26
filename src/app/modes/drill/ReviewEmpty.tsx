import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { styled, Wrap } from 'styled-system/jsx'
import { savedLevel } from '@/app/hooks/useLevel'
import { nextOpening } from '@/app/path'
import type { reviewCounts, ReviewQueue } from '@/app/practice'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { getSettings } from '@/appearance/settings'
import { untilText } from './words'

const NEW_CARDS = 10

const Line = ({ children }: { children: ReactNode }) => (
  <styled.p m="{spacing.2} 0 0" fontSize="sm" lineHeight="normal">
    {children}
  </styled.p>
)

type ReviewEmptyProps = {
  queue?: ReviewQueue
  done: boolean
  mates: number
  counts: ReturnType<typeof reviewCounts>
  onEarly: () => void
  onQueue: (queue: ReviewQueue) => void
  onLesson: () => void
}

/** What there is to practise when no card is on the board. */
export function ReviewEmpty({ queue, done, mates, counts, onQueue, onEarly, onLesson }: ReviewEmptyProps) {
  const { t } = useTranslation()
  const { now } = counts
  const hasNew = counts.new > 0 && queue !== 'new' && !!nextOpening(savedLevel(), getSettings().mainStrategy)
  const allCards = !queue || queue === 'due' || queue === 'today'
  const personal = queue === 'mistakes' && !counts.mistakes
  const saved = personal && counts.savedMistakes > 0 && Number.isFinite(counts.nextMistake)
  const untouched = !done && !mates && counts.started === 0 && queue !== 'mistakes' && queue !== 'difficult'
  const title = untouched ? 'cards.nothingYet' : queue === 'due' || queue === 'today' ? 'review.nothingDueRightNow' : 'review.nothingInThisQueue'
  return (
    <Card mt="3">
      {!done && !(mates && allCards) && <strong>{t(personal ? (saved ? 'cards.game.caughtUp' : 'cards.game.ready') : title)}</strong>}
      {!personal && counts.started > 0 && Number.isFinite(counts.nextDue) && counts.nextDue > now && (
        <Line>{t('review.inSchedule', { count: counts.started, when: untilText(t, counts.nextDue - now) })}</Line>
      )}
      {personal && !done && (
        <Line>{saved ? t('cards.game.saved', { count: counts.savedMistakes, when: untilText(t, counts.nextMistake - now) }) : t('cards.game.empty')}</Line>
      )}
      {queue === 'difficult' && <Line>{t('review.aPositionLandsHereAfter')}</Line>}
      {untouched && <Line>{t('cards.howItFills')}</Line>}
      <Wrap gap="2" mt="3">
        {saved && !done && (
          <Button minH="11" onClick={onEarly}>
            {t('cards.game.again')}
          </Button>
        )}
        {untouched && (
          <Button variant="primary" minH="11" onClick={onLesson}>
            {t('cards.toLesson')}
          </Button>
        )}
        <Button minH="11" onClick={() => onQueue('pieces')}>
          {t('cards.round')}
        </Button>
        {hasNew && (
          <Button minH="11" onClick={() => onQueue('new')}>
            {t('review.learnNewPositions', { count: Math.min(NEW_CARDS, counts.new) })}
          </Button>
        )}
      </Wrap>
    </Card>
  )
}
