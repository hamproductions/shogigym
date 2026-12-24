import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { SMALL_GAMES, type SmallGame } from '@/app/modes/lesson/finish/smallGames'
import { SmallGameTile } from './SmallGameTile'

const Row = styled('ul', {
  base: { display: 'grid', gap: '2', m: '0', p: '0', listStyle: 'none' },
  variants: {
    layout: {
      row: {
        gridAutoFlow: 'column',
        gridAutoColumns: '112px',
        mx: '-1',
        px: '1',
        pb: '2',
        overflowX: 'auto',
        overscrollBehaviorX: 'contain',
        scrollSnapType: 'x proximity',
        scrollPaddingInline: '{spacing.1}',
      },
      grid: { gridTemplateColumns: 'repeat(auto-fill, minmax(104px, 1fr))' },
    },
  },
})

export function SmallGameShelf({ layout, onPlay }: { layout: 'row' | 'grid'; onPlay: (game: SmallGame) => void }) {
  const { t } = useTranslation()
  return (
    <styled.section mb="4" aria-label={t('smallGames.title')}>
      <styled.h2 m="{spacing.0} {spacing.0} {spacing.2}">{t('smallGames.title')}</styled.h2>
      <Row layout={layout}>
        {SMALL_GAMES.map((game) => (
          <styled.li key={game.id} minW="0" scrollSnapAlign="start">
            <SmallGameTile smallGame={game} onPlay={onPlay} />
          </styled.li>
        ))}
      </Row>
    </styled.section>
  )
}
