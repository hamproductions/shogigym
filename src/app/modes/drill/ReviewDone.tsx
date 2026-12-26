import { useTranslation } from 'react-i18next'
import { Box, Flex, styled, Wrap } from 'styled-system/jsx'
import type { reviewCounts } from '@/app/practice'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { Icon } from '@/app/icons'
import { ChartColours } from '@/features/which-one/ChartColours'
import { startChartRound } from '@/utils/events'
import type { NextStep } from './ReviewPane'
import { PieceStars } from './PieceStars'
import { answeredOf, countOf, placesOf, type DrillState } from './state'
import type { Drill } from './useDrill'
import { doneTitle, untilText } from './words'

const Dot = styled('li', {
  base: { display: 'grid', placeItems: 'center', w: '7', h: '7', borderRadius: 'full', bg: 'surface.3', color: 'fg.muted' },
  variants: {
    outcome: {
      right: { bg: 'success.fill', color: 'onFill' },
      helped: { bg: 'success.soft', color: 'success' },
      again: { bg: 'success.soft', color: 'success' },
      wrong: { bg: 'warning.soft', color: 'highlight' },
      open: {},
    },
  },
})

const ICONS = { right: 'check', helped: 'check', again: 'check', wrong: 'reset' } as const

function Outcomes({ drill }: { drill: DrillState }) {
  const { t } = useTranslation()
  return (
    <styled.ul display="flex" flexWrap="wrap" gap="1.5" m="{spacing.3} 0 0" p="0" listStyle="none">
      {placesOf(drill).map(({ place, outcome }) => (
        <Dot key={place} outcome={outcome ?? 'open'} aria-label={t(`cards.outcome.${outcome ?? 'open'}`)}>
          {outcome && <Icon name={ICONS[outcome]} size={16} />}
        </Dot>
      ))}
    </styled.ul>
  )
}

type ReviewDoneProps = {
  trainer: Drill
  drill: DrillState
  counts: ReturnType<typeof reviewCounts>
  nextStep?: NextStep
  back?: NextStep
}

export function ReviewDone({ trainer, drill, counts, nextStep, back }: ReviewDoneProps) {
  const { t } = useTranslation()
  const pieces = drill.queue === 'pieces'
  const chart = trainer.plan
  const again = answeredOf(drill) - countOf(drill, 'right')
  const fixed = again > 0 && countOf(drill, 'again') === again
  const nextGame = drill.queue === 'mistakes' && counts.mistakes === 0 && Number.isFinite(counts.nextMistake)
  const more = !pieces && !chart && !nextStep && counts.due > 0
  return (
    <Card tone="good">
      <styled.strong display="block" fontFamily="mincho" fontWeight="heavy" fontSize="xl" lineHeight="snug">
        {doneTitle(t, drill)}
      </styled.strong>
      <Outcomes drill={drill} />
      {(again > 0 || nextGame) && (
        <styled.p m="{spacing.3} 0 0" lineHeight="normal">
          {nextGame
            ? t('cards.game.next', { when: untilText(t, counts.nextMistake - counts.now) })
            : t(fixed ? 'cards.fixedNow' : 'cards.comeBack', { count: again })}
        </styled.p>
      )}
      {pieces && (
        <Box mt="4">
          <PieceStars />
        </Box>
      )}
      {chart && <ChartColours plan={chart} mt="4" />}
      <Flex direction="column" gap="2" mt="4" _empty={{ display: 'none' }}>
        {nextStep && (
          <Button variant="primary" size="lg" w="100%" minH="12" onClick={nextStep.run}>
            {nextStep.label}
          </Button>
        )}
        {more && (
          <Button variant="primary" minH="12" onClick={() => void trainer.start('due')}>
            {t('cards.moreDue', { count: counts.due })}
          </Button>
        )}
        {(pieces || chart) && (
          <Wrap gap="2">
            <Button variant="primary" minH="11" onClick={() => (chart ? startChartRound(chart.id) : void trainer.start('pieces'))}>
              {t(chart ? 'which.more' : 'cards.threeMore')}
            </Button>
            {back && (
              <Button minH="11" onClick={back.run}>
                {back.label}
              </Button>
            )}
          </Wrap>
        )}
      </Flex>
    </Card>
  )
}
