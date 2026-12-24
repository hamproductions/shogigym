import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { Stars } from '@/app/modes/lesson/finish/Stars'
import { openCastle } from '@/app/modes/lesson/learnView'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { BlockTitle, CardTitle, PictureButton, PictureGrid } from '@/features/sheets/sheets.styles'
import { useText } from '@/features/sheets/useSheets'
import { CASTLES, type Castle } from './castles'
import { shapeBoard } from './shape'
import { castleStars } from './stars'

const PICTURES = new Map(CASTLES.map((castle) => [castle.id, shapeBoard(castle)]))

export function CastleTile({ castle }: { castle: Castle }) {
  const { t } = useTranslation()
  const words = useText()
  const stars = castleStars(castle)
  return (
    <li>
      <PictureButton data-castle={castle.id} onClick={() => openCastle(castle.id)}>
        <Box aria-hidden="true" w="100%">
          <MiniBoard board={PICTURES.get(castle.id)!} label="" />
        </Box>
        <CardTitle>{words(castle.name)}</CardTitle>
        <Box mt="auto">
          <Stars count={stars} size="sm" still label={t('castles.stars', { value: stars })} />
        </Box>
      </PictureButton>
    </li>
  )
}

type ShelfProps = { title: string; intro?: string; castles?: Castle[] }

export function CastleShelf({ title, intro, castles = CASTLES }: ShelfProps) {
  if (!castles.length) return null
  return (
    <styled.section aria-label={title}>
      <BlockTitle>{title}</BlockTitle>
      {intro && (
        <styled.p m="{spacing.-1} 0 {spacing.2}" color="fg.muted" fontSize="sm">
          {intro}
        </styled.p>
      )}
      <PictureGrid>
        {castles.map((castle) => (
          <CastleTile key={castle.id} castle={castle} />
        ))}
      </PictureGrid>
    </styled.section>
  )
}
