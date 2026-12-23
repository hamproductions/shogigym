import { useTranslation } from 'react-i18next'
import { Box } from 'styled-system/jsx'
import { Stars } from '@/app/modes/lesson/finish/Stars'
import { MiniBoard } from './MiniBoard'
import type { SheetBoard } from './types'

export function CoverPicture({ board, label, star }: { board: SheetBoard; label: string; star?: 'still' | 'arriving' }) {
  const { t } = useTranslation()
  return (
    <Box position="relative" w="100%">
      <MiniBoard board={board} label={label} />
      {star && (
        <Box position="absolute" top="-1" right="-1" p="1" borderRadius="full" bg="panel" boxShadow="inset 0 0 0 1px {colors.border.strong}, {shadows.md}">
          <Stars count={1} total={1} size="sm" still={star === 'still'} label={t('sheets.star')} />
        </Box>
      )}
    </Box>
  )
}
