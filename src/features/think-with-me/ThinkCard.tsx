import { useTranslation } from 'react-i18next'
import { Flex, Grid, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Icon } from '@/app/icons'
import { SIGNS } from './signs'
import type { ThinkingRun } from './useThinking'

const Sign = styled('li', {
  base: {
    flex: '1 1 auto',
    px: { base: '0.5', _compact: '1' },
    py: '1',
    borderRadius: 'full',
    textAlign: 'center',
    fontSize: 'xs',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
  },
  variants: {
    state: {
      now: { bg: 'accent', color: 'accent.contrast' },
      found: { bg: 'success.fill', color: 'onFill' },
      clear: { bg: 'success.soft', color: 'success' },
      waiting: { bg: 'surface.2', color: 'fg.muted' },
    },
  },
})

function stateOf(run: ThinkingRun, i: number) {
  if (i < run.at) return 'clear'
  if (i > run.at) return 'waiting'
  return run.found ? 'found' : 'now'
}

function useWords({ id, found, told, note }: ThinkingRun) {
  const { t } = useTranslation()
  if (!id) return t('think.allClear')
  if (found) return `${told ? t('think.here') : ''}${t(`think.found.${id}`)}`
  if (note === 'miss' || note === 'covered') return t(`think.${note}.${id}`)
  return note ? t(`think.${note}`) : t(`think.ask.${id}`)
}

/** The five signs of the sheet "What do I do on my turn?" with one question at a time. */
export function ThinkCard({ run }: { run: ThinkingRun }) {
  const { t } = useTranslation()
  const words = useWords(run)
  return (
    <Grid
      as="section"
      gap="2"
      w="100%"
      p="{spacing.2} {spacing.2.5}"
      borderRadius="lg"
      bg="overlay"
      boxShadow="inset 0 0 0 1px {colors.border}"
      css={{ '.app-panel &': { mb: '3' } }}
      aria-label={t('think.title')}
    >
      <styled.ol display="flex" flexWrap="wrap" gap={{ base: '0.5', _compact: '1' }} m="0" p="0" listStyle="none">
        {SIGNS.map((id, i) => (
          <Sign key={id} state={stateOf(run, i)} aria-current={i === run.at ? 'step' : undefined}>
            {i < run.at && '✓'}
            {t(`think.sign.${id}`)}
          </Sign>
        ))}
      </styled.ol>
      <Flex align="center" gap="2" minH="12">
        <styled.strong flex="1" minW="0" fontSize="sm" lineHeight="snug" wordBreak="auto-phrase" role="status">
          {words}
        </styled.strong>
        {run.asking && (
          <Button variant="primary" flex="none" minH="11" onClick={run.nothing}>
            {t('think.none')}
          </Button>
        )}
        <Button variant="icon" flex="none" minW="11" minH="11" onClick={run.close} aria-label={t('think.close')} title={t('think.close')}>
          <Icon name="close" size={18} />
        </Button>
      </Flex>
    </Grid>
  )
}

const Start = styled(Button, {
  variants: {
    place: {
      panel: { minH: '11', mb: '3' },
      board: {
        position: 'absolute',
        right: '1.5',
        bottom: '0',
        zIndex: 'hud',
        h: '36px',
        minH: '36px',
        px: '2.5',
        bg: 'overlay',
        fontSize: 'xs',
        _before: { content: '""', position: 'absolute', inset: '-2px 0 -6px' },
        '@container board (max-width: 20.5rem)': { w: '44px', h: '44px', px: '0', '& > span': { srOnly: true } },
        '.app-board-wrap[data-seated] &': { top: '11', bottom: 'auto' },
      },
    },
  },
})

export function ThinkButton({ run, place = 'panel' }: { run: ThinkingRun; place?: 'panel' | 'board' }) {
  const { t } = useTranslation()
  if (!run.canStart) return null
  return (
    <Start variant="ghost" place={place} onClick={run.start} aria-label={t('think.start')} title={t('think.start')}>
      <Icon name="think" size={18} />
      <span>{t('think.start')}</span>
    </Start>
  )
}
