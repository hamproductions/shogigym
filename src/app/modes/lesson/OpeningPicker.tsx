import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SETUPS, courseById, type Course } from '@/utils/model'
import { useRouteParams } from '@/app/hooks/useRouteParams'
import { scrollPanelTop } from '@/app/hooks/useLayout'
import { openingChapter } from '@/app/path'
import type { LessonMode, Level } from '@/app/types'
import { STAGES, pageForMain, strategyPage } from '@/data/curriculum'
import { ChooseOpening } from '@/features/path/ChooseOpening'
import { SetupCard, TutorialCard } from '@/features/path/EntryCards'
import { LadderView } from '@/features/path/LadderView'
import { PathHome } from '@/features/path/PathHome'
import { StageView } from '@/features/path/StageView'
import { UnitView } from '@/features/path/UnitView'
import { useLibrary } from '@/features/path/useLibrary'
import { BackLink } from '@/app/panels/panels.styles'
import { openLibrary, seedLibrary, useLibraryView } from './learnView'
import { CrumbLink } from './lesson.styles'
import { ORIGIN_KEY, RANDOM_KEY, returnToGame, store, stored } from './reading'
import { StrategyPageView } from './StrategyPageView'

const PAGE_FROM_KEY = 'joseki-practice:library-page-from:v1'
const SETUP_FROM_KEY = 'joseki-practice:library-setup-from:v1'

type PickerProps = {
  onOpen: (c: Course, sub: LessonMode, path?: string[]) => void
  level: Level
  setupId: string | null
  setSetupId: (id: string | null) => void
  onPlan: () => void
}

const named = (view: string | null, kind: string) => (view?.startsWith(`${kind}:`) ? view.slice(kind.length + 1) : undefined)

export function OpeningPicker({ onOpen, level, setupId, setSetupId, onPlan }: PickerProps) {
  const { t } = useTranslation()
  const { main: routeMain } = useRouteParams()
  const library = useLibrary()
  const { text, all, entriesOf, unitEntry, tutorialEntry, homeOf } = library
  useState(() => {
    const page = routeMain && pageForMain(routeMain)
    if (page) seedLibrary(`strategy:${page.id}`)
  })
  const view = useLibraryView()
  useEffect(() => {
    scrollPanelTop()
  }, [setupId, view])

  const openPage = (id: string) => (store(PAGE_FROM_KEY, view), openLibrary(`strategy:${id}`))
  const openSetup = (id: string) => (store(SETUP_FROM_KEY, setupId ? null : view), setSetupId(id))
  const openUnit = (unit: string) => entriesOf([unit]).forEach(({ setup }) => openSetup(setup.id))
  const choose = () => (setSetupId(null), openLibrary('choose'))
  const open = (course: Course, mode: LessonMode = 'study', path?: string[]) => (store(RANDOM_KEY, null), onOpen(course, mode, path))
  const labelOf = (at: string | null) => {
    const stage = STAGES.find(({ id }) => id === named(at, 'stage'))
    const page = strategyPage(named(at, 'strategy') ?? '')
    return stage ? text(stage.name) : page ? text(page.name) : at?.startsWith('ladder') ? t('path.ladder.title') : t('path.title')
  }
  const back = (to: string | null, run: () => void = () => openLibrary(to)) => (
    <>
      {backToGame}
      <CrumbLink minH="11" onClick={run}>
        ‹ {labelOf(to)}
      </CrumbLink>
    </>
  )
  const backToGame = !!stored(ORIGIN_KEY) && <BackLink onClick={returnToGame}>‹ {t('review.backToGame')}</BackLink>
  const openLadder = (pieces: number) => openLibrary(`ladder:${pieces}`)

  const entry = all.find(({ setup }) => setup.id === setupId)
  if (entry) {
    const from = stored(SETUP_FROM_KEY) ?? homeOf(entry.setup).view
    return (
      <div key={entry.setup.id}>
        {back(from, () => (setSetupId(null), openLibrary(from)))}
        <UnitView library={library} entry={entry} onOpen={onOpen} onSetup={openSetup} onChoose={choose} />
      </div>
    )
  }

  const page = strategyPage(named(view, 'strategy') ?? '')
  if (page) {
    const from = stored(PAGE_FROM_KEY)
    const home = STAGES.find(({ strategies }) => strategies?.includes(page.id))
    return (
      <div>
        {back(from && !from.startsWith('strategy:') ? from : home ? `stage:${home.id}` : null)}
        <StrategyPageView
          page={page}
          entries={all}
          unitEntry={unitEntry}
          tutorialEntry={tutorialEntry}
          setupCard={(card, index, label) => <SetupCard key={card.setup.id} library={library} entry={card} index={index} label={label} onOpen={openSetup} />}
          tutorialCard={(label, card) => <TutorialCard key={`${card.setup.id}-${label.ja}`} library={library} entry={card} label={label} onOpen={openSetup} />}
          fullName={library.fullName}
          onPlan={onPlan}
          onStudy={open}
          onLadder={openLadder}
          onPractise={(id, lead) => {
            const course = courseById(id)
            if (course) open(course, 'study', lead)
          }}
        />
      </div>
    )
  }

  const stage = STAGES.find(({ id }) => id === named(view, 'stage'))
  const openStage = (id: string) => openLibrary(`stage:${id}`)
  if (stage)
    return (
      <div key={stage.id}>
        {back(null)}
        <StageView
          library={library}
          stage={stage}
          level={level}
          onOpen={open}
          onSetup={openSetup}
          onPage={openPage}
          onStage={openStage}
          onLadder={openLadder}
        />
      </div>
    )

  if (view?.startsWith('ladder')) {
    const rung = named(view, 'ladder')
    return (
      <div>
        {back(null)}
        <LadderView from={rung ? Number(rung) : undefined} onUnit={openUnit} />
      </div>
    )
  }

  if (view === 'choose')
    return (
      <div>
        {back(null)}
        <ChooseOpening
          onPick={(main) => {
            openLibrary(null)
            const next = openingChapter(main)
            if (next) open(next.course)
          }}
        />
      </div>
    )

  return (
    <div>
      {backToGame}
      {SETUPS.length > 0 && (
        <PathHome
          library={library}
          level={level}
          onStudy={open}
          onSetup={openSetup}
          onPage={openPage}
          onStage={({ id }) => openStage(id)}
          onLadder={openLadder}
          onChoose={choose}
        />
      )}
    </div>
  )
}
