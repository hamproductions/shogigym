import { useTranslation } from 'react-i18next'
import { Flex, Grid } from 'styled-system/jsx'
import { closeReading } from '@/app/modes/lesson/learnView'
import { BackLink } from '@/app/panels/panels.styles'
import { PieceRow } from './PieceRow'
import { ReadDone } from './ReadDone'
import { ReadTask } from './ReadTask'
import { useReadRound } from './useReadRound'

/** One minute with the eight signs: which piece is this? */
export function ReadPieces() {
  const { t } = useTranslation()
  const round = useReadRound()
  return (
    <Grid gap="1.5" gridTemplateColumns="minmax(0, 1fr)" aria-label={t('readPieces.title')} role="group">
      <Flex align="center" gap="4">
        <BackLink minH="11" flex="none" onClick={closeReading}>
          ‹ {t('readPieces.back')}
        </BackLink>
        <PieceRow size={26} />
      </Flex>
      {round.over ? <ReadDone onAgain={round.again} /> : <ReadTask round={round} />}
    </Grid>
  )
}
