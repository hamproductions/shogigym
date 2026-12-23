import { useTranslation } from 'react-i18next'
import { TabLabel, panelTabs } from '@/app/panels/panels.styles'
import { Tabs } from '@/app/ui/Tabs'
import { openLearn, useLearnView, type LearnTab } from './learnView'

const TABS: LearnTab[] = ['lessons', 'sheets', 'notebook']

export function LearnTabs({ labelClass }: { labelClass: string }) {
  const { t } = useTranslation()
  const { tab } = useLearnView()
  return (
    <Tabs
      className={panelTabs}
      flex="1"
      minW="0"
      items={TABS.map((id) => ({ id, label: <TabLabel className={labelClass}>{t(`learn.${id}`)}</TabLabel> }))}
      value={tab}
      onChange={(id) => openLearn(id)}
    />
  )
}
