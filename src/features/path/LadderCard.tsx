import { useTranslation } from 'react-i18next'
import { Box } from 'styled-system/jsx'
import { Small, StationName } from './path.styles'
import { Rungs } from './Rungs'
import { useLadder } from './useLadder'

export function LadderCard({ onOpen }: { onOpen: (pieces: number) => void }) {
  const { t } = useTranslation()
  const wins = useLadder()
  return (
    <Box layerStyle="card" as="section" p="3" aria-label={t('path.ladder.title')}>
      <StationName>{t('path.ladder.title')}</StationName>
      <Small css={{ mb: '1' }}>{t('path.ladder.about')}</Small>
      <Rungs wins={wins} onChoose={onOpen} />
    </Box>
  )
}
