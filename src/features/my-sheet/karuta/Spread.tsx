import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { CardText, PictureButton, PictureCard, PictureGrid } from '@/features/sheets/sheets.styles'
import { useText } from '@/features/sheets/useSheets'
import type { Pair } from './pairs'
import type { KarutaRun } from './useKaruta'

function Matched({ pair, missed, onOpen }: { pair: Pair; missed: boolean; onOpen?: (id: string) => void }) {
  const { t } = useTranslation()
  const words = useText()
  const content = (
    <>
      <Box aria-hidden="true" w="100%">
        <MiniBoard board={pair.cover} label="" />
      </Box>
      <CardText color="fg.default" fontWeight="bold">
        {words(pair.remember)}
      </CardText>
      {missed && onOpen && (
        <styled.span mt="auto" color="accent.text" fontSize="xs" fontWeight="bold">
          {t('karuta.open')} ›
        </styled.span>
      )}
    </>
  )
  return <li>{missed && onOpen ? <PictureButton onClick={() => onOpen(pair.id)}>{content}</PictureButton> : <PictureCard>{content}</PictureCard>}</li>
}

/** All pairs of the round side by side. The missed ones come first and lead to their sheet. */
export function Spread({ run, onOpen }: { run: KarutaRun; onOpen?: (id: string) => void }) {
  const { t } = useTranslation()
  const { asks, missed } = run
  const pairs = asks.map(({ pair }) => pair).sort((a, b) => Number(missed.includes(b.id)) - Number(missed.includes(a.id)))
  return (
    <>
      <styled.strong display="block" mb="3" role="status">
        {t('karuta.result', { total: asks.length, right: asks.length - missed.length })}
      </styled.strong>
      <PictureGrid>
        {pairs.map((pair) => (
          <Matched key={pair.id} pair={pair} missed={missed.includes(pair.id)} onOpen={onOpen} />
        ))}
      </PictureGrid>
      <Button variant="primary" minH="12" mt="4" onClick={run.again}>
        {t('karuta.again')}
      </Button>
    </>
  )
}
