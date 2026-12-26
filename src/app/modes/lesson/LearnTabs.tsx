import { useTranslation } from 'react-i18next'
import { TabLabel, panelTabs } from '@/app/panels/panels.styles'
import { Tabs } from '@/app/ui/Tabs'
import { openLearn, type LearnTab } from './learnView'

const TABS: LearnTab[] = ['lessons', 'sheets', 'notebook']

export function LearnTabs({ panelId, value, labelClass }: { panelId: string; value: LearnTab; labelClass: string }) {
  const { t } = useTranslation()
  return (
    <Tabs
      panelId={panelId}
      className={panelTabs}
      flex="1"
      minW="0"
      items={TABS.map((id) => ({ id, label: <TabLabel className={labelClass}>{t(`learn.${id}`)}</TabLabel> }))}
      value={value}
      onChange={(id) => openLearn(id)}
    />
  )
}
