import { useTranslation } from 'react-i18next'
import { Box, Flex, Grid } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { useText } from '@/features/sheets/useSheets'
import { Small, StationName } from './path.styles'
import { stagePicture } from './pictures'
import { StagePicture } from './StagePicture'
import type { Station } from './stations'
import { Trail } from './Trail'

type CurrentStationProps = { station: Station; main?: string; lesson?: { unit: string; title: string }; onContinue: () => void; onStage: () => void }

export function CurrentStation({ station, main, lesson, onContinue, onStage }: CurrentStationProps) {
  const { t } = useTranslation()
  const text = useText()
  const { stage, done } = station
  return (
    <Box layerStyle="card" p="3" border="2px solid {colors.accent}" aria-current="step">
      <Grid gridTemplateColumns="auto minmax(0, 1fr)" gap="3" alignItems="center" _short={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>
        <Box _short={{ display: 'none' }}>
          <StagePicture board={stagePicture(stage.id, main)} size={104} />
        </Box>
        <Flex direction="column" gap="2" minW="0">
          <StationName css={{ fontSize: 'lg' }}>{text(stage.name)}</StationName>
          <Trail station={station} />
        </Flex>
      </Grid>
      {lesson && (
        <Button variant="primary" size="lg" w="100%" h="auto" minH="12" py="2" mt="3" flexDirection="column" gap="0" whiteSpace="normal" onClick={onContinue}>
          <span>{t(done ? 'path.continue' : 'path.start')}</span>
          <Small as="span" css={{ color: 'inherit', fontWeight: 'regular' }}>
            <Marks>{lesson.title}</Marks>
          </Small>
        </Button>
      )}
      <Button variant="icon" w="100%" minH="11" mt="1" onClick={onStage}>
        {t('path.stageLessons')} ›
      </Button>
    </Box>
  )
}
