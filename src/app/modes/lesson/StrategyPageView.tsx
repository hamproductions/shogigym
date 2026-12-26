import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box } from 'styled-system/jsx'
import { useSettings } from '@/appearance/settings'
import { Button } from '@/app/ui/Button'
import { Tabs } from '@/app/ui/Tabs'
import { useTabPanel } from '@/app/ui/useTabPanel'
import { Muted } from '@/app/panels/panels.styles'
import { mainStrategies } from '@/data/matchups'
import { LadderCard } from '@/features/path/LadderCard'
import { chooseOpening, openingChosen } from '@/features/path/openingChoice'
import type { Course } from '@/utils/model'
import { usePlan } from '@/utils/plans'
import { GamePlan } from './GamePlan'
import { useFinish } from './finish/finishContext'
import { PickerIntro, PickerTitle } from './lesson.styles'
import { PlanBuild } from './strategy/PlanBuild'
import { StrategyLessons, strategyEntries, type StrategyEntries } from './strategy/StrategyLessons'
import { StrategyStart } from './strategy/StrategyStart'

type Props = StrategyEntries & {
  onPractise: (course: string, lead?: string[]) => void
  onStudy: (course: Course) => void
  onLadder: (rung: string) => void
  onPlan: () => void
}

type Tab = 'plan' | 'shape' | 'lessons'

export function StrategyPageView({ onPractise, onStudy, onLadder, onPlan, ...entries }: Props) {
  const { t } = useTranslation()
  const { page } = entries
  const { lang, mainStrategy } = useSettings()
  const ja = lang === 'ja'
  const { level } = useFinish()
  const plan = usePlan(page.id)
  const [tab, setTab] = useState<Tab>('plan')
  const panel = useTabPanel(tab)
  useEffect(() => {
    if (plan) onPlan()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan])
  const choosable = page.mains.flatMap((id) => mainStrategies().find((strategy) => strategy.id === id) ?? [])[0]
  const chosen = page.mains.includes(mainStrategy) && openingChosen(level)
  const count = Object.values(strategyEntries(entries)).reduce((sum, group) => sum + group.length, 0)
  const tabs: { id: Tab; label: string }[] = [
    { id: 'plan', label: t('flow.plan') },
    { id: 'shape', label: t('mine.shape') },
    { id: 'lessons', label: `${t('mine.lessons')} ${count}` },
  ]
  return (
    <>
      <PickerTitle>{ja ? page.name.ja : page.name.en}</PickerTitle>
      <PickerIntro data-spaced>{ja ? page.about.ja : page.about.en}</PickerIntro>
      {chosen && <Muted m="{spacing.2} 0 0">✓ {t('picker.yourMainStrategy')}</Muted>}
      <StrategyStart page={page} plan={plan} onStudy={onStudy} />
      {!chosen && choosable && (
        <Button variant="ghost" minH="11" mt="1" onClick={() => chooseOpening(choosable.id)}>
          {t('mine.choose', { name: ja ? choosable.ja : choosable.en })}
        </Button>
      )}
      {page.id === 'handicap' && (
        <Box mt="3">
          <LadderCard onOpen={onLadder} />
        </Box>
      )}
      {plan ? (
        <>
          <Tabs panelId={panel.id} mt="4" items={tabs} value={tab} onChange={setTab} />
          <Box {...panel}>
            {tab === 'plan' && <GamePlan plan={plan} onPractise={onPractise} />}
            {tab === 'shape' && <PlanBuild plan={plan} />}
            {tab === 'lessons' && <StrategyLessons {...entries} />}
          </Box>
        </>
      ) : (
        <StrategyLessons {...entries} />
      )}
    </>
  )
}
