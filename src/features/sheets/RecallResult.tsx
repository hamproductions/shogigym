import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Grid, styled, Wrap } from 'styled-system/jsx'
import { TaskText } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { CoverPicture } from './CoverPicture'
import { KnownCount } from './KnownCount'
import { MiniBoard } from './MiniBoard'
import { CardWords } from './SheetBlocks'
import { BlockTitle, PictureCard, PictureGrid } from './sheets.styles'
import { useSheetMarks } from './sheetMarks'
import { boardsOf, useSheetIndex, useText } from './useSheets'
import type { RecallState } from './useSheetRecall'

export function RecallResult({ state, onRestart, onBack }: { state: RecallState; onRestart: () => void; onBack: () => void }) {
  const { t } = useTranslation()
  const words = useText()
  const { value: entries } = useSheetIndex()
  const { known } = useSheetMarks()
  const { sheet, total, missed, starred } = state
  const [cover] = useState(() => boardsOf(sheet)[0])
  const starIsNew = !missed.length && !starred
  return (
    <>
      <TaskText role="status">{t('sheets.result', { total, right: total - missed.length })}</TaskText>
      <Card tone={missed.length ? null : 'good'} mt="3">
        <Grid gridTemplateColumns="minmax(112px, 148px) minmax(0, 1fr)" gap="4" alignItems="center">
          <CoverPicture board={cover} label={words(sheet.title)} star={sheet.id in known ? (starIsNew ? 'arriving' : 'still') : undefined} />
          <Box minW="0">
            <styled.strong display="block" fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="snug">
              {t(starIsNew ? 'sheets.starWon' : sheet.id in known ? 'sheets.starKept' : 'sheets.starWaits')}
            </styled.strong>
            {entries && sheet.id in known && <KnownCount entries={entries} />}
          </Box>
        </Grid>
      </Card>
      {missed.length > 0 && (
        <>
          <BlockTitle>{t('sheets.lookAgain')}</BlockTitle>
          <PictureGrid>
            {missed.map(({ n, card }) => (
              <li key={n}>
                <PictureCard>
                  <MiniBoard board={card.board} label={words(card.title)} />
                  <CardWords title={card.title} text={card.text} />
                </PictureCard>
              </li>
            ))}
          </PictureGrid>
        </>
      )}
      <Wrap gap="2" mt="4">
        <Button variant="primary" minH="11" onClick={onBack}>
          {t('sheets.backToSheet')}
        </Button>
        <Button minH="11" onClick={onRestart}>
          {t('sheets.restart')}
        </Button>
      </Wrap>
    </>
  )
}
