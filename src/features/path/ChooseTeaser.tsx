import { useTranslation } from 'react-i18next'
import { Box, Grid } from 'styled-system/jsx'
import { OPENING_PICKS } from '@/app/modes/welcome/openings'
import { Button } from '@/app/ui/Button'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { StationName } from './path.styles'

export function ChooseTeaser({ onOpen }: { onOpen: () => void }) {
  const { t } = useTranslation()
  return (
    <Box layerStyle="card" p="3" mb="3" border="2px solid {colors.accent}">
      <StationName css={{ fontSize: 'lg' }}>{t('path.choose.title')}</StationName>
      <Grid gridTemplateColumns="repeat(4, minmax(0, 1fr))" gap="2" my="3" aria-hidden="true">
        {OPENING_PICKS.map(({ id, board }) => (
          <MiniBoard key={id} board={board} label="" />
        ))}
      </Grid>
      <Button variant="primary" size="lg" w="100%" minH="12" onClick={onOpen}>
        {t('path.choose.open')}
      </Button>
    </Box>
  )
}
