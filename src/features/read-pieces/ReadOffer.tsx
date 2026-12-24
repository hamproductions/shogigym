import { useTranslation } from 'react-i18next'
import { Card } from '@/app/ui/Card'
import { styled } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { FIRST_PIECES, PIECE_SHEET } from '@/app/modes/drill/pieces'
import { openReading } from '@/app/modes/lesson/learnView'
import { Button } from '@/app/ui/Button'
import { BlockTitle } from '@/features/sheets/sheets.styles'
import { PieceRow } from './PieceRow'
import { useReadPieces } from './progress'

const UNIT = 'lesson-rules-moves'

function Offer({ onStart }: { onStart: () => void }) {
  const { t } = useTranslation()
  return (
    <Card mt="3">
      <styled.strong display="block" mb="3" fontFamily="mincho" fontSize="lg">
        {t('readPieces.title')}
      </styled.strong>
      <PieceRow />
      <Button minH="11" mt="3" onClick={onStart}>
        {t('readPieces.start')}
      </Button>
    </Card>
  )
}

/** After the last chapter about how the pieces move. `leave` closes the lesson so that the board is free. */
export function ReadAfterLesson({ setupId, leave }: { setupId: string; leave: () => void }) {
  if (setupId !== UNIT) return null
  return (
    <Offer
      onStart={() => {
        openReading()
        leave()
      }}
    />
  )
}

/** On the cheat sheet about the pieces, unless a game or a lesson uses the board. */
export function ReadFromSheet({ sheet }: { sheet: string }) {
  const { mode, course } = useSession()
  const { t } = useTranslation()
  if (sheet !== PIECE_SHEET || mode !== 'lesson' || course) return null
  return (
    <Button minH="12" mt="3" onClick={openReading}>
      {t('readPieces.offer')}
    </Button>
  )
}

/** In the notebook, once a round was played. */
export function ReadShelf() {
  const { t } = useTranslation()
  const { read, rounds } = useReadPieces()
  if (!read.length && !rounds) return null
  return (
    <styled.section aria-label={t('readPieces.shelf')}>
      <BlockTitle>{t('readPieces.shelf')}</BlockTitle>
      <PieceRow size={34} />
      <Button minH="11" mt="3" onClick={openReading}>
        {t(read.length < FIRST_PIECES.length ? 'readPieces.rest' : 'readPieces.again')}
      </Button>
    </styled.section>
  )
}
