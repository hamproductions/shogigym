import { useTranslation } from 'react-i18next'
import { Grid } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { hasSheet } from './useSheets'

const QUESTIONS = [
  { id: 'my-turn', label: 'sheets.stuckTurn' },
  { id: 'save-my-piece', label: 'sheets.stuckPiece' },
  { id: 'is-it-mate', label: 'sheets.stuckMate' },
  { id: 'finish-the-game', label: 'sheets.stuckFinish' },
]

export function StuckNow({ openId, onOpen }: { openId?: string; onOpen: (id: string) => void }) {
  const { t } = useTranslation()
  return (
    <Grid role="group" aria-label={t('sheets.stuck')} gridTemplateColumns="repeat(4, minmax(0, 1fr))" gap="1.5" mb="3">
      {QUESTIONS.filter(({ id }) => hasSheet(id)).map(({ id, label }) => (
        <Button
          key={id}
          size="sm"
          on={openId === id}
          minH="11"
          h="auto"
          px="1"
          fontSize="xs"
          lineHeight="tight"
          whiteSpace="normal"
          wordBreak="auto-phrase"
          onClick={() => onOpen(id)}
        >
          {t(label)}
        </Button>
      ))}
    </Grid>
  )
}
