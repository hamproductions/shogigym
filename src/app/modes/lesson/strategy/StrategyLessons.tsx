import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useSettings } from '@/appearance/settings'
import { SubHeading } from '@/app/panels/panels.styles'
import { pageForSetup, type StrategyPage } from '@/data/curriculum'
import { TUTORIALS, type Tutorial } from '@/data/tutorials'
import type { Text } from '@/data/strategies'
import { Folded } from '@/features/path/Folded'
import type { Entry } from '@/features/path/useLibrary'
import type { Setup } from '@/utils/model'

export type StrategyEntries = {
  page: StrategyPage
  entries: Entry[]
  unitEntry: (unit: string) => Entry | undefined
  tutorialEntry: (tutorial: Tutorial) => Entry | undefined
  setupCard: (entry: Entry, index?: number, label?: string) => ReactNode
  tutorialCard: (label: Text, entry: Entry) => ReactNode
  fullName: (setup: Setup) => string
}

/** What a strategy page offers, sorted by what it is for. */
export function strategyEntries({ page, entries, unitEntry, tutorialEntry }: Pick<StrategyEntries, 'page' | 'entries' | 'unitEntry' | 'tutorialEntry'>) {
  const own = (page.played ?? []).flatMap((unit) => unitEntry(unit) ?? [])
  const tutorials = TUTORIALS.filter((tut) => tut.page === page.id && !page.played?.includes(tut.unit ?? '')).flatMap((tut) => {
    const entry = tutorialEntry(tut)
    return entry ? [{ tut, entry }] : []
  })
  const taught = new Set([...(page.played ?? []), ...tutorials.map(({ tut }) => tut.unit)])
  const lessons = page.units.filter((unit) => !taught.has(unit)).flatMap((unit) => unitEntry(unit) ?? [])
  const played = entries.filter((g) => !g.setup.path && !g.setup.technique)
  const drills = played.filter((g) => g.setup.main && pageForSetup(g.setup)?.id === page.id && !tutorials.some(({ entry }) => entry.setup.id === g.setup.id))
  const against = played.filter((g) => g.setup.vs && page.mains.includes(g.setup.vs) && !drills.includes(g))
  const isOwn = (g: Entry) => !!page.played && !!g.setup.main && page.mains.includes(g.setup.main)
  return { own: [...own, ...drills.filter(isOwn)], tutorials, lessons, drills: drills.filter((g) => !isOwn(g)), against }
}

export function StrategyLessons(props: StrategyEntries) {
  const { page, setupCard, tutorialCard, fullName } = props
  const { t } = useTranslation()
  const ja = useSettings().lang === 'ja'
  const { own, tutorials, lessons, drills, against } = strategyEntries(props)
  const drillLabel = (entry: Entry) => (page.mains.length > 1 ? fullName(entry.setup) : undefined)
  return (
    <>
      {own.length > 0 && (
        <>
          <SubHeading data-spaced>{t('mine.playIt')}</SubHeading>
          {own.map((entry) => setupCard(entry, undefined, entry.setup.path ? undefined : fullName(entry.setup)))}
        </>
      )}
      {tutorials.length > 0 && (
        <>
          <SubHeading data-spaced>{own.length > 0 ? t('mine.faceIt') : t('mine.first')}</SubHeading>
          {tutorials.map(({ tut, entry }) => tutorialCard(tut.name, entry))}
        </>
      )}
      {lessons.length > 0 && (
        <>
          <SubHeading data-spaced>{ja ? 'さらに深く' : 'Going further'}</SubHeading>
          {lessons.map((entry, index) => setupCard(entry, index))}
        </>
      )}
      {drills.length > 0 && (
        <Folded label={t('mine.drills', { count: drills.length })}>{() => drills.map((entry) => setupCard(entry, undefined, drillLabel(entry)))}</Folded>
      )}
      {against.length > 0 && (
        <Folded label={ja ? `${page.name.ja}と戦う側の定跡（${against.length}）` : `Lines for the side facing ${page.name.en} (${against.length})`}>
          {() => against.map((entry) => setupCard(entry, undefined, fullName(entry.setup)))}
        </Folded>
      )}
    </>
  )
}
