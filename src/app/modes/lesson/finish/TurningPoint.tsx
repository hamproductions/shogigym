import type { MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Grid, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { PositionView } from '@/rendering/PositionView'
import type { Side } from '@/utils/shogi'
import type { GameSummary, GameTurn } from './gameSummary'
import { turningPointText } from './turningPointText'

const WHOLE_GAME = 20

export function TurnLabel({ children }: { children: string }) {
  return (
    <styled.span minW="0" css={{ '& span[lang="ja"]': { whiteSpace: 'nowrap' } }}>
      {children.split(/(\([^()]+\))/).map((part, i) => (
        <styled.span key={i} whiteSpace={i % 2 ? 'nowrap' : undefined}>
          <Marks>{part}</Marks>
        </styled.span>
      ))}
    </styled.span>
  )
}

type TurningPointProps = {
  summary: GameSummary
  turn: GameTurn | null
  rating: boolean
  stopped: boolean
  side: Side
  actionId: string
  onOpen: (ply: number, event: MouseEvent) => void
}

export function TurningPoint({ summary, turn, rating, stopped, side, actionId, onOpen }: TurningPointProps) {
  const { t } = useTranslation()
  const { moves, own, reviewed } = summary
  if (!turn)
    return (
      <styled.p m="0" maxW="34ch" fontSize="sm" lineHeight="normal" role="status">
        {stopped && moves < WHOLE_GAME
          ? t('shell.stoppedEarly', { count: moves })
          : t(reviewed >= own ? 'finish.turn.none' : rating ? 'finish.turn.looking' : 'finish.turn.unrated')}
      </styled.p>
    )
  const { ply, sfen, usi } = turn
  return (
    <Grid w="min(400px, 100%)" gridTemplateColumns="minmax(96px, 136px) minmax(0, 1fr)" gap="3" alignItems="center" textAlign="left">
      <PositionView sfen={sfen} played={usi} flipped={side === 'gote'} label={t('finish.turn.picture', { ply })} />
      <Box fontSize="sm" lineHeight="normal">
        <styled.strong display="block">
          <TurnLabel>{turningPointText(turn, t)}</TurnLabel>
        </styled.strong>
        <Button id={actionId} variant="primary" minH="11" mt="2" _compact={{ px: '2' }} onClick={(event) => onOpen(ply, event)}>
          {t(turn.forced ? 'finish.turn.see' : 'finish.turn.retry')}
        </Button>
      </Box>
    </Grid>
  )
}
