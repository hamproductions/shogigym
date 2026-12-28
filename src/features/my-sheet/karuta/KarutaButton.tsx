import { useTranslation } from 'react-i18next'
import { Button } from '@/app/ui/Button'
import { useSheetMarks } from '@/features/sheets/sheetMarks'
import type { SheetEntry } from '@/features/sheets/types'
import { KARUTA } from '../mySheet'
import { FEWEST, pairsOf } from './pairs'

/** On the shelf as soon as the learner has opened four sheets. */
export function KarutaButton({ entries, onOpen }: { entries: SheetEntry[]; onOpen: (id: string) => void }) {
  const { t } = useTranslation()
  const { seen } = useSheetMarks()
  if (pairsOf(entries, seen).length < FEWEST) return null
  return (
    <Button data-sheet={KARUTA} minH="12" w="100%" mt="2" onClick={() => onOpen(KARUTA)}>
      {t('karuta.start')}
    </Button>
  )
}
