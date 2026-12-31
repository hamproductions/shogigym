import { useEffect } from 'react'
import { useLocation } from 'react-router'
import type { TFunction } from 'i18next'
import { courseById } from '@/utils/model'
import { useEvaluation } from '@/app/hooks/useEvaluation'
import { scrollPanelTop, useLayout } from '@/app/hooks/useLayout'
import { useGameList } from '@/app/hooks/useGamesPlace'
import { useLevel, useStartedByMove } from '@/app/hooks/useLevel'
import { useMistake } from '@/app/hooks/useMistake'
import { useModeSlots, useModeSwitch } from '@/app/hooks/useModeSwitch'
import { useMoveReview } from '@/app/hooks/useMoveReview'
import { useInsights } from '@/app/hooks/useInsights'
import { useOpponent } from '@/app/hooks/useOpponent'
import { useSmallReview } from '@/features/small-games/useSmallReview'
import { usePersistedSession } from '@/app/hooks/usePersistedSession'
import { useAutoRate } from '@/app/hooks/useAutoRate'
import { useKifuDrop } from '@/app/hooks/useKifuDrop'
import { useArrived } from '@/app/hooks/useArrived'
import { MODE_SLUG, useRouteMode } from '@/app/hooks/useRouteMode'
import { studyLink } from '@/app/hooks/studyLinks'
import { useTransient } from '@/app/hooks/useTransient'
import { readingTime } from '@/utils/readingTime'
import { useView } from '@/app/hooks/useView'
import type { Side } from '@/utils/shogi'
import { useReview } from '@/app/modes/analyze/useReview'
import { useAlbum } from '@/features/notebook/useAlbum'
import { useAnalyzeGames } from '@/app/modes/analyze/useAnalyzeGames'
import { useDrill } from '@/app/modes/drill/useDrill'
import { openLearn, openLibrary } from '@/app/modes/lesson/learnView'
import { useLesson } from '@/app/modes/lesson/useLesson'
import { pageForMain } from '@/data/curriculum'
import { chapterAfter } from '@/app/modes/lesson/finish/series'
import type { SparConfig } from '@/app/modes/spar/game'
import { useSpar } from '@/app/modes/spar/useSpar'
import { useWatch } from '@/app/modes/view/useWatch'
import { useTesuji } from '@/app/modes/tesuji/useTesuji'
import { useSheetRecall } from '@/features/sheets/useSheetRecall'
import { useSheetLinks } from '@/app/hooks/useSheetLinks'
import { useTraining } from '@/app/modes/today/useTraining'
import { useTsume } from '@/app/modes/tsume/useTsume'
import { useMateRound, useMateRoundCall } from '@/features/is-it-mate/useMateRound'
import { useStudyTools } from './useStudyTools'
import type { Confirm, Tab } from '@/app/types'
import type { BoardSession } from '@/app/hooks/useBoardSession'

type ModesInput = {
  session: BoardSession
  tab: Tab
  setTab: (tab: Tab) => void
  ratingPaused: boolean
  pendingFurigoma: boolean
  cameraOpen: boolean
  cameraLive: boolean
  setConfirm: (confirm: Confirm | null) => void
  startSpar: (side: Side, isRandom?: boolean, game?: SparConfig) => void
  routeMode?: string
  routeMain?: string
  t: TFunction
}

