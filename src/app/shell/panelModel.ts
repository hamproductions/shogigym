import type { Dispatch, SetStateAction } from 'react'
import type { TFunction } from 'i18next'
import type { useFlowLanes } from '@/app/hooks/useFlowLanes'
import { keepMistakes } from '@/utils/mistakes'
import { ORIGIN_KEY, store } from '@/app/modes/lesson/reading'
import { isGameMode, type Confirm, type Mode, type Tab } from '@/app/types'
import type { PanelModel } from '@/app/panels/PanelBody'
import type { CandidateMoves } from '@/app/hooks/useCandidateMoves'
import type { Coach } from '@/app/hooks/useCoach'
import type { ThinkingRun } from '@/features/think-with-me/useThinking'
import type { BookMove, BookHit } from '@/utils/book'
import type { AppModes } from './useModes'

type PanelModelInput = {
  mode: Mode
  modes: AppModes
  thinking: ThinkingRun
  candidateMoves: CandidateMoves
  says: Coach
  flow: ReturnType<typeof useFlowLanes>
  spoilerFree: boolean
  bookHere: BookMove[]
  bookLast: BookHit | null
  ratingPaused: boolean
  setRatingPaused: Dispatch<SetStateAction<boolean>>
  setConfirm: (confirm: Confirm | null) => void
  setReport: (open: boolean) => void
  setTab: (tab: Tab) => void
  goBack: () => void
  playAi: () => void
  t: TFunction
}

export function panelModel({
  mode,
  modes,
  thinking,
  candidateMoves,
  says,
  flow,
  spoilerFree,
  bookHere,
  bookLast,
  ratingPaused,
  setRatingPaused,
  setConfirm,
  setReport,
  setTab,
  goBack,
  playAi,
  t,
}: PanelModelInput): PanelModel {
  const { levels, mistakes, evaluation, insights, reviewFlow, rating, learn, training, opponent, enterMode } = modes
  const { lesson, drill, tsume, tesuji, recall, mateRound, spar, watch, analyze } = modes
  return {
    rating,
    ratingPaused,
    onToggleRating: () => setRatingPaused((paused) => !paused),
    lesson,
    drill,
    tsume,
    tesuji,
    recall,
    mateRound,
    thinking,
    learn,
    onSheet: learn.onSheet,
    nextStep:
      training.active === 'review' && training.upcoming
        ? { label: t('today.nextStep', { step: t(`today.${training.upcoming}`) }), run: training.advance }
        : undefined,
    spar,
    watch,
    analyze,
    mistakes,
    evaluation,
    candidateMoves,
    insights,
    flow: reviewFlow,
    coach: says,
    level: levels.level,
    reply: opponent.reply,
    spoilerFree: spoilerFree || lesson.questionOpen,
    bookHere,
    bookLast,
    lanes: flow.lanes,
    lanesSfen: flow.lanesSfen,
    onHoverLane: flow.setHoverLane,
    onBack: goBack,
    onPlayAi: playAi,
    backToGames: modes.gameList.exploring ? modes.gameList.back : undefined,
    setConfirm,
    onReportRoute: (route) => {
      const from = mode
      enterMode(route)
      store(ORIGIN_KEY, from)
      if (route === 'tesuji') tesuji.start('両取り')
    },
    onReportExpand: () => setReport(true),
    onReportPractice: (items) => enterMode('drill', analyze.owns(items) ? keepMistakes(items) : items),
    onReturnTo: (m) => (enterMode(m), setTab(isGameMode(m) ? 'report' : 'coach')),
    onReportCourse: (target) => {
      const from = mode
      enterMode('lesson')
      void lesson.open(target, 'study')
      store(ORIGIN_KEY, from)
    },
    onReportLesson: (id) => {
      const from = mode
      enterMode('lesson')
      lesson.setPickerSetup(`lesson-${id}`)
      store(ORIGIN_KEY, from)
    },
  }
}
