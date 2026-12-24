import { useTranslation } from 'react-i18next'
import { Box, Grid, styled } from 'styled-system/jsx'
import { cachedReview } from '@/app/memory'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { PositionView } from '@/rendering/PositionView'
import { moveText, type Side } from '@/utils/shogi'
import type { GameSummary } from './gameSummary'

const WHOLE_GAME = 20

type TurningPointProps = { summary: GameSummary; rating: boolean; stopped: boolean; side: Side; onRetry: (ply: number) => void }

export function TurningPoint({ summary, rating, stopped, side, onRetry }: TurningPointProps) {
  const { t } = useTranslation()
  const { worst, moves, own, reviewed } = summary
  if (!worst)
    return (
      <styled.p m="0" maxW="34ch" fontSize="sm" lineHeight="normal" role="status">
        {stopped && moves < WHOLE_GAME
          ? t('shell.stoppedEarly', { count: moves })
          : t(reviewed >= own ? 'finish.turn.none' : rating ? 'finish.turn.looking' : 'finish.turn.unrated')}
      </styled.p>
    )
  const { ply, sfen, usi } = worst
  const move = moveText(sfen, usi)
  const reason = cachedReview(sfen, usi)?.reasons[0]
  return (
    <Grid w="min(400px, 100%)" gridTemplateColumns="minmax(96px, 136px) minmax(0, 1fr)" gap="3" alignItems="center" textAlign="left">
      <PositionView sfen={sfen} played={usi} flipped={side === 'gote'} label={t('finish.turn.picture', { move })} />
      <Box fontSize="sm" lineHeight="normal">
        <styled.strong display="block">
          <Marks>{t('finish.turn.here', { ply, move })}</Marks>
        </styled.strong>
        {reason && (
          <styled.p m="{spacing.1} 0 0">
            <Marks>{reason}</Marks>
          </styled.p>
        )}
        <Button variant="primary" minH="11" mt="2" onClick={() => onRetry(ply)}>
          {t('finish.turn.retry')}
        </Button>
      </Box>
    </Grid>
  )
}
