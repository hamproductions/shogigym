import { useTranslation } from 'react-i18next'
import { Box, Flex } from 'styled-system/jsx'
import { useText } from '@/features/sheets/useSheets'
import { Small, Track, Walked } from './path.styles'
import { RivalFace } from './RivalFace'
import type { Station } from './stations'

export function Trail({ station }: { station: Station }) {
  const { t } = useTranslation()
  const text = useText()
  const { units, done, total, undecided } = station
  const rival = station.rivals.find(({ win }) => !win) ?? station.rivals[0]
  const left = units.filter((unit) => unit.done < unit.total).length + Number(undecided)
  if (!total) return null
  return (
    <Box>
      <Flex align="center" gap="1" role="img" aria-label={t('path.chapters', { done, total })}>
        {units.map((unit) => (
          <Track key={unit.unit}>
            <Walked style={{ width: `${unit.total ? (unit.done / unit.total) * 100 : 0}%` }} />
          </Track>
        ))}
        {undecided && <Track />}
        <Box ml="1">
          <RivalFace rival={rival} />
        </Box>
      </Flex>
      {left > 0 && <Small>{t('path.left', { count: left, name: text(rival.opponent.name) })}</Small>}
    </Box>
  )
}
