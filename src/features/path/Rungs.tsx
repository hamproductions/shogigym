import { useTranslation } from 'react-i18next'
import { Grid, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { LADDER, nextRung, type LadderWins } from './ladder'
import { useShortDate } from './useShortDate'

const STEP_PX = 7

const Step = styled('button', {
  base: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5',
    minW: '0',
    minH: '14',
    px: '0.5',
    borderRadius: 'md',
    bg: 'surface.2',
    color: 'fg.default',
    fontSize: 'xs',
    fontWeight: 'bold',
    lineHeight: 'tight',
    textAlign: 'center',
    wordBreak: 'keep-all',
    fontVariantNumeric: 'tabular-nums',
    _hover: { bg: 'surface.3' },
    '&[data-won]': { bg: 'success.soft' },
    '&[data-next]': { boxShadow: 'inset 0 0 0 2px {colors.accent}' },
    '&[aria-pressed=true]': { bg: 'accent.soft', boxShadow: 'inset 0 0 0 2px {colors.accent}' },
  },
})

const Won = styled('span', { base: { display: 'inline-flex', alignItems: 'center', gap: '0.5', color: 'success', fontSize: '2xs', whiteSpace: 'nowrap' } })

export function Rungs({ wins, chosen, onChoose }: { wins: LadderWins; chosen?: number; onChoose: (pieces: number) => void }) {
  const { t } = useTranslation()
  const dated = useShortDate()
  const next = nextRung(wins)
  return (
    <Grid gridTemplateColumns="repeat(5, minmax(0, 1fr))" gap="1.5" alignItems="stretch">
      {LADDER.map(({ pieces }, index) => (
        <Step
          key={pieces}
          type="button"
          style={{ marginTop: (LADDER.length - 1 - index) * STEP_PX }}
          data-won={wins[pieces] ? '' : undefined}
          data-next={chosen === undefined && next?.pieces === pieces ? '' : undefined}
          aria-pressed={chosen === undefined ? undefined : chosen === pieces}
          onClick={() => onChoose(pieces)}
        >
          <span>{pieces ? t('path.ladder.rung', { count: pieces }) : t('path.ladder.even')}</span>
          {wins[pieces] && (
            <Won>
              <Icon name="check" size={12} />
              {dated(wins[pieces])}
            </Won>
          )}
        </Step>
      ))}
    </Grid>
  )
}
