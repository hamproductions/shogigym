import { useTranslation } from 'react-i18next'
import { Grid, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import type { AnalyzeGames } from '../useAnalyzeGames'
import { Card, Headline } from './review.styles'

export function SidePicker({ games }: { games: AnalyzeGames }) {
  const { t } = useTranslation()
  const { players } = games
  return (
    <Card aria-label={t('ideas.review.which')}>
      <Headline>{t('ideas.review.which')}</Headline>
      <Grid mt="3" gap="2">
        {(['sente', 'gote'] as const).map((side) => (
          <Button key={side} minH="11" justifyContent="flex-start" variant="primary" onClick={() => games.chooseSide(side)}>
            <Marks>{t(`common.${side}`)}</Marks>
            {players?.[side] && (
              <styled.span overflow="hidden" textOverflow="ellipsis">
                {players[side]}
              </styled.span>
            )}
          </Button>
        ))}
        <Button minH="11" variant="ghost" onClick={() => games.chooseSide('study')}>
          {t('ideas.review.studying')}
        </Button>
      </Grid>
    </Card>
  )
}
