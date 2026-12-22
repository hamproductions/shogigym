import { createListCollection } from '@ark-ui/react/collection'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FAMILIES, STRATEGIES } from '@/data/strategies'
import { otherSide, type Side } from '@/utils/shogi'
import { aiStrategyId, hasStrategyCourses } from '@/utils/book'
import {
  STRENGTH,
  TIME_CONTROLS,
  defaultSparCoach,
  setSettings,
  useSettings,
  type AiStrength,
  type SparCoach,
  type SparGame,
  type TimeControl,
} from '@/appearance/settings'
import { styled, Wrap } from 'styled-system/jsx'
import { Select } from '@/components/ui'
import { Button } from '@/app/ui/Button'
import { Dialog } from '@/app/ui/Dialog'
import { SegmentedField, SettingRow } from '@/app/ui/Segmented'
import { EngineModels } from '@/app/EngineModels'

const NO_STRATEGY = 'none'

const CLOCK_ORDER: TimeControl[] = ['none', '10s', '3m', '5m5s', '10m', '10m30s', '30m60s']

export type PickSide = Side | 'random'

export function NewGameDialog({
  side,
  preset,
  onClose,
  onStart,
}: {
  side: Side
  preset?: Partial<SparGame>
  onClose: () => void
  onStart: (side: Side, isRandom?: boolean) => void
}) {
  const { t } = useTranslation()
  const st = useSettings()
  const [pick, setPick] = useState<PickSide>(side)
  const [draft, setDraft] = useState(() => ({
    opponent: preset?.opponent ?? st.opponent,
    enginePlaying: st.enginePlaying ?? st.engine,
    timeControl: preset?.timeControl ?? st.timeControl,
    aiStrategy: preset?.aiStrategy ?? st.aiStrategy,
    sparCoach: preset?.coach ?? st.sparCoach,
  }))
  const ja = st.lang === 'ja'
  const start = () => {
    setSettings({ ...draft, enginePlaying: draft.enginePlaying === st.engine ? null : draft.enginePlaying })
    onStart(pick === 'random' ? side : pick, pick === 'random')
  }
  const groups = Object.entries(FAMILIES).flatMap(([family, label]) => {
    const options = STRATEGIES.filter(
      (x) =>
        x.family === family &&
        (pick === 'random' ? hasStrategyCourses(x.id, 'sente') || hasStrategyCourses(x.id, 'gote') : hasStrategyCourses(x.id, otherSide(pick))),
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
    <Dialog label={t('newGame.title')} w="min(560px, 100%)" onBackdrop={onClose}>
      <styled.h2 mb="2">{t('newGame.title')}</styled.h2>
      <SegmentedField
        alignTop
        label={t('newGame.side')}
        value={pick}
        options={[
          { v: 'sente', t: t('app.playSente') },
          { v: 'gote', t: t('app.playGote') },
          { v: 'random', t: ja ? 'ランダム' : 'Random' },
        ]}
        onChange={(v) => setPick(v as PickSide)}
      />
      <SegmentedField<AiStrength>
        alignTop
        label={t('newGame.strength')}
        value={draft.opponent}
        options={(Object.keys(STRENGTH) as AiStrength[]).map((k) => ({ v: k, t: STRENGTH[k].label }))}
        onChange={(k) => setDraft((d) => ({ ...d, opponent: k }))}
      />
      <EngineModels purpose="playing" value={draft.enginePlaying} onChange={(enginePlaying) => setDraft((d) => ({ ...d, enginePlaying }))} />
      <SegmentedField<TimeControl>
        alignTop
        label={t('newGame.clock')}
        value={draft.timeControl}
        options={CLOCK_ORDER.map((k) => ({ v: k, t: TIME_CONTROLS[k].label, title: TIME_CONTROLS[k].hint }))}
        onChange={(k) => setDraft((d) => ({ ...d, timeControl: k }))}
      />
      <SegmentedField<SparCoach>
        alignTop
        label={t('newGame.coach')}
        value={draft.sparCoach ?? defaultSparCoach(draft.timeControl)}
        options={[
          { v: 'live', t: t('newGame.coachLive') },
          { v: 'after', t: t('newGame.coachAfter') },
        ]}
        onChange={(k) => setDraft((d) => ({ ...d, sparCoach: k }))}
      />
      <SettingRow alignTop label={t('newGame.strategy')}>
        <Select.Root
          collection={strategies}
          value={[aiStrategyId(draft.aiStrategy) || NO_STRATEGY]}
          positioning={{ strategy: 'fixed' }}
          onValueChange={({ value }) => setDraft((d) => ({ ...d, aiStrategy: value[0] === NO_STRATEGY ? '' : value[0] }))}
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
      <Wrap gap="2" align="center" justify="flex-end" mt="4">
        <Button onClick={onClose}>{t('app.cancel')}</Button>
        <Button variant="primary" onClick={start}>
          {t('newGame.start')}
        </Button>
      </Wrap>
    </Dialog>
  )
}
