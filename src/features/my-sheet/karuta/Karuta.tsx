import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Flex, Grid, styled } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { BackLink } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { SheetStatus } from '@/features/sheets/SheetStatus'
import type { SheetEntry } from '@/features/sheets/types'
import { useSheetBoard } from '@/features/sheets/useSheetBoard'
import { useSheetIndex, useText } from '@/features/sheets/useSheets'
import type { Ask } from './pairs'
import { Spread } from './Spread'
import { useKaruta, type KarutaRun } from './useKaruta'

const Line = styled('button', {
  base: {
    layerStyle: 'card',
    w: '100%',
    minH: '12',
    p: '{spacing.2} {spacing.3}',
    fontFamily: 'mincho',
    fontWeight: 'heavy',
    lineHeight: 'snug',
    textAlign: 'left',
    wordBreak: 'auto-phrase',
    _hover: { bg: 'card.hover' },
    _compact: { py: '1.5', fontSize: 'sm' },
    _focusVisible: { outline: '2px solid {colors.accent}', outlineOffset: '1px' },
  },
  variants: {
    state: {
      open: {},
      shown: { boxShadow: 'inset 0 0 0 2px {colors.accent}', _disabled: { opacity: '1' } },
      tried: {},
      fits: { bg: 'success.soft', color: 'success', _disabled: { opacity: '1' } },
    },
  },
})

function stateOf(run: KarutaRun, id: string) {
  if (run.matched && id === run.ask?.pair.id) return 'fits'
  if (run.peek?.id === id) return 'shown'
  return run.tried.includes(id) || run.matched ? 'tried' : 'open'
}

function Question({ run, ask }: { run: KarutaRun; ask: Ask }) {
  const { t } = useTranslation()
  const words = useText()
  const { mode, course } = useSession()
  const { cover } = run.peek ?? ask.pair
  useSheetBoard(cover)
  return (
    <Grid gap="2">
      {!(mode === 'lesson' && !course) && (
        <Box maxW="280px" w="100%" mx="auto">
          <MiniBoard board={cover} label={t('karuta.picture')} />
        </Box>
      )}
      <Flex align="center" gap="2" minH="12">
        <styled.strong flex="1" minW="0" lineHeight="snug" role="status">
          {t(run.matched ? 'karuta.fits' : run.peek ? 'karuta.peek' : 'karuta.ask')}
        </styled.strong>
        {run.matched && (
          <Button variant="primary" flex="none" minH="11" onClick={run.next}>
            {t(run.at + 1 < run.asks.length ? 'karuta.next' : 'karuta.finish')}
          </Button>
        )}
        {run.peek && (
          <Button flex="none" minH="11" onClick={run.look}>
            {t('karuta.back')}
          </Button>
        )}
      </Flex>
      {ask.lines.map((line) => (
        <Line key={line.id} type="button" state={stateOf(run, line.id)} disabled={run.matched || run.tried.includes(line.id)} onClick={() => run.choose(line)}>
          {words(line.remember)}
        </Line>
      ))}
    </Grid>
  )
}

function Round({ entries, back, onOpen }: { entries: SheetEntry[]; back: ReactNode; onOpen?: (id: string) => void }) {
  const run = useKaruta(entries)
  return (
    <>
      <Flex align="center" justify="space-between">
        {back}
        {run.ask && (
          <styled.span color="fg.muted" fontSize="sm" fontVariantNumeric="tabular-nums">
            {run.at + 1} / {run.asks.length}
          </styled.span>
        )}
      </Flex>
      {run.ask ? <Question run={run} ask={run.ask} /> : <Spread run={run} onOpen={onOpen} />}
    </>
  )
}

/** Which line to remember belongs to this picture? */
export function Karuta({ onBack, onOpen }: { onBack: () => void; onOpen?: (id: string) => void }) {
  const { t } = useTranslation()
  const { value: entries, failed, retry } = useSheetIndex()
  const back = (
    <BackLink minH="11" onClick={onBack}>
      ‹ {t('sheets.back')}
    </BackLink>
  )
  if (entries) return <Round entries={entries} back={back} onOpen={onOpen} />
  return (
    <>
      {back}
      <SheetStatus failed={failed} onRetry={retry} />
    </>
  )
}
