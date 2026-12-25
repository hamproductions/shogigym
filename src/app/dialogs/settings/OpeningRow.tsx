import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useSettings } from '@/appearance/settings'
import type { Level } from '@/app/types'
import { SettingRow } from '@/app/ui/Segmented'
import { Select } from '@/app/ui/Select'
import { mainStrategies } from '@/data/matchups'
import { type Wing } from '@/data/strategies'
import { chooseOpening, openingChosen } from '@/features/path/openingChoice'

const WINGS: { wing: Wing; label: string }[] = [
  { wing: 'furibisha', label: 'welcome.ranging' },
  { wing: 'ibisha', label: 'welcome.static' },
]

export function OpeningRow({ level }: { level: Level }) {
  const { t } = useTranslation()
  const { lang, mainStrategy } = useSettings()
  const chosen = openingChosen(level)
  const options = useMemo(() => (chosen ? [] : [{ value: '', label: t('mine.notChosen') }]), [chosen, t])
  const groups = useMemo(
    () =>
      WINGS.map(({ wing, label }) => ({
        label: t(label),
        options: mainStrategies()
          .filter(({ side }) => side === wing)
          .map((strategy) => ({ value: strategy.id, label: lang === 'ja' ? strategy.ja : strategy.en })),
      })),
    [lang, t],
  )
  return (
    <SettingRow label={t('picker.yourOpening')}>
      <Select label={t('picker.yourOpening')} value={chosen ? mainStrategy : ''} options={options} groups={groups} onChange={(id) => id && chooseOpening(id)} />
    </SettingRow>
  )
}
