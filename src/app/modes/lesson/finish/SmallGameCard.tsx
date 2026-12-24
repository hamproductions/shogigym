import { useTranslation } from 'react-i18next'
import { Box, Flex, Grid, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { HandPieces } from '@/features/small-games/HandPieces'
import type { SmallGame } from './smallGames'
import { Stars } from './Stars'

type SmallGameCardProps = { smallGame: SmallGame; played: boolean; won: boolean; best?: number; onPlay: () => void }

export function SmallGameCard({ smallGame, played, won, best, onPlay }: SmallGameCardProps) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'ja' ? 'ja' : 'en'
  const name = smallGame.name[lang]
  return (
    <Box mt="3">
      <Grid gridTemplateColumns="minmax(112px, 144px) minmax(0, 1fr)" gap="3" alignItems="center">
        <div>
          <MiniBoard board={smallGame.picture} label={t('finish.small.picture', { name })} />
          <HandPieces sfen={smallGame.picture.sfen} size={22} />
        </div>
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
          {won && (
            <Flex align="center" gap="2">
              <Stars count={1} total={1} label={t('finish.small.star')} />
              {best && (
                <styled.span color="fg.muted" fontSize="sm">
                  {t('smallGames.best', { count: best })}
                </styled.span>
              )}
            </Flex>
          )}
        </Box>
      </Grid>
      <Button variant={played ? 'secondary' : 'primary'} size="lg" w="100%" minH="12" mt="3" onClick={onPlay}>
        {t(played ? 'finish.small.again' : 'finish.small.play', { name })}
      </Button>
    </Box>
  )
}
