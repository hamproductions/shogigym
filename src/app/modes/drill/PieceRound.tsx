import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { startPieceRound } from '@/utils/events'
import { PIECE_SHEET } from './pieces'
import { PieceStars } from './PieceStars'

/** The way from the cheat sheet of the pieces to the board. */
export function RoundFromSheet({ sheet }: { sheet: string }) {
  const { t } = useTranslation()
  if (sheet !== PIECE_SHEET) return null
  return (
    <Card mt="3">
      <styled.strong display="block" mb="3" fontFamily="mincho" fontSize="lg">
        {t('cards.round')}
      </styled.strong>
      <PieceStars />
      <Button variant="primary" minH="11" mt="3" onClick={startPieceRound}>
        {t('cards.startRound')}
      </Button>
    </Card>
  )
}
