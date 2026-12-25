import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Grid, Stack, styled, Wrap } from 'styled-system/jsx'
import { useSettings } from '@/appearance/settings'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { AddToSheet } from '@/features/my-sheet/AddToSheet'
import { trickCard } from '@/features/my-sheet/newCards'
import { goodMoves } from '@/features/notebook/goodMoves'
import { openSeats, SEATS } from '@/features/switch-seats/seats'
import { allSwaps, allTricks, itemsOf, type Trick } from './firstTricks'
import { FoldLine } from './fold.styles'
import { ROUND, SWAPS, trickFilter } from './pick'
import { roundOpen, swapsOpen, tactics } from './progress'
import { TrickPicture } from './TrickPicture'

const Folded = styled('details', { base: { mt: '5', pt: '3', borderTop: '1px solid {colors.border}' } })

const Tile = styled('button', {
  base: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5',
    w: '100%',
    h: '100%',
    minH: '11',
    p: '2',
    borderRadius: 'md',
    bg: 'surface.2',
    textAlign: 'left',
    fontSize: 'sm',
    boxShadow: 'inset 0 0 0 1px {colors.border}',
    _hover: { bg: 'surface.3' },
    _focusVisible: { outline: '2px solid {colors.accent}', outlineOffset: '2px' },
    '&[aria-expanded=true]': { boxShadow: 'inset 0 0 0 2px {colors.accent}' },
    '&[data-earned]': { boxShadow: 'inset 0 0 0 1px {colors.highlight}' },
    '&[data-earned][aria-expanded=true]': { boxShadow: 'inset 0 0 0 2px {colors.accent}' },
  },
})

const Face = styled('span', {
  base: { display: 'block', w: '100%' },
  variants: { earned: { true: {}, false: { filter: 'grayscale(1)', opacity: '0.45' } } },
})

function UsedInGame({ trick }: { trick: Trick }) {
  const { t } = useTranslation()
  if (!goodMoves().some((move) => move.trick === trick.tesuji)) return null
  return (
    <styled.span color="success" fontSize="xs" fontWeight="bold">
      ✓ {t('myGames.used')}
    </styled.span>
  )
}

function TrickTile({ trick, open, onToggle }: { trick: Trick; open: boolean; onToggle: () => void }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const { owned, clean } = tactics()
  const earned = owned.includes(trick.id)
  const items = itemsOf(trick)
  return (
    <Tile type="button" aria-expanded={open} data-earned={earned || undefined} onClick={onToggle}>
      <Face earned={earned}>
        <TrickPicture trick={trick} />
      </Face>
      <strong>{trick.name[lang]}</strong>
      <styled.span color="fg.muted" fontSize="xs" fontVariantNumeric="tabular-nums">
        {earned ? trick.keep[lang] : t('tactics.list.progress', { solved: items.filter(({ id }) => clean.includes(id)).length, total: items.length })}
      </styled.span>
      <UsedInGame trick={trick} />
    </Tile>
  )
}

const intoView = (card: HTMLElement | null) => card?.scrollIntoView({ block: 'nearest' })

function OpenCard({ trick, onPlay }: { trick: Trick; onPlay: () => void }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const earned = tactics().owned.includes(trick.id)
  return (
    <Card ref={intoView} gridColumn="1 / -1" mt="0">
      <TrickPicture trick={trick} />
      <styled.strong display="block" mt="2">
        {trick.keep[lang]}
      </styled.strong>
      <p>{trick.idea[lang]}</p>
      <Wrap gap="2">
        <Button variant="primary" minH="11" onClick={onPlay}>
          {t(earned ? 'tactics.list.play' : 'tactics.list.learn')}
        </Button>
        {earned && <AddToSheet card={trickCard(trick)} />}
      </Wrap>
    </Card>
  )
}

function Games({ onOpen }: { onOpen: (filter: string) => void }) {
  const { t } = useTranslation()
  const { clean, bestRound } = tactics()
  const swaps = allSwaps()
  const seats = openSeats()
  const progress = (row: { id: string }[]) => t('tactics.list.progress', { solved: row.filter(({ id }) => clean.includes(id)).length, total: row.length })
  const games = [
    ...(swapsOpen() ? [{ filter: SWAPS, label: t('tactics.filter.take'), note: progress(swaps) }] : []),
    ...(seats.length ? [{ filter: SEATS, label: t('switchSeats.name'), note: progress(seats) }] : []),
    ...(roundOpen()
      ? [{ filter: ROUND, label: t('tactics.filter.spot'), note: bestRound === undefined ? '' : t('tactics.list.best', { right: bestRound }) }]
      : []),
  ]
  if (!games.length) return null
  return (
    <Stack gap="2" mt="4">
      {games.map(({ filter, label, note }) => (
        <Button key={filter} minH="11" w="100%" justifyContent="space-between" onClick={() => onOpen(filter)}>
          <span>{label}</span>
          <styled.span color="fg.muted" fontSize="xs" fontWeight="regular" fontVariantNumeric="tabular-nums">
            {note}
          </styled.span>
        </Button>
      ))}
    </Stack>
  )
}

/** The tricks as cards to collect: grey until earned, and each one opens its picture and lets the learner play it again. */
export function TrickCards({ current, fresh, onOpen }: { current: string; fresh?: string; onOpen: (filter: string) => void }) {
  const { t } = useTranslation()
  const [shown, setShown] = useState(false)
  const [opened, setOpened] = useState<string | null>(null)
  const tricks = allTricks()
  if (!tricks.length) return null
  const { owned } = tactics()
  const play = (filter: string) => {
    setOpened(null)
    onOpen(filter)
  }
  return (
    <>
      <Games onOpen={play} />
      <Folded key={fresh ?? current} open={!!fresh} onToggle={(event) => setShown(event.currentTarget.open)}>
        <FoldLine fontWeight="bold">{t('tactics.list.title', { owned: tricks.filter(({ id }) => owned.includes(id)).length, total: tricks.length })}</FoldLine>
        {(shown || fresh) && (
          <Grid gridAutoFlow="dense" gridTemplateColumns="repeat(auto-fill, minmax(132px, 1fr))" gap="2" mt="2">
            {tricks.flatMap((trick) => [
              <TrickTile key={trick.id} trick={trick} open={opened === trick.id} onToggle={() => setOpened(opened === trick.id ? null : trick.id)} />,
              ...(opened === trick.id ? [<OpenCard key={`${trick.id}-open`} trick={trick} onPlay={() => play(trickFilter(trick.id))} />] : []),
            ])}
          </Grid>
        )}
      </Folded>
    </>
  )
}
