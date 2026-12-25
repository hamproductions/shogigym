import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Flex } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Select } from '@/app/ui/Select'
import { useSettings } from '@/appearance/settings'
import { mainStrategies } from '@/data/matchups'
import { strategyById, type Wing } from '@/data/strategies'
import { chooseOpening } from '@/features/path/openingChoice'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { OpeningButton, OpeningGrid, OpeningName, OpeningText, Recommended, touchSize } from './card.styles'
import { OPENING_PICKS, RECOMMENDED } from './openings'

const WINGS: { wing: Wing; label: 'ranging' | 'static' }[] = [
  { wing: 'furibisha', label: 'ranging' },
  { wing: 'ibisha', label: 'static' },
]

export function OpeningChoice({ onPick }: { onPick: (main: string) => void }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const [other, setOther] = useState('')
  const nameOf = (id: string) => {
    const strategy = strategyById(id)
    return strategy ? (lang === 'ja' ? strategy.ja : strategy.en) : id
  }
  const pick = (id: string) => {
    chooseOpening(id)
    onPick(id)
  }
  const placeholder = t('welcome.other')
  const options = useMemo(() => [{ value: '', label: placeholder }], [placeholder])
  const groups = useMemo(() => {
    const pictured = new Set(OPENING_PICKS.map((entry) => entry.id))
    const rest = mainStrategies().filter((strategy) => !pictured.has(strategy.id))
    return WINGS.map(({ wing, label }) => ({
      label: t(`welcome.${label}`),
      options: rest.filter((strategy) => strategy.side === wing).map((strategy) => ({ value: strategy.id, label: lang === 'ja' ? strategy.ja : strategy.en })),
    }))
  }, [lang, t])
  return (
    <>
      <OpeningGrid>
        {OPENING_PICKS.map(({ id, text, board }) => (
          <OpeningButton key={id} onClick={() => pick(id)}>
            {id === RECOMMENDED && <Recommended>{t('welcome.recommended')}</Recommended>}
            <MiniBoard board={board} label={t('welcome.pictureOf', { name: nameOf(id) })} />
            <OpeningName>{nameOf(id)}</OpeningName>
            <OpeningText>{t(`welcome.${text}`)}</OpeningText>
          </OpeningButton>
        ))}
      </OpeningGrid>
      <Button minH="11" w="100%" onClick={() => pick(RECOMMENDED)}>
        {t('welcome.unsure')}
      </Button>
      <OpeningText>{t('welcome.unsureHelp', { name: nameOf(RECOMMENDED) })}</OpeningText>
      <Flex gap="2" align="center" wrap="wrap">
        <Box flex="1" minW="160px">
          <Select className={touchSize} label={placeholder} value={other} options={options} groups={groups} onChange={setOther} />
        </Box>
        {other && (
          <Button variant="primary" minH="11" onClick={() => pick(other)}>
            {t('welcome.startWith', { name: nameOf(other) })}
          </Button>
        )}
      </Flex>
      <OpeningText>{t('welcome.later')}</OpeningText>
    </>
  )
}
