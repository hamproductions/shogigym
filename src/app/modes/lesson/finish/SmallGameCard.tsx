import { useTranslation } from 'react-i18next'
import { Box, Grid, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import type { SmallGame } from './smallGames'
import { Stars } from './Stars'

type SmallGameCardProps = { smallGame: SmallGame; played: boolean; won: boolean; onPlay: () => void }

export function SmallGameCard({ smallGame, played, won, onPlay }: SmallGameCardProps) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'ja' ? 'ja' : 'en'
  const name = smallGame.name[lang]
  return (
    <Box mt="4">
      <Grid gridTemplateColumns="minmax(112px, 168px) minmax(0, 1fr)" gap="3" alignItems="center">
        <MiniBoard board={smallGame.picture} label={t('finish.small.picture', { name })} />
        <Box minW="0">
          <styled.span display="block" color="fg.muted" fontSize="xs" fontWeight="bold">
            {t(won ? 'finish.small.won' : played ? 'finish.small.tried' : 'finish.small.ready')}
          </styled.span>
          <styled.strong display="block" mt="1" fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="snug">
            {name}
          </styled.strong>
          <styled.p m="{spacing.1} 0 0" fontSize="sm" lineHeight="normal">
            {smallGame.about[lang]}
          </styled.p>
          {won && <Stars count={1} total={1} label={t('finish.small.star')} />}
        </Box>
      </Grid>
      <Button variant={played ? 'secondary' : 'primary'} size="lg" w="100%" minH="12" mt="3" onClick={onPlay}>
        {t(played ? 'finish.small.again' : 'finish.small.play', { name })}
      </Button>
    </Box>
  )
}
