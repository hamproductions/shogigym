import { Box } from 'styled-system/jsx'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { useSettings } from '@/appearance/settings'
import { positionOf } from '@/utils/shogi'
import { Color } from 'tsshogi'
import type { Trick } from './firstTricks'

export function TrickPicture({ trick }: { trick: Trick }) {
  const { lang } = useSettings()
  const { sfen, answer, crop, marks, gain } = trick.picture
  return (
    <Box maxW="260px" w="100%" mx="auto">
      <MiniBoard
        board={{ sfen, crop, arrows: [answer], good: marks, flip: positionOf(sfen).color === Color.WHITE }}
        label={`${trick.name[lang]}: ${gain[lang]}`}
      />
    </Box>
  )
}
