import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { useSettings } from '@/appearance/settings'
import { LibEn, LibJa, NextCard, SetupGo } from '@/app/modes/lesson/lesson.styles'
import { mustChooseOpening, nextChapter, nextOpening } from '@/app/path'
import type { Level } from '@/app/types'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { SubHeading } from '@/app/panels/panels.styles'
import { STRATEGY_PAGES, pageForMain, type Stage, type StrategyPage } from '@/data/curriculum'
import type { Course } from '@/utils/model'
import { ChooseTeaser } from './ChooseTeaser'
import { PageCard } from './EntryCards'
import { openingChosen } from './openingChoice'
import { lower } from './names'
import { PathMap } from './PathMap'
import { SearchField, SearchResults } from './SearchResults'
import { stationsOf } from './stations'
import type { Library } from './useLibrary'

type PathHomeProps = {
  library: Library
  level: Level
  onStudy: (course: Course) => void
  onSetup: (id: string) => void
  onPage: (id: string) => void
  onStage: (stage: Stage) => void
  onLadder: (rung: string) => void
  onChoose: () => void
}

function Credits() {
  const { t } = useTranslation()
  return (
    <styled.details data-spaced mt="4" color="fg.muted" fontSize="xs">
      <styled.summary minH="11" alignContent="center" cursor="pointer">
        {t('picker.shogilabCreditsAndLicences')}
      </styled.summary>
      <styled.p m="{spacing.1.5} 0 0">{t('picker.engineYaneuraouWasmBuildBy')}</styled.p>
      <styled.p m="{spacing.1.5} 0 0">{t('picker.charactersCredit')}</styled.p>
    </styled.details>
  )
}

export function PathHome({ library, level, onStudy, onSetup, onPage, onStage, onLadder, onChoose }: PathHomeProps) {
  const { t } = useTranslation()
  const { mainStrategy } = useSettings()
  const { ja, name, chapterName, finished } = library
  const [query, setQuery] = useState('')
  const asked = lower(query.trim())
  const next = nextChapter(level, mainStrategy, finished)
  const opening = nextOpening(level, mainStrategy, finished)
  const main = openingChosen(level, finished) ? mainStrategy : undefined
  const wings: { id: StrategyPage['wing']; name: string }[] = [
    { id: 'ibisha', name: ja ? '居飛車' : 'Static Rook' },
    { id: 'furibisha', name: ja ? '振り飛車' : 'Ranging Rook' },
    { id: 'both', name: ja ? '奇襲・駒落ち' : 'Surprise openings and handicaps' },
  ]
  const chart = main && pageForMain(main)
  const openingCard = (
    <>
      {opening && (
        <NextCard mt="2" css={{ borderColor: 'border.strong' }} onClick={() => onStudy(opening.course)}>
          <LibEn>
            {t('picker.yourOpening')} · <Marks>{name(opening.setup)}</Marks>
          </LibEn>
          <LibJa>
            <Marks>{chapterName(opening.course, opening.setup)}</Marks>
          </LibJa>
          <SetupGo aria-hidden="true">›</SetupGo>
        </NextCard>
      )}
      {chart && (
        <Button variant="ghost" minH="11" mt="1" onClick={() => onPage(chart.id)}>
          {t('mine.chart', { name: ja ? chart.name.ja : chart.name.en })} ›
        </Button>
      )}
    </>
  )
  const search = <SearchField library={library} value={query} onChange={setQuery} />
  const path = !asked && (
    <>
      {mustChooseOpening(level, finished) && <ChooseTeaser onOpen={onChoose} />}
      <PathMap
        stations={stationsOf(level, main, finished)}
        main={main}
        lesson={next && { unit: name(next.setup), title: chapterName(next.course, next.setup) }}
        beside={openingCard}
        onContinue={() => next && onStudy(next.course)}
        onStage={onStage}
        onLadder={onLadder}
      />
    </>
  )
  return (
    <>
      {path}
      {search}
      {asked ? (
        <SearchResults library={library} query={asked} onSetup={onSetup} onPage={onPage} />
      ) : (
        <>
          <SubHeading data-spaced>{ja ? '戦法から探す' : 'Browse by strategy'}</SubHeading>
          {wings.map(({ id, name }) => {
            const pages = STRATEGY_PAGES.filter((page) => page.wing === id)
            return (
              <styled.details key={id} name="strategies" borderBottom="1px solid {colors.border}">
                <styled.summary aria-label={t('path.strategyGroup', { name, count: pages.length })} minH="11" py="2.5" cursor="pointer" fontWeight="bold">
                  {name}
                  <styled.span ml="2" color="fg.muted" fontSize="sm" fontWeight="regular">
                    {pages.length}
                  </styled.span>
                </styled.summary>
                {pages.map((page) => (
                  <PageCard key={page.id} library={library} page={page} onOpen={onPage} />
                ))}
              </styled.details>
            )
          })}
        </>
      )}
      <Credits />
    </>
  )
}
