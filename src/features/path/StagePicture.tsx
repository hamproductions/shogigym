import { Box } from 'styled-system/jsx'
import { DoneSeal } from '@/app/modes/lesson/finish/DoneSeal'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import type { SheetBoard } from '@/features/sheets/types'

export function StagePicture({ board, size, sealed = false }: { board: SheetBoard; size: number; sealed?: boolean }) {
  return (
    <Box position="relative" flex="none" style={{ width: size }}>
      <Box aria-hidden="true">
        <MiniBoard board={board} label="" />
      </Box>
      {sealed && <DoneSeal on="picture" />}
    </Box>
  )
}
