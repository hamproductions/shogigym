import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { Muted } from '@/app/panels/panels.styles'
import { LadderBar, LadderTrack } from './sheets.styles'
import { useSheetMarks } from './sheetMarks'
import type { SheetEntry } from './types'

export function KnownCount({ entries }: { entries: (SheetEntry & { recall?: number })[] }) {
  const { t } = useTranslation()
  const { known } = useSheetMarks()
  const total = entries.filter(({ recall }) => recall !== 0).length
  const count = entries.filter(({ id }) => id in known).length
  if (!count) return <Muted mt="2">{t('sheets.howToStar')}</Muted>
  return (
    <Box mt="3">
      <styled.strong display="block" mb="1.5" fontSize="sm" fontVariantNumeric="tabular-nums">
        {t('sheets.knownCount', { known: count, total })}
      </styled.strong>
      <LadderTrack aria-hidden="true">
        <LadderBar style={{ width: `${(count / total) * 100}%` }} />
      </LadderTrack>
    </Box>
  )
}
