import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { Button } from '@/app/ui/Button'
import { startMateRound } from '@/utils/events'

const UNIT = 'lesson-rules-checkmate'
const SHEET = 'is-it-mate'

export function MateRoundButton({ primary }: { primary?: boolean }) {
  const { t } = useTranslation()
  return (
    <Button variant={primary ? 'primary' : 'secondary'} minH="12" my="3" onClick={startMateRound}>
      {t('isItMate.offer')}
    </Button>
  )
}

export const teachesMate = (setupId: string) => setupId === UNIT

/** On the cheat sheet of the same name, unless a game is on the board. */
export function MatesFromSheet({ sheet }: { sheet: string }) {
  const { mode } = useSession()
  return sheet === SHEET && mode === 'lesson' ? <MateRoundButton primary /> : null
}
