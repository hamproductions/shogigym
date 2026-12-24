import { useTranslation } from 'react-i18next'
import { Box, Flex, Grid, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { KomaFace } from '@/app/ui/KomaFace'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { useText } from '@/features/sheets/useSheets'
import type { PathGame } from './games'
import { Small, StationName } from './path.styles'
import { useShortDate } from './useShortDate'

type GameCardProps = { game: PathGame; note?: string; main?: boolean; onPlay?: () => void }

export function GameCard({ game, note, main = true, onPlay }: GameCardProps) {
  const { t } = useTranslation()
  const text = useText()
  const dated = useShortDate()
  const { board, opponent, won } = game
  const [left, top, right, bottom] = board.crop ?? [9, 1, 1, 9]
  const wide = left - right > (bottom - top) * 2
  const name = text(game.name)
  const isRival = game.id === opponent.id
  const play = isRival ? t(won ? 'path.playAgain' : 'path.play', { name }) : t('path.playGame', { name })
  return (
    <Box layerStyle="card" p="3">
      <Grid gridTemplateColumns={wide ? 'minmax(0, 1fr)' : 'minmax(112px, 136px) minmax(0, 1fr)'} gap="3" alignItems="center">
        <MiniBoard board={board} label={isRival ? t('opponents.boardLabel', { name }) : t(wide ? 'path.ladder.picture' : 'finish.small.picture', { name })} />
        <Box minW="0">
          <Flex align="center" gap="2">
            <KomaFace mark={opponent.mark} size={30} />
            <StationName css={{ fontSize: 'lg' }}>{name}</StationName>
          </Flex>
          <styled.p m="{spacing.1.5} 0 0" fontSize="sm" lineHeight="normal" wordBreak="auto-phrase">
            {text(game.about)}
          </styled.p>
          {won?.includes('-') && <Small css={{ mt: '1.5', color: 'success', fontWeight: 'bold' }}>✓ {t('path.beaten', { date: dated(won) })}</Small>}
          {note && !won && <Small css={{ mt: '1.5' }}>{note}</Small>}
        </Box>
      </Grid>
      {onPlay && (
        <Button variant={main && !won ? 'primary' : 'secondary'} size="lg" w="100%" h="auto" minH="12" py="2" mt="3" whiteSpace="normal" onClick={onPlay}>
          {play}
        </Button>
      )}
    </Box>
  )
}
