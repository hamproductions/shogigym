import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Grid, styled } from 'styled-system/jsx'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { familiarName } from '@/utils/formation'
import { pieceName } from '@/utils/pieceValues'
import type { Side } from '@/utils/shogi'
import { pictureOf } from './endPosition'
import type { Gain } from './gain'

function useGainText(gain: Gain) {
  const { t, i18n } = useTranslation()
  if (gain.kind === 'won') return t('finish.gain.won', { piece: pieceName(gain.piece) })
  if (gain.kind === 'traded') return t('finish.gain.traded', { pieces: gain.pieces.map(pieceName).join(t('finish.gain.and')), gave: pieceName(gain.gave) })
  if (gain.kind === 'shape') return ''
  if (gain.kind !== 'castle') return t(`finish.gain.${gain.kind}`)
  const name = familiarName(gain.name, i18n.language)
  return name ? t('finish.gain.castle', { name }) : t('finish.gain.unnamedCastle')
}

export function GainPicture({ sfen, side, gain }: { sfen: string; side: Side; gain: Gain }) {
  const { t } = useTranslation()
  const text = useGainText(gain)
  const board = useMemo(() => pictureOf(sfen, side, gain.squares), [sfen, side, gain])
  if (gain.kind === 'shape') return null
  return (
    <Grid gridTemplateColumns="minmax(120px, 176px) minmax(0, 1fr)" gap="3" alignItems="center" mt="3">
      <MiniBoard board={board} label={t('finish.picture', { text })} />
      <Box>
        <styled.strong display="block" fontFamily="mincho" fontSize="lg" lineHeight="snug">
          {text}
        </styled.strong>
        <styled.span display="block" mt="1" color="fg.muted" fontSize="xs">
          {t('finish.marked')}
        </styled.span>
      </Box>
    </Grid>
  )
}