export function useModes({
  session,
  tab,
  setTab,
  ratingPaused,
  pendingFurigoma,
  cameraOpen,
  cameraLive,
  setConfirm,
  startSpar,
  routeMode,
  routeMain,
  t,
}: ModesInput) {
  const { mode, course, cursor, userSide, game } = session
  const [nudge, setNudge] = useTransient<string>(readingTime)
  const link = studyLink(routeMode, useLocation().search)
  const levels = useLevel(!!routeMain || !!link)
  useStartedByMove(levels, game.moves.length)
  const view = useView(mode)
  const slots = useModeSlots()
  const gameList = useGameList(session, tab, slots.load)
  const load = gameList.loadPosition
  const mistakes = useMistake(session, setTab)
  const coach = useMoveReview(session)
  const watch = useWatch(session, load, !!coach.review, pendingFurigoma)
  const evaluation = useEvaluation(session, tab, !levels.welcome && !levels.checkingVisit)
  const drill = useDrill(session, { mistakes, setTab, setNudge })
  const layout = useLayout({
    mode,
    needsPicking: gameList.open || (mode === 'lesson' && !course) || (mode === 'drill' && !drill.item),
    welcome: levels.welcome,
    browsing: (gameList.open || (mode === 'lesson' && !course && !session.sourceMarks)) && !view.hideUi && !cameraOpen && !levels.welcome,
  })
  const lesson = useLesson(session, { mistakes, load, setTab, setSheetOpen: layout.setSheetOpen, compact: layout.compact })
  const tsume = useTsume(session, { mistakes, load, setTab, level: levels.level })
  const tesuji = useTesuji(session, { mistakes, load, setTab })
  const recall = useSheetRecall(session, { load, setTab })
  const mateRound = useMateRound(session, { load, setTab, tsume })
  const analyze = useAnalyzeGames(session, {
    load,
    setTab,
    setConfirm,
    analysisSnapshot: () => slots.stashed('analyze'),
    onSaveError: () => setNudge(t('games.couldNotSaveBrowserStorage')),
    onOpen: () => {
      layout.revealPanel('analyze')
      requestAnimationFrame(() => scrollPanelTop())
    },
  })
  useKifuDrop(analyze.importGame, setNudge)
  const spar = useSpar(session, {
    load,
    setTab,
    coach,
    mistakes,
    setNudge,
    setConfirm,
    forgetReply: () => opponent.forget(),
    openInAnalyze: analyze.openReview,
    preserveAnalysis: analyze.preserveAnalysis,
    paused: pendingFurigoma,
    keepSide: levels.level === 'new',
    onOpenAnalyze: () => layout.setDrawer(true),
    onRematch: (side, drawn, game) => startSpar(side, drawn, game),
    slots,
    showBoard: () => layout.setDrawer(false),
    onBackToLesson: (id) => {
      if (!id) return enterMode('analyze')
      const target = courseById(id)
      if (!target || slots.stashed('lesson')?.course?.id === id) return enterMode('lesson')
      enterMode('lesson', undefined, () => void lesson.openAtEnd(target))
    },
    onResumeGame: (game) => {
      layout.setDrawer(false)
      resume('spar', game)
      setTab('coach')
    },
    lessonAfter: (id) => {
      const target = courseById(id)
      const next = target && chapterAfter(target, lesson)
      return next ? { label: next.label, run: () => enterMode('lesson', undefined, next.run) } : undefined
    },
  })
  const opponent = useOpponent(session, {
    lessonMode: lesson.lessonMode,
    halted: spar.halted,
    sparGame: spar.config,
    small: spar.ownRules ? spar.small : undefined,
    taken: spar.taken.theirs.length,
    pace: spar.pace,
    onAiEnd: spar.endByAi,
    hold: cameraOpen && cameraLive,
  })
  const result =
    mode === 'spar' && spar.ownRules && spar.smallWinner ? spar.outcome : mode === 'analyze' && analyze.ownRules && analyze.own ? analyze.result : null
  const smallReview = useSmallReview(session, result === 'won' || result === 'lost' ? result : null, layout.setDrawer)
  const board = {
    ...session,
    assist: mode === 'spar' ? spar.assist : !(mode === 'analyze' && analyze.ownRules) && session.assist,
    userTurn: !!smallReview?.active || session.userTurn,
    nav: smallReview?.active ? { ...session.nav, canBack: !!session.preview, canForward: false } : session.nav,
    smallReview,
  }
  const insights = useInsights(session, board.assist)
  const reviewFlow = useReview(session, {
    reviewed: analyze.reviewed,
    active: analyze.sideKnown && !analyze.ownRules,
    mine: analyze.mine,
    playOut: spar.playOut,
  })
  useAlbum(
    session,
    (mode === 'spar' && !spar.origin) || (mode === 'analyze' && analyze.own && !analyze.ownRules),
    mode === 'analyze' ? analyze.playedAt : undefined,
  )
  const rated = mode === 'analyze' && tab === 'report' ? reviewFlow.line : session
  const rating = useAutoRate({
    enabled: !levels.welcome && !levels.checkingVisit && board.ai && board.assist && (mode === 'spar' || (mode === 'analyze' && !ratingPaused)),
    sfens: rated.sfens,
    moves: rated.game.moves,
    cursor,
    allSides: mode === 'analyze',
    userSide,
    onScore: evaluation.recordEval,
  })
  const savedSession = smallReview?.active ? { ...session, cursor: smallReview.previous } : session
  const { enterMode, resume } = useModeSwitch(slots, { session: savedSession, lesson, drill, tsume, tesuji, recall, spar, analyze, mistakes, layout, setTab })
  const learn = useSheetLinks({ mode, course, enterMode, lesson, tesuji, tsume, recall })
  useMateRoundCall(() => enterMode('tsume', undefined, mateRound.start))
  const { ready: restored, resumeNow } = usePersistedSession({
    session: savedSession,
    lesson,
    tsume,
    mateRound,
    drill,
    spar,
    slots,
    resume,
    review: reviewFlow,
    gameId: analyze.slotId ?? undefined,
    opened: analyze.opened,
    route: routeMain ? 'openings' : routeMode,
  })
  useEffect(() => {
    if (restored && routeMode && mode === 'analyze' && game.moves.length && layout.compact) layout.setDrawer(true)
  }, [restored]) // eslint-disable-line react-hooks/exhaustive-deps
  const training = useTraining({
    mode,
    level: levels.level,
    welcome: levels.welcome || levels.checkingVisit,
    atRoot: !routeMode && !routeMain,
    restored,
    busy: session.mode === 'spar' && game.moves.length > 0 && !spar.over,
    lesson,
    drill,
    tsume,
    tesuji,
    enter: (next, begin) => enterMode(next, undefined, begin),
    onReturn: () => setNudge(t('path.day.back')),
    openChapter: (id) => {
      if (mode === 'lesson') return course?.id === id
      if (slots.stashed('lesson')?.course?.id !== id) return false
      enterMode('lesson')
      return true
    },
  })
  const openingStudy = useRouteMode({
    routeMode,
    routeMain,
    link,
    ready: restored,
    training: !!training.active,
    enterMode,
    trainers: {
      mode,
      courseId: course?.id,
      lesson,
      drill,
      tsume,
      mateRound,
      tesuji,
      recall,
      resumeLesson: (id) => {
        if (mode === 'lesson') return course?.id === id
        const back = slots.stashed('lesson')
        if (back?.course?.id !== id) return false
        resume('lesson', back)
        lesson.setPickerSetup(back.course.setupId)
        return true
      },
    },
    endTraining: () => {
      training.end()
      if (link && !layout.compact && layout.panelHidden) layout.revealPanel(link.mode)
    },
    openOpening: (main) => {
      const page = pageForMain(main)
      training.end()
      openLearn('lessons')
      openLibrary(page ? `strategy:${page.id}` : null)
      if (layout.panelHidden) layout.revealPanel('lesson')
      enterMode('lesson', undefined, lesson.leave)
    },
  })
  const focus = useStudyTools({
    session,
    layout,
    lesson,
    drill,
    tsume,
    tesuji,
    recall,
    mateRound,
    playing:
      mode === 'spar' &&
      !layout.compact &&
      !layout.panelHidden &&
      levels.level === 'new' &&
      session.atEnd &&
      game.moves.length > 0 &&
      !training.active &&
      !pendingFurigoma &&
      !session.trial &&
      !spar.over &&
      !spar.halted &&
      !spar.replaying &&
      !spar.small &&
      !spar.ownRules &&
      !spar.origin &&
      spar.config.timeControl === 'none',
    enabled: tab === 'coach' && !view.hideUi && !cameraOpen && !levels.welcome && !mistakes.previewing,
  })
  const { arrived, skippable } = useArrived(
    restored && !openingStudy && !training.waiting && (!routeMode || MODE_SLUG[mode] === routeMode) && (mode !== 'tsume' || !!tsume.tsume || mateRound.active),
    training.preparing,
  )
  return {
    nudge,
    setNudge,
    levels,
    view,
    slots,
    load,
    mistakes,
    coach,
    watch,
    evaluation,
    drill,
    gameList,
    layout: focus.layout,
    lesson,
    tsume,
    tesuji,
    recall,
    mateRound,
    analyze,
    spar,
    opponent,
    board: { ...board, study: focus.study },
    insights,
    reviewFlow,
    rating,
    enterMode,
    learn,
    restored,
    training,
    arrived,
    arriving: training.preparing || (training.waiting && !arrived),
    skipPreparation: skippable
      ? () => {
          training.end()
          resumeNow()
        }
      : undefined,
  }
}

export type AppModes = ReturnType<typeof useModes>
