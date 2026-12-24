import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { useText } from '@/features/sheets/useSheets'
import { RowButton, Small, StationName } from './path.styles'
import { stagePicture } from './pictures'
import { RivalFace } from './RivalFace'
import { StagePicture } from './StagePicture'
import type { Station } from './stations'

export function StationRow({ station, main, onOpen }: { station: Station; main?: string; onOpen: () => void }) {
  const { t } = useTranslation()
  const text = useText()
  const { stage, state, done, total, rivals } = station
  const beaten = rivals.filter(({ win }) => win)
  const status = state === 'known' ? t('path.known') : state === 'done' ? t('path.stationDone') : done ? t('path.chapters', { done, total }) : undefined
  return (
    <RowButton data-far={state === 'ahead' || undefined} onClick={onOpen}>
      <Box _short={{ display: 'none' }}>
        <StagePicture board={stagePicture(stage.id, main)} size={60} sealed={state === 'done'} />
      </Box>
      <styled.span minW="0" _short={{ flex: '1 1 7em' }}>
        <StationName>{text(stage.name)}</StationName>
        {status && <Small>{status}</Small>}
        {beaten.length > 0 && (
          <Small css={{ color: 'success' }}>{beaten.map(({ opponent }) => t('path.beatenShort', { name: text(opponent.name) })).join(' ')}</Small>
        )}
      </styled.span>
      <Flex gap="1.5" role="img" aria-label={`${t('path.rival')}: ${rivals.map(({ opponent }) => text(opponent.name)).join(', ')}`}>
        {rivals.map((rival) => (
          <RivalFace key={rival.opponent.id} rival={rival} />
        ))}
      </Flex>
    </RowButton>
  )
}
