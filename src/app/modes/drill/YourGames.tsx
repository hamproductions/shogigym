import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { myGames, resultOf, type StoredGame } from '@/app/games'
import { savedAtLabel, sideMark } from '@/utils/notation'
import { otherSide } from '@/utils/shogi'
import { Button } from '@/app/ui/Button'
import { Muted } from '@/app/panels/panels.styles'
import { Grid, styled } from 'styled-system/jsx'
import { Marks } from '@/app/ui/SideMark'

const ResultChip = styled('span', {
  base: { p: '2px {spacing.2}', borderRadius: 'full', bg: 'surface.3', fontWeight: 'bold', fontSize: 'xs' },
  variants: {
    outcome: {
      none: {},
      win: { bg: 'success.soft', color: 'success' },
      draw: {},
      loss: { bg: 'color-mix(in srgb, {colors.danger} 18%, transparent)', color: 'danger' },
      resigned: { bg: 'color-mix(in srgb, {colors.danger} 18%, transparent)', color: 'danger' },
      time: { bg: 'color-mix(in srgb, {colors.danger} 18%, transparent)', color: 'danger' },
    },
  },
  defaultVariants: { outcome: 'none' },
})

function Result({ game }: { game: StoredGame }) {
  const { t } = useTranslation()
  const result = resultOf(game)
  if (!result && game.players) return <span />
  return <ResultChip outcome={result ?? 'none'}>{t(result === 'draw' ? 'robust.repetition.chip' : `review.result.${result ?? 'none'}`)}</ResultChip>
}

const FIRST = 6
const MORE = 12

function GameList({ games, onOpen }: { games: StoredGame[]; onOpen: (g: StoredGame) => void }) {
  const { t } = useTranslation()
  const [limit, setLimit] = useState(FIRST)
  return (
    <>
      {games.slice(0, limit).map((g) => (
        <Grid key={g.id} gridTemplateColumns="auto minmax(0, 1fr) auto" alignItems="center" gap="2" p="2" borderRadius="md" bg="surface.2" fontSize="sm">
          <Result game={g} />
          <styled.span minW="0" whiteSpace="nowrap" lineHeight="snug">
            {g.players && (
              <styled.strong display="block" overflow="hidden" textOverflow="ellipsis">
                {g.players[otherSide(g.userSide)]}
              </styled.strong>
            )}
            <Marks>{`${sideMark(g.userSide)} ${savedAtLabel(new Date(g.savedAt))}`}</Marks>
            <Muted as="span" display="block" fontSize="xs">
              {t('review.moveCount', { count: g.moves.length })}
            </Muted>
          </styled.span>
          <Button size="sm" minH="11" onClick={() => onOpen(g)}>
            {t('review.reviewGame')}
          </Button>
        </Grid>
      ))}
      {games.length > limit && (
        <Button minH="11" justifySelf="start" onClick={() => setLimit(limit + MORE)}>
          {t('notebook.showMore', { count: Math.min(MORE, games.length - limit) })}
        </Button>
      )}
    </>
  )
}

export function OtherGames({ openId, onOpen }: { openId: string | null; onOpen: (g: StoredGame) => void }) {
  const { t } = useTranslation()
  const games = myGames().filter(({ id }) => id !== openId)
  if (!games.length) return null
  return (
    <styled.details mb="3">
      <styled.summary cursor="pointer" minH="11" alignContent="center" fontWeight="bold">
        {t('shell.otherGames', { count: games.length })}
      </styled.summary>
      <Grid gap="1.5">
        <GameList games={games} onOpen={onOpen} />
      </Grid>
    </styled.details>
  )
}

type YourGamesProps = { onOpen: (g: StoredGame) => void; onPlay?: () => void }

export function YourGames({ onOpen, onPlay }: YourGamesProps) {
  const { t } = useTranslation()
  const games = myGames()
  if (!games.length)
    return onPlay ? (
      <Grid gap="3" justifyItems="start" mb="4">
        <styled.p m="0" lineHeight="normal">
          {t('shell.noGames')}
        </styled.p>
        <Button variant="primary" minH="11" onClick={onPlay}>
          {t('shell.play')}
        </Button>
      </Grid>
    ) : null
  return (
    <Grid gap="1.5" mt={{ base: '3', _first: '0' }} mb="4">
      <strong>{t('review.yourGames')}</strong>
      <GameList games={games} onOpen={onOpen} />
    </Grid>
  )
}
