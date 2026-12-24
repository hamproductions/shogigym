import { useTranslation } from 'react-i18next'
import { Flex, styled } from 'styled-system/jsx'
import { KomaFace } from '@/app/ui/KomaFace'
import { Button } from '@/app/ui/Button'
import type { Opponent } from '@/data/opponents'
import { useText } from '@/features/sheets/useSheets'
import { rivalGame } from './games'
import { StationName } from './path.styles'
import { usePathGame } from './usePathGame'

export function RivalCall({ opponent }: { opponent: Opponent }) {
  const { t } = useTranslation()
  const text = useText()
  const play = usePathGame()(rivalGame(opponent))
  const name = text(opponent.name)
  if (!play) return null
  return (
    <Flex align="center" gap="3" mt="2" p="2" pl="3" borderRadius="lg" bg="accent.soft" _short={{ flexWrap: 'wrap', gap: '2', pl: '2' }}>
      <KomaFace mark={opponent.mark} size={40} />
      <styled.span flex="1" minW="0">
        <StationName>{t('path.ready', { name })}</StationName>
      </styled.span>
      <Button minH="11" flex="none" _short={{ flex: '1 1 100%' }} aria-label={t('path.play', { name })} onClick={play}>
        {t('path.playNow')}
      </Button>
    </Flex>
  )
}
