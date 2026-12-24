import { useTranslation } from 'react-i18next'
import { Box, Grid, styled } from 'styled-system/jsx'
import type { Spar } from '@/app/modes/spar/useSpar'
import { Button } from '@/app/ui/Button'
import { forgetLosses, lossesInARow } from '@/data/opponents'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { useText } from '@/features/sheets/useSheets'
import { rankKanji } from '@/utils/notation'
import { easierStart } from './handicap'
import { gameKey, type RivalGame } from './useRivalGame'

const TWICE = 2

export function easierGame(game: RivalGame | undefined) {
  if (!game || lossesInARow(game.rival.id, gameKey(game.moves)) < TWICE) return undefined
  return easierStart(game.start)
}

export function EasierGame({ spar, game: { rival }, easier }: { spar: Spar; game: RivalGame; easier: { pieces: number; sfen: string } }) {
  const { t } = useTranslation()
  const text = useText()
  const { origin, config, playOut } = spar
  const name = text(rival.name)
  const play = () => {
    forgetLosses(rival.id)
    playOut(
      {
        sfen: easier.sfen,
        side: 'sente',
        goal: 'win',
        courseId: origin?.courseId ?? '',
        title: { ja: `${rival.name.ja}の駒を${rankKanji(easier.pieces)}枚減らして`, en: `${rival.name.en} with ${easier.pieces} pieces fewer` },
      },
      config.opponent,
      rival.id,
    )
  }
  return (
    <Grid w="min(400px, 100%)" gridTemplateColumns="minmax(112px, 150px) minmax(0, 1fr)" gap="3" alignItems="center" textAlign="left">
      <MiniBoard board={{ sfen: easier.sfen, crop: [9, 1, 1, 3] }} label={t('opponents.easier.picture', { name })} />
      <Box fontSize="sm" lineHeight="normal">
        <styled.p m="0">{t(`opponents.easier.leaves${easier.pieces}`, { name })}</styled.p>
        <Button variant="primary" minH="11" mt="2" onClick={play}>
          {t('opponents.easier.play')}
        </Button>
      </Box>
    </Grid>
  )
}
