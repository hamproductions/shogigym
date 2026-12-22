import { useEffect, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { setSettings, useSettings } from '@/appearance/settings'
import { Button } from '@/app/ui/Button'
import { Muted, SubHeading } from '@/app/panels/panels.styles'
import { TUTORIALS, type StrategyPage, type Tutorial } from '@/data/curriculum'
import { mainStrategies } from '@/data/strategies'
import type { Course, Setup } from '@/utils/model'
import { usePlan } from '@/utils/plans'
import { GamePlan } from './GamePlan'
import { PickerIntro, PickerTitle } from './lesson.styles'

export type Entry = { setup: Setup; courses: Course[] }

type Props = {
  page: StrategyPage
  entries: Entry[]
  unitEntry: (unit: string) => Entry | undefined
  tutorialEntry: (tutorial: Tutorial) => Entry | undefined
  setupCard: (entry: Entry, index?: number, label?: string) => ReactNode
  tutorialCard: (label: { ja: string; en: string }, entry: Entry) => ReactNode
  fullName: (setup: Setup) => string
  onPractise: (course: string, lead?: string[]) => void
  onPlan: () => void
}

function Folded({ label, children }: { label: string; children: ReactNode }) {
  return (
    <styled.details data-spaced mt="3">
      <styled.summary cursor="pointer" py="2" color="fg.muted" fontSize="sm" fontWeight="medium">
        {label}
      </styled.summary>
      {children}
    </styled.details>
  )
}

export function StrategyPageView({ page, entries, unitEntry, tutorialEntry, setupCard, tutorialCard, fullName, onPractise, onPlan }: Props) {
  const { t } = useTranslation()
  const { lang, mainStrategy } = useSettings()
  const ja = lang === 'ja'
  const plan = usePlan(page.id)
  useEffect(() => {
    if (plan) onPlan()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan])
  const tutorials = TUTORIALS.filter((tut) => tut.page === page.id).flatMap((tut) => {
    const entry = tutorialEntry(tut)
    return entry ? [{ tut, entry }] : []
  })
  const taught = new Set(tutorials.map(({ tut }) => tut.unit))
  const lessons = page.units.filter((unit) => !taught.has(unit)).flatMap((unit) => unitEntry(unit) ?? [])
  const played = entries.filter((g) => !g.setup.path && !g.setup.technique)
  const drills = played.filter((g) => g.setup.main && page.mains.includes(g.setup.main) && !tutorials.some(({ entry }) => entry.setup.id === g.setup.id))
  const against = played.filter((g) => g.setup.vs && page.mains.includes(g.setup.vs) && !drills.includes(g))
  const choosable = page.mains.find((id) => mainStrategies().some((strategy) => strategy.id === id))
  const lessonCards = lessons.map((entry, index) => setupCard(entry, index))
  const drillCards = drills.map((entry) => setupCard(entry, undefined, page.mains.length > 1 ? fullName(entry.setup) : undefined))
  return (
    <>
      <PickerTitle>{ja ? page.name.ja : page.name.en}</PickerTitle>
      <PickerIntro data-spaced>{ja ? page.about.ja : page.about.en}</PickerIntro>
      {page.mains.includes(mainStrategy) ? (
        <Muted m="{spacing.3} 0 0">✓ {t('picker.yourMainStrategy')}</Muted>
      ) : (
        choosable && (
          <Button mt="3" onClick={() => setSettings({ mainStrategy: choosable })}>
            {t('picker.makeMainStrategy')}
          </Button>
        )
      )}
      {plan && <GamePlan plan={plan} onPractise={onPractise} />}
      {tutorials.length > 0 && (
        <>
          <SubHeading data-spaced>{ja ? '戦法ごとの入門' : 'Tutorial for each strategy'}</SubHeading>
          {tutorials.map(({ tut, entry }) => tutorialCard(tut.name, entry))}
        </>
      )}
      {lessons.length > 0 &&
        (plan ? (
          <Folded label={ja ? `さらに深く（${lessons.length}）` : `Going further (${lessons.length})`}>{lessonCards}</Folded>
        ) : (
          <>
            <SubHeading data-spaced>{ja ? 'さらに深く' : 'Going further'}</SubHeading>
            {lessonCards}
          </>
        ))}
      {drills.length > 0 &&
        (plan ? (
          <Folded label={ja ? `相手の戦法別の定跡（${drills.length}）` : `Lines by opponent (${drills.length})`}>{drillCards}</Folded>
        ) : (
          <>
            <SubHeading data-spaced>{ja ? '定跡を手で覚える（相手の戦法別）' : 'Drill the lines, by opponent'}</SubHeading>
            {drillCards}
          </>
        ))}
      {against.length > 0 && (
        <Folded label={ja ? `${page.name.ja}と戦う側の定跡（${against.length}）` : `Lines for the side facing ${page.name.en} (${against.length})`}>
          {against.map((entry) => setupCard(entry, undefined, fullName(entry.setup)))}
        </Folded>
      )}
    </>
  )
}
