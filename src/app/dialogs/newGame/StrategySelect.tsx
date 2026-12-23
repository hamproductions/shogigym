import { createListCollection } from '@ark-ui/react/collection'
import { useTranslation } from 'react-i18next'
import { Select } from '@/components/ui'
import { SettingRow } from '@/app/ui/Segmented'
import { FAMILIES, STRATEGIES } from '@/data/strategies'
import { aiStrategyId, hasStrategyCourses } from '@/utils/book'
import { otherSide } from '@/utils/shogi'
import type { PickSide } from '../NewGameDialog'

const NO_STRATEGY = 'none'

export function StrategySelect({ side, value, onChange }: { side: PickSide; value: string; onChange: (id: string) => void }) {
  const { t, i18n } = useTranslation()
  const ja = i18n.language === 'ja'
  const groups = Object.entries(FAMILIES).flatMap(([family, label]) => {
    const options = STRATEGIES.filter(
      (x) =>
        x.family === family &&
        (side === 'random' ? hasStrategyCourses(x.id, 'sente') || hasStrategyCourses(x.id, 'gote') : hasStrategyCourses(x.id, otherSide(side))),
    )
    return options.length
      ? [
          {
            family,
            label: `${t(options[0].side === 'ibisha' ? 'strategy.ibisha' : 'strategy.furibisha')} · ${ja ? label.ja : label.en}`,
            items: options.map((x) => ({ value: x.id, label: ja ? x.ja : `${x.en} ${x.ja}` })),
          },
        ]
      : []
  })
  const loose = [
    { value: 'random', label: t('app.randomStrategy') },
    { value: NO_STRATEGY, label: t('app.noStrategy') },
  ]
  const strategies = createListCollection({ items: [...loose, ...groups.flatMap((g) => g.items)] })
  return (
    <SettingRow alignTop label={t('newGame.strategy')}>
      <Select.Root
        collection={strategies}
        value={[aiStrategyId(value) || NO_STRATEGY]}
        positioning={{ strategy: 'fixed' }}
        onValueChange={({ value: [id] }) => onChange(id === NO_STRATEGY ? '' : id)}
      >
        <Select.Control>
          <Select.Trigger aria-label={t('newGame.strategy')}>
            <Select.ValueText />
            <Select.Indicator />
          </Select.Trigger>
        </Select.Control>
        <Select.Positioner>
          <Select.Content>
            {loose.map((item) => (
              <Select.Item key={item.value} item={item}>
                <Select.ItemText>{item.label}</Select.ItemText>
                <Select.ItemIndicator />
              </Select.Item>
            ))}
            {groups.map((group) => (
              <Select.ItemGroup key={group.family}>
                <Select.ItemGroupLabel>{group.label}</Select.ItemGroupLabel>
                {group.items.map((item) => (
                  <Select.Item key={item.value} item={item}>
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.ItemGroup>
            ))}
          </Select.Content>
        </Select.Positioner>
        <Select.HiddenSelect />
      </Select.Root>
    </SettingRow>
  )
}
