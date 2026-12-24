import { useSyncExternalStore } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { Stars } from '@/app/modes/lesson/finish/Stars'
import { KomaFace } from '@/app/ui/KomaFace'
import { pieceName } from '@/utils/pieceValues'
import { PIECE_CHAR } from '@/utils/shogi'
import { cardStore, subscribe } from '@/utils/srs'
import { FIRST_PIECES, pieceLearned } from './pieces'

/** The eight pieces with a star under each one whose moves have stayed in memory. */
export function PieceStars() {
  const { t } = useTranslation()
  useSyncExternalStore(subscribe, cardStore, cardStore)
  return (
    <>
      <styled.ul display="grid" gridTemplateColumns="repeat(8, minmax(0, 1fr))" gap="1" m="0" p="0" listStyle="none">
        {FIRST_PIECES.map((type) => {
          const won = pieceLearned(type)
          return (
            <Box
              as="li"
              key={type}
              display="grid"
              justifyItems="center"
              gap="1"
              aria-label={t(won ? 'cards.pieceWon' : 'cards.pieceOpen', { piece: pieceName(type) })}
            >
              <KomaFace mark={PIECE_CHAR[type]} size={30} />
              <Stars count={won ? 1 : 0} total={1} size="sm" still label="" />
            </Box>
          )
        })}
      </styled.ul>
      <styled.p m="{spacing.2} 0 0" color="fg.muted" fontSize="sm" lineHeight="normal">
        {t('cards.starRule')}
      </styled.p>
    </>
  )
}
