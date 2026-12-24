import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { InitialPositionSFEN } from 'tsshogi'
import { COURSES, SETUPS, courseById, loadBookFor, loadCatalog, useCourseVersion } from '@/utils/model'
import { useCommands } from '@/app/dialogs/commands'
import type { SettingsTab } from '@/app/dialogs/SettingsDialog'
import { isRoom } from '@/appearance/rooms'
import { loadSounds, useSettings } from '@/appearance/settings'
import { loadFormations } from '@/utils/formationTags'
import { SessionContext } from '@/app/hooks/session'
import { useAnnouncements } from '@/app/hooks/useAnnouncements'
import { usePageTitle } from '@/app/hooks/usePageTitle'
import { MoveStatus } from '@/features/board-keys/MoveStatus'
import { BoardPad } from '@/app/modes/lesson/tasks/BoardPad'
import { useAutoplay } from '@/app/hooks/useAutoplay'
import { useBoardDecor } from '@/app/hooks/useBoardDecor'
import { useBoardInput } from '@/app/hooks/useBoardInput'
import { useBoardSession } from '@/app/hooks/useBoardSession'
import { useEvaluation } from '@/app/hooks/useEvaluation'
import { useCandidateMoves } from '@/app/hooks/useCandidateMoves'
import { useGamesPlace } from '@/app/hooks/useGamesPlace'
import { useFlowLanes } from '@/app/hooks/useFlowLanes'
import { scrollPanelTop, useLayout } from '@/app/hooks/useLayout'
import { useLevel, useStartedByMove } from '@/app/hooks/useLevel'
import { Welcome } from '@/app/modes/welcome/Welcome'
import { BoardHints } from '@/app/modes/welcome/BoardHints'
import { useMistake } from '@/app/hooks/useMistake'
import { useModeSlots, useModeSwitch } from '@/app/hooks/useModeSwitch'
import { useMoveReview } from '@/app/hooks/useMoveReview'
import { useCoach } from '@/app/hooks/useCoach'
import { useInsights } from '@/app/hooks/useInsights'
import { useOpponent } from '@/app/hooks/useOpponent'
import { otherTabAhead, usePersistedSession } from '@/app/hooks/usePersistedSession'
import { useAutoRate } from '@/app/hooks/useAutoRate'
import { useKifuDrop } from '@/app/hooks/useKifuDrop'
import { useArrived } from '@/app/hooks/useArrived'
import { useShortScreen } from '@/app/hooks/useShortScreen'
import { MODE_SLUG, useRouteMode } from '@/app/hooks/useRouteMode'
import { useShortcuts } from '@/app/hooks/useShortcuts'
import { useLatest } from '@/app/hooks/useLatest'
import { useTransient } from '@/app/hooks/useTransient'
import { readingTime } from '@/utils/readingTime'
import { useView } from '@/app/hooks/useView'
import { Icon } from './icons'
import { bookForMove, bookMovesAt } from '@/utils/book'
import { CHART_ROUND_EVENT, PIECE_ROUND_EVENT, SNAPSHOT_NAME, VIEWER_EVENT } from '@/utils/events'
import { moveText, type Side } from '@/utils/shogi'
import { coachStrip } from '@/app/modes/coachStrip'
import { useReview } from '@/app/modes/analyze/useReview'
import { useAlbum } from '@/features/notebook/useAlbum'
import { useAnalyzeGames } from '@/app/modes/analyze/useAnalyzeGames'
import { useDrill } from '@/app/modes/drill/useDrill'
import { useLesson } from '@/app/modes/lesson/useLesson'
import { chapterAfter } from '@/app/modes/lesson/finish/series'
import { gameAgainst, unfinishedGame, type SparConfig } from '@/app/modes/spar/game'
import { useSpar } from '@/app/modes/spar/useSpar'
import { useWatch } from '@/app/modes/view/useWatch'
import { useTesuji } from '@/app/modes/tesuji/useTesuji'
import { openingChosen } from '@/features/path/openingChoice'
import { useSheetRecall } from '@/features/sheets/useSheetRecall'
import { useSheetLinks } from '@/app/hooks/useSheetLinks'
import { TodaySummary, TrainingControls, TrainingSteps } from '@/app/modes/today/TrainingBar'
import { useTraining } from '@/app/modes/today/useTraining'
import { useTsume } from '@/app/modes/tsume/useTsume'
import { ControlKey } from '@/features/control-map/ControlKey'
import { PieceHelpCard } from '@/features/piece-help/PieceHelpCard'
import { usePieceHelp } from '@/features/piece-help/usePieceHelp'
import { ThinkButton, ThinkCard } from '@/features/think-with-me/ThinkCard'
import { useThinking } from '@/features/think-with-me/useThinking'
import { CheckStrip, MateRoundStrip } from '@/features/is-it-mate/CheckStrip'
import { BranchStrip } from '@/features/which-one/BranchAnswers'
import { useMateRound, useMateRoundCall } from '@/features/is-it-mate/useMateRound'
import { SidePanels } from '@/app/panels/SidePanels'
import { AppShell } from '@/app/layout.styles'
import { useLineAhead } from '@/app/hooks/useLineAhead'
import { keepMistakes } from '@/utils/mistakes'
import { useSteadyRate } from '@/app/hooks/useSteadyRate'
import { say, sayFurigomaResult } from '@/utils/voice'
import { Rail } from '@/app/rail/Rail'
import { ORIGIN_KEY, RETURN_EVENT, store } from '@/app/modes/lesson/reading'
import { BoardStage } from '@/app/stage/BoardStage'
import { rememberSection } from '@/app/nav'
import { BoardBanners } from '@/app/stage/BoardBanners'
import { ModeBar } from '@/app/stage/ModeBar'
import { FurigomaNotice } from '@/app/stage/FurigomaNotice'
import { WatchDialog } from '@/app/dialogs/WatchDialog'
import { FsExit, Stage, StageTools } from '@/app/stage/stage.styles'
import { isGameMode, type Confirm, type Mode, type Tab } from './types'
import { Box } from 'styled-system/jsx'
import { TroubleCard } from '@/app/panels/TroubleCard'
import { useAiTrouble } from '@/app/hooks/useEngineTrouble'
import { lazyWindow } from '@/app/ui/lazyWindow'
import { Notice, NoticePlace } from '@/app/ui/Notice'
import { WindowGuard } from '@/app/ui/WindowGuard'
import { playsLikeHuman } from '@/utils/opponentMove'
import { useSavingRefused } from '@/utils/saving'
import { closeMissing, tellMissing, useMissing } from '@/utils/missing'
import { mistakeIsBad, unjudged } from '@/utils/mistake'

const ConfirmDialog = lazyWindow(() => import('@/app/dialogs/ConfirmDialog').then((m) => ({ default: m.ConfirmDialog })))
const NewGameDialog = lazyWindow(() => import('@/app/dialogs/NewGameDialog').then((m) => ({ default: m.NewGameDialog })))
const InsightsDialog = lazyWindow(() => import('@/app/dialogs/InsightsDialog').then((m) => ({ default: m.InsightsDialog })))
const ReportDialog = lazyWindow(() => import('@/app/dialogs/ReportDialog').then((m) => ({ default: m.ReportDialog })))
const OpenGameDialog = lazyWindow(() => import('@/app/dialogs/OpenGameDialog').then((m) => ({ default: m.OpenGameDialog })))
const Palette = lazyWindow(() => import('@/app/dialogs/Palette').then((m) => ({ default: m.Palette })))
const SettingsDialog = lazyWindow(() => import('@/app/dialogs/SettingsDialog').then((m) => ({ default: m.SettingsDialog })))
const WelcomeDialog = lazyWindow(() => import('@/app/dialogs/WelcomeDialog').then((m) => ({ default: m.WelcomeDialog })))
const PieceViewer = lazyWindow(() => import('@/features/piece-viewer/PieceViewer').then((m) => ({ default: m.PieceViewer })))
const Furigoma = lazyWindow(() => import('@/app/stage/Furigoma').then((m) => ({ default: m.Furigoma })))
const CameraPanel = lazyWindow(() => import('@/features/camera/CameraPanel').then((m) => ({ default: m.CameraPanel })))

const CAMERA_OPEN = 'joseki-practice:camera-open:v1'

export function Application({ routeMode, routeMain }: { routeMode?: string; routeMain?: string }) {
  const courseVersion = useCourseVersion()
  useEffect(() => {
    loadCatalog().catch((error) => tellMissing('lesson catalog', error))
    const timer = setTimeout(() => {
      void loadSounds()
      void loadFormations()
    }, 800)
    return () => clearTimeout(timer)
  }, [])
  const { t } = useTranslation()
  const session = useBoardSession()
  const { mode, course, preview, sfen, sfens, nodes, prevSfen, lastMove, cursor, atEnd, playing, userSide, game } = session
  const needsBook = mode !== 'tsume' && mode !== 'tesuji' && mode !== 'lesson'
  useEffect(() => {
    if (needsBook) loadBookFor([...sfens.slice(Math.max(0, cursor - 2), cursor + 1), sfen]).catch((error) => console.warn('opening book not loaded', error))
  }, [needsBook, sfens, cursor, sfen])
  const [tab, setTab] = useState<Tab>('coach')
  const [ratingPaused, setRatingPaused] = useState(false)
  const [palette, setPalette] = useState(false)
  const [showImport, setShowImport] = useState(false)
  const [cameraOpen, setCameraOpen] = useState(false)
  useEffect(() => {
    try {
      if (localStorage.getItem(CAMERA_OPEN) === '1') setCameraOpen(true)
    } catch {
      return
    }
  }, [])
  useEffect(() => {
    try {
      localStorage.setItem(CAMERA_OPEN, cameraOpen ? '1' : '0')
    } catch {
      return
    }
  }, [cameraOpen])
  const [cameraLive, setCameraLive] = useState(false)
  const [showTrends, setShowTrends] = useState(false)
  const [report, setReport] = useState(false)
  const [showSettings, setShowSettings] = useState<SettingsTab | null>(null)
  const [showViewer, setShowViewer] = useState(false)
  const [watchSetup, setWatchSetup] = useState(false)
  const [pendingFurigoma, setPendingFurigoma] = useState(false)
  const furigomaCompleted = useRef(false)
  const furigomaResult = useRef<boolean[] | null>(null)
  const [furigomaFaces, setFurigomaFaces] = useState<boolean[] | null>(null)
  const [confirm, setConfirm] = useState<Confirm | null>(null)
  const [nudge, setNudge] = useTransient<string>(readingTime)
  const levels = useLevel()
  useStartedByMove(levels, game.moves.length)
  const view = useView(mode)
  const slots = useModeSlots()
  const { load } = slots
  const mistakes = useMistake(session, setTab)
  const coach = useMoveReview(session)
  const watch = useWatch(session, load, !!coach.review, pendingFurigoma)
  const evaluation = useEvaluation(session, tab)
  const drill = useDrill(session, { mistakes, setTab, setNudge })
  const layout = useLayout({
    mode,
    needsPicking: (mode === 'lesson' && !course) || (mode === 'drill' && !drill.item),
    welcome: levels.welcome,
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
      layout.setPanel({ hidden: false })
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
    pace: spar.pace,
    onAiEnd: spar.endByAi,
    hold: cameraOpen && cameraLive,
  })
  const board = mode === 'spar' ? { ...session, assist: spar.assist } : mode === 'analyze' && analyze.ownRules ? { ...session, assist: false } : session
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
    enabled: board.ai && board.assist && (mode === 'spar' || (mode === 'analyze' && !ratingPaused)),
    sfens: rated.sfens,
    moves: rated.game.moves,
    cursor,
    allSides: mode === 'analyze',
    userSide,
    onScore: evaluation.recordEval,
  })
  const { enterMode, resume } = useModeSwitch(slots, { session, lesson, drill, tsume, tesuji, recall, spar, analyze, mistakes, layout, setTab })
  const learn = useSheetLinks({ mode, course, enterMode, lesson, tesuji, tsume, recall })
  useMateRoundCall(() => enterMode('tsume', undefined, mateRound.start))
  const restored = usePersistedSession({
    session,
    lesson,
    tsume,
    mateRound,
    drill,
    spar,
    slots,
    resume,
    review: reviewFlow,
    gameId: analyze.slotId ?? undefined,
  })
  useEffect(() => {
    if (restored && routeMode && mode === 'analyze' && game.moves.length && layout.compact) layout.setDrawer(true)
  }, [restored]) // eslint-disable-line react-hooks/exhaustive-deps
  const training = useTraining({
    mode,
    level: levels.level,
    welcome: levels.welcome,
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
  useRouteMode(mode, enterMode, routeMode, routeMain, restored, !!course, lesson.leave)
  const arrived = useArrived(
    restored && !training.waiting && (!routeMode || MODE_SLUG[mode] === routeMode) && (mode !== 'tsume' || !!tsume.tsume || mateRound.active),
  )
  const { announce, tesujiNote, onMoveLanded } = useAnnouncements(
    session,
    (mode === 'spar' && (spar.ownRules || (!spar.over && !spar.assist))) || (mode === 'lesson' && !!course?.setupId?.startsWith('lesson-rules-')),
  )
  const flow = useFlowLanes(session, evaluation.analysis)
  const upcoming = useAutoplay(session, evaluation.best?.move)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const bookHere = useMemo(() => bookMovesAt(sfen, nodes), [sfen, nodes, courseVersion])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const bookLast = useMemo(() => bookForMove(prevSfen, lastMove, nodes, course), [prevSfen, lastMove, nodes, course, courseVersion])
  const { mistake } = mistakes
  const startWatch = watch.start
  const setFurigomaBanner = spar.setFurigomaBanner
  const startTossed = useLatest((side: Side) => spar.startNew(side, spar.config))
  const completeFurigoma = useCallback(
    (resolvedSide?: Side) => {
      if (furigomaCompleted.current) return
      furigomaCompleted.current = true
      const side =
        resolvedSide ?? ((furigomaResult.current ?? Array.from({ length: 5 }, () => Math.random() < 0.5)).filter(Boolean).length >= 3 ? 'sente' : 'gote')
      if (mode === 'view') startWatch(side)
      else {
        startTossed.current(side)
        setFurigomaBanner(t(side === 'sente' ? 'app.playSente' : 'app.playGote'))
      }
      setPendingFurigoma(false)
    },
    [mode, startWatch, startTossed, setFurigomaBanner, t],
  )

  const commit = (usi: string) => {
    session.setPromotion(null)
    session.setPeekFrom(null)
    if (mode === 'view') {
      session.setPlaying(false)
      session.play(usi)
      return
    }
    if (recall.commit(usi) || mateRound.commit(usi)) return
    if (mode === 'tesuji' && tesuji.drill) return tesuji.commit(usi)
    if (mode === 'tsume' && tsume.tsume) return tsume.commit(usi)
    if (lesson.commit(usi) || drill.commit(usi) || reviewFlow.commit(usi)) return
    session.play(usi)
  }
  const goBack = () => {
    session.exitPreview()
    tsume.resume()
  }
  const spoilerFree = recall.active
    ? recall.hidesAnswer
    : lesson.hidesAnswer || drill.hidesAnswer || tsume.hidesAnswer || tesuji.hidesAnswer || reviewFlow.hidesAnswer
  const candidateMoves = useCandidateMoves(
    board,
    evaluation.analysis,
    !spoilerFree && (mode !== 'spar' || (!spar.halted && !spar.newGameOpen && !spar.over)) && !pendingFurigoma,
  )
  const says = useCoach(board, {
    insights,
    analysis: evaluation.analysis,
    reads: board.ai && !evaluation.error,
    erred: spar.erred,
    takeBack: spar.takeBack,
    over: mode === 'spar' && spar.over,
    spoilerFree,
  })
  const thinking = useThinking(session, !spar.over && !spar.halted && !spar.small && !pendingFurigoma)
  const human = playsLikeHuman(spar.config.opponent)
  const trouble = useAiTrouble({
    needed: mode === 'view' || (mode === 'spar' && !spar.over && !human) || (mode === 'analyze' && game.moves.length > 0),
    waiting: mode === 'spar' && spar.aiThinking,
    easier: mode === 'spar' ? () => spar.setConfig((config) => ({ ...config, opponent: 'learner' })) : undefined,
  })
  const notSaved = useSavingRefused()
  const [notSavedRead, setNotSavedRead] = useState(false)
  const missing = useMissing()
  const strip =
    layout.compact && !layout.drawer && isGameMode(mode) && board.assist && !(mode === 'spar' && spar.over)
      ? coachStrip({
          coach: says,
          flow: reviewFlow,
          empty: mode === 'analyze' && !game.moves.length,
          paste: () => {
            const openPanel = () => layout.setDrawer(true)
            const read = navigator.clipboard?.readText?.() ?? Promise.reject(new Error('no clipboard'))
            read.then((text) => {
              const error = text.trim() ? analyze.importGame(text) : t('games.clipboardEmpty')
              if (error) setNudge(error)
              openPanel()
            }, openPanel)
          },
          openPanel: () => layout.setDrawer(true),
          t,
        })
      : null
  const decor = useBoardDecor(board, {
    candidateMove: tab === 'coach' ? (candidateMoves.selected?.move ?? null) : null,
    coach: says,
    speaks: thinking.open ? null : strip ? 'strip' : tab === 'coach' ? 'card' : null,
    analysis: evaluation.analysis,
    showBest: evaluation.showBest && !lesson.questionOpen && !(mode === 'analyze' && tab === 'report'),
    tab,
    spoilerFree,
    nameless: drill.which.secret,
    modeArrows: recall.active
      ? recall.arrows
      : [...tesuji.arrows, ...drill.arrows, ...lesson.arrows, ...tsume.arrows, ...mateRound.arrows, ...reviewFlow.arrows],
    review: coach.review,
    reviewAt: coach.reviewAt,
    reply: opponent.reply,
    upcoming,
    hoverLane: flow.hoverLane,
    showControl: view.showControl,
    showEscape: tsume.showEscape,
    level: levels.level,
    nudge,
    checking: lesson.checking,
    tesujiNote,
    bookLast,
  })
  const input = useBoardInput(board, { mistakes, commit, lessonMode: lesson.lessonMode, halted: spar.halted, counting: view.showControl, setNudge })

  useEffect(() => {
    if (mode !== 'view' || game.moves.length !== 0) return
    setWatchSetup(true)
    setPendingFurigoma(false)
    return () => {
      setWatchSetup(false)
      setPendingFurigoma(false)
    }
  }, [mode, game])

  useEffect(() => {
    if (mode !== 'view' || !pendingFurigoma || !furigomaFaces) return
    const timer = setTimeout(() => {
      completeFurigoma()
    }, 2500)
    return () => clearTimeout(timer)
  }, [mode, pendingFurigoma, furigomaFaces, completeFurigoma])

  useEffect(() => {
    const back = (event: Event) => {
      const next = (event as CustomEvent<Mode>).detail
      enterMode(next)
      setTab(next === 'spar' && !spar.over ? 'coach' : 'report')
    }
    window.addEventListener(RETURN_EVENT, back)
    return () => window.removeEventListener(RETURN_EVENT, back)
  })
  useEffect(() => {
    const open = () => setShowViewer(true)
    window.addEventListener(VIEWER_EVENT, open)
    return () => window.removeEventListener(VIEWER_EVENT, open)
  }, [])
  useEffect(() => {
    const round = () => {
      layout.setDrawer(false)
      enterMode('drill', undefined, () => void drill.start('pieces'))
    }
    window.addEventListener(PIECE_ROUND_EVENT, round)
    return () => window.removeEventListener(PIECE_ROUND_EVENT, round)
  })
  useEffect(() => {
    const round = (event: Event) => {
      enterMode('drill', undefined, () => void drill.chart((event as CustomEvent<string>).detail))
      if (layout.compact) layout.setDrawer(false)
    }
    window.addEventListener(CHART_ROUND_EVENT, round)
    return () => window.removeEventListener(CHART_ROUND_EVENT, round)
  })
  useEffect(() => {
    scrollPanelTop()
  }, [mode])
  const previewOpen = preview !== null
  const lessonDone = lesson.done
  useEffect(() => {
    if (mode === 'lesson' || mode === 'drill' || mode === 'tsume') scrollPanelTop(true)
  }, [mode, previewOpen, lessonDone])
  if (layout.twoPanels && tab === 'moves') setTab('coach')

  const instruction = (() => {
    if (lesson.checking) return t('app.checkingThatMove')
    if (preview && mistake)
      return mode === 'tesuji' && mistake.reason ? mistake.reason : mistakeIsBad(mistake) ? t('app.watchHowItGetsPunished') : t('app.watchWhatFollowsThenGo')
    if (lesson.aside && layout.compact) return lesson.aside
    if (mistake && !((mode === 'lesson' || mode === 'tesuji') && !layout.compact && !preview))
      return unjudged(mistake)
        ? t('robust.notJudged', { move: moveText(session.sfens[mistake.base], mistake.usi) })
        : mistakeIsBad(mistake)
          ? t('app.wasAMistakeTryAgain', { move: moveText(session.sfens[mistake.base], mistake.usi) })
          : t(mode === 'lesson' || mode === 'drill' ? 'app.isAFineMoveBut' : 'app.isAFineMoveNotIt', {
              move: moveText(session.sfens[mistake.base], mistake.usi),
            })
    if (preview) return t('app.previewWatchItPlayOut')
    if (mode === 'spar' && cameraOpen && cameraLive && opponent.reply)
      return t('app.playAiMoveOnBoard', { move: moveText(session.sfens[session.sfens.length - 1], opponent.reply.usi, game.moves.at(-1)) })
    if (recall.active) return recall.instruction()
    if (mateRound.active) return mateRound.text
    return { lesson, drill, tesuji, tsume, spar, view: watch, analyze }[mode].instruction()
  })()
  const title = recall.active
    ? recall.title
    : mateRound.active
      ? mateRound.title
      : mode === 'lesson'
        ? lesson.title
        : mode === 'tsume'
          ? (tsume.title ?? analyze.title)
          : { drill, tesuji, spar, view: watch, analyze }[mode].title
  usePageTitle(mode, mode === 'lesson' && course ? title : undefined)
  const studyReply = lesson.waitingForReply ? opponent.reply : null
  const picking = mode === 'lesson' && !course
  const gamesPlace = useGamesPlace({ session, reviewing: reviewFlow.busy, silent: !strip, setTab })
  const troubleInPanel = layout.compact && layout.drawer ? trouble : null
  const phoneTask =
    (layout.compact && !layout.drawer ? trouble : null) ??
    (layout.compact && !layout.drawer && gamesPlace.count > 0
      ? { text: t('shell.gamesHere', { count: gamesPlace.count }), action: t('shell.openGames'), run: () => (setTab('coach'), layout.setDrawer(true)) }
      : strip) ??
    (layout.compact && !layout.drawer && mode === 'spar'
      ? spar.phoneTask(() => layout.setDrawer(true), levels.level)
      : layout.compact && !layout.drawer && mode === 'tsume'
        ? tsume.task()
        : layout.compact && !layout.drawer && mode === 'drill' && drill.item
          ? drill.task()
          : layout.compact && !layout.drawer && mode === 'tesuji' && !recall.active
            ? tesuji.task()
            : layout.compact && !layout.drawer && !isGameMode(mode) && mode !== 'view' && mode !== 'tsume'
              ? {
                  text: instruction,
                  action: studyReply
                    ? t('app.playTheirMove')
                    : picking
                      ? t('app.pickALesson')
                      : mode === 'drill' && !drill.item
                        ? t('app.pickAQueue')
                        : t('app.panel'),
                  run: () => (studyReply ? session.play(studyReply.usi) : layout.setDrawer(true)),
                }
              : null)
  const toldHere = isGameMode(mode) || mode === 'view' || mode === 'drill' || (layout.compact && !layout.drawer)
  const autoplayAllowed = isGameMode(mode) || !!preview
  const { result } = spar
  const seenOpen = useRef(false)
  useEffect(() => {
    if (mode !== 'spar' || !restored) return
    if (!spar.origin?.fromGame && !otherTabAhead()) {
      const gameId = analyze.saveLive(spar.config.gameId, result ?? undefined, seenOpen.current)
      spar.setConfig((config) => (config.gameId === gameId ? config : { ...config, gameId }))
    }
    if (result && seenOpen.current && game.moves.length >= 20) training.gameFinished(game.moves.join(' '))
    seenOpen.current = !result
  }, [mode, restored, game.start, game.moves, result]) // eslint-disable-line react-hooks/exhaustive-deps
  const speechState = useRef({ mode, finished: !!result || !!watch.result, restored })
  useEffect(() => {
    const previous = speechState.current
    speechState.current = { mode, finished: !!result || !!watch.result, restored }
    if (!previous.restored || previous.mode !== mode || previous.finished) return
    if (!(result || (mode === 'view' && watch.won)) || (!result && !atEnd) || !game.moves.length || spar.newGameOpen || pendingFurigoma || watchSetup) return
    if (session.gameOver) return
    return say('ありがとうございました')
  }, [result, mode, watch.result, watch.won, restored, atEnd, game.moves.length, spar.newGameOpen, pendingFurigoma, watchSetup, session.gameOver])
  const evalOn = board.ai && board.assist && (isGameMode(mode) || mode === 'view' || (mode === 'lesson' && !!course && lesson.lessonMode === 'study'))
  const steadyRate = useSteadyRate(evalOn && evaluation.evalSente ? evaluation.senteRate : null)
  const mateRate = session.toMove === 'sente' ? 0 : 1
  const evalRate = evalOn ? (session.gameOver ? mateRate : (steadyRate ?? 0.5)) : null
  const evalBar = evalRate !== null && !view.hideUi
  const evalBlank = evalBar && !game.moves.length && game.start === InitialPositionSFEN.STANDARD
  const startSpar = (side: Side, isRandom?: boolean, game?: SparConfig) => {
    spar.startNew(side, game)
    spar.clearFurigomaBanner()
    spar.setDrawn(!!isRandom)
    session.setPlaying(false)
    if (isRandom) {
      furigomaCompleted.current = false
      furigomaResult.current = null
      setFurigomaFaces(null)
      setPendingFurigoma(true)
      if (three) say('あなたの振り歩先です', true)
    } else say('よろしくお願いします', true)
  }
  const newGame = () => (mode === 'spar' ? spar.openNewGame() : load(InitialPositionSFEN.STANDARD, userSide, mode === 'lesson' ? 'analyze' : mode, null))
  const startOver = () =>
    game.moves.length > 0
      ? setConfirm({
          text: t('app.startOverFromTheBeginning'),
          run: () => load(course ? course.root.sfen : InitialPositionSFEN.STANDARD, userSide, mode, course),
        })
      : undefined
  const openReport = isGameMode(mode) && game.moves.length > 0 ? () => (setTab('report'), layout.setPanel({ hidden: false })) : undefined
  const commands = useCommands({
    sfen,
    setMode: enterMode,
    flip: () => session.setFlipped((v) => !v),
    tilt: () => view.setTilted((v) => !v),
    openCourse: lesson.open,
    play: commit,
    newGame,
    open: palette,
    tools: {
      settings: (start = 'general') => setShowSettings(start),
      guide: levels.openGuide,
      control: () => view.setShowControl(true),
      report: openReport,
      trends: () => setShowTrends(true),
      camera: () => setCameraOpen(true),
      shelf: learn.onShelf,
      sheet: learn.onSheet,
    },
  })

  const closeDialogs = () => {
    levels.closeGuide()
    setShowSettings(null)
    setReport(false)
    setShowViewer(false)
    setShowImport(false)
    setShowTrends(false)
    setConfirm(null)
    spar.setNewGameOpen(false)
    setWatchSetup(false)
    if (pendingFurigoma) completeFurigoma()
  }

  const lineAhead = useLineAhead(session, lesson)
  useShortcuts({
    session,
    view,
    palette,
    togglePalette: () => setPalette((v) => !v),
    dialogOpen:
      watchSetup || levels.guide || !!showSettings || report || showViewer || showImport || showTrends || !!confirm || spar.newGameOpen || pendingFurigoma,
    closeDialogs,
    overlayOpen: lesson.mapOpen && !!course,
    replyMove: opponent.reply?.usi,
    studyMove: lesson.asking && !lesson.questionOpen && lesson.lessonMode === 'study' ? lesson.good[0]?.usi : undefined,
    commit,
    autoplayAllowed,
    togglePanel: layout.togglePanel,
    toggleEscape: tsume.toggleEscape,
    toggleWatch: watch.toggle,
    lineAhead,
  })

  const welcomeDone = (next?: () => void) => () => {
    levels.finishWelcome()
    next?.()
  }
  const lookAround = welcomeDone(training.dismiss)
  const welcomeCard = levels.welcome && !levels.guide && !view.hideUi && (
    <Welcome
      place={layout.compact ? 'sheet' : 'panel'}
      onNew={() => {
        levels.setLevel('new')
        training.request()
      }}
      onKnow={() => {
        levels.setLevel('rules')
        training.request()
      }}
      onMore={levels.openGuide}
      onClose={lookAround}
    />
  )
  const settings = useSettings()
  const three = isRoom(settings.environment)
  const mainStrategy = settings.mainStrategy
  const firstLesson = COURSES.find(
    (c) => c.id === (SETUPS.find((x) => x.basics && x.main === mainStrategy) ?? SETUPS.find((x) => x.main === mainStrategy) ?? SETUPS[0])?.courseIds[0],
  )

  const cameraDocked = !layout.compact && !layout.panelHidden
  const camera = (
    <CameraPanel
      live={mode === 'spar' ? session.sfens[session.sfens.length - 1] : sfen}
      line={session.sfens}
      moves={game.moves}
      userSide={userSide}
      opponent={mode === 'spar'}
      reply={mode === 'spar' ? opponent.reply?.usi : undefined}
      land={opponent.land}
      onLive={setCameraLive}
      canMove={input.canMove && !session.visualMoving && !session.promotion}
      busy={session.visualMoving}
      over={session.gameOver || (mode === 'spar' && spar.over)}
      commit={commit}
      undo={() => (mode === 'spar' ? spar.takeBack() : session.setCursor(Math.max(0, cursor - 1)))}
      promote={(from, to) => input.onDrop(from, to)}
      fresh={() => load(InitialPositionSFEN.STANDARD, 'sente', 'analyze', null)}
      onClose={() => setCameraOpen(false)}
      docked={cameraDocked}
    />
  )

  const playAi = () => {
    const here = slots.current('spar')
    const unfinished = unfinishedGame(here)
    if (mode === 'spar' && unfinished && unfinished !== here) return spar.backToGame?.()
    enterMode('spar')
    if (!unfinished) spar.setNewGameOpen(true)
  }
  const choosing = picking || (mode === 'drill' && !drill.item && !training.active)
  const barInPanel = !layout.compact && !layout.panelHidden
  const readingReport = layout.compact && layout.drawer && mode === 'analyze' && (tab === 'report' || tab === 'coach') && !preview
  const toldInPanel = mistakes.previewing && lesson.guided && tab === 'coach' && (layout.compact ? layout.drawer : !layout.panelHidden)
  const banners = !toldInPanel && !reviewFlow.busy && !readingReport && !tsume.watching && (
    <BoardBanners mistake={mistake} onBack={goBack} playOn={!spar.halted} />
  )
  const chapterOver = lesson.done && lesson.readingComplete && !lesson.task.visible
  const help = usePieceHelp({
    courseId: mode === 'lesson' ? course?.id : undefined,
    resting: mode === 'lesson' ? !course || chapterOver : mode === 'spar' && !game.moves.length,
  })
  const helpCard = !levels.welcome && (help.intro || help.codes.length > 0) && <PieceHelpCard help={help} />
  const hints =
    helpCard ||
    (levels.level === 'new' && !levels.welcome && (
      <BoardHints spar={spar} coachSays={board.assist ? says.message?.kind : undefined} lessonDone={lesson.done} onTeach={training.request} />
    ))
  const controlKey = view.showControl && (
    <ControlKey sidesKnown={mode !== 'view' && (mode !== 'analyze' || analyze.sideKnown)} onClose={() => view.setShowControl(false)} />
  )
  const hintsInPanel = barInPanel || mode === 'lesson' || (layout.compact && layout.drawer)
  const keyInPanel = barInPanel || (layout.compact && layout.drawer)
  const hintInStrip = !hintsInPanel && layout.compact
  const lowScreen = useShortScreen()
  const hintWaits = lowScreen
    ? lesson.questionOpen || lesson.task.open || mistakes.previewing || (mode === 'spar' && board.assist && !!says.message)
    : layout.compact && ((lesson.questionOpen && !help.intro) || mistakes.previewing)
  const answerStrip = !layout.compact ? null : thinking.open ? (
    <ThinkCard run={thinking} />
  ) : mateRound.active ? (
    <MateRoundStrip round={mateRound} />
  ) : mode === 'drill' && drill.item?.kind === 'check' ? (
    <CheckStrip card={drill.check} nextLabel={drill.nextLabel} onNext={() => void drill.next()} />
  ) : mode === 'drill' && drill.item?.kind === 'branch' ? (
    <BranchStrip quiz={drill.which} nextLabel={drill.nextLabel} onNext={() => void drill.next()} />
  ) : null
  const bar = (
    <ModeBar
      inPanel={!layout.compact}
      onMode={(next) => {
        rememberSection(next)
        enterMode(next)
      }}
      onLessonBack={mode === 'lesson' && course ? lesson.leave : undefined}
      onPlaces={mode !== 'lesson' && layout.compact && layout.drawer && !choosing ? () => layout.setDrawer(false) : undefined}
      onTrends={() => setShowTrends(true)}
      training={
        training.active
          ? {
              steps: <TrainingSteps training={training} />,
              controls: <TrainingControls training={training} onPlay={playAi} onPlayOut={spar.playOut} />,
              stepDone: training.done,
              finished: training.finished,
            }
          : undefined
      }
      onFlip={() => session.setFlipped((v) => !v)}
      title={title}
      instruction={instruction}
      trouble={trouble}
      lessonMode={lesson.lessonMode}
      sheetUp={layout.compact && layout.drawer}
      panelHidden={layout.panelHidden}
      onPanel={(hidden) => layout.setPanel({ hidden })}
      spar={spar}
      watch={watch}
      onWatchSetup={() => setWatchSetup(true)}
      evalRate={evalRate}
      barShown={evalBar}
      evalBlank={evalBlank}
      onStartOver={startOver}
      onOpenGame={() => setShowImport(true)}
      tsume={tsume}
      tesuji={tesuji}
      recalling={recall.active}
      checking={mateRound.active}
      lesson={lesson}
      drill={drill}
    />
  )

  return (
    <SessionContext.Provider value={board}>
      <AppShell
        className="app-shell"
        _compact={{
          '&[data-drawer-open][data-panel-side]:not([data-fs])': {
            gridTemplateColumns: 'minmax(0, 1fr) clamp(160px, var(--panel-w), 70vw)',
            gridTemplateRows: 'auto minmax(0, 1fr)',
          },
        }}
        data-fs={view.hideUi || undefined}
        data-arriving={(training.waiting && !arrived) || undefined}
        data-covered={(layout.compact && !!welcomeCard) || undefined}
        data-zoned={layout.zoned || undefined}
        data-panel-hidden={(!layout.zoned && layout.panelHidden) || undefined}
        data-drawer-open={(layout.compact && layout.drawer) || undefined}
        data-panel-side={(layout.compact && layout.panelSide) || undefined}
        data-focus={(layout.compact && layout.drawer && !choosing) || undefined}
        data-choosing={(layout.compact && layout.drawer && choosing) || undefined}
        data-sheet-set={!!layout.sheetH || undefined}
        style={{ ['--panel-w' as string]: `${layout.panelWidth}px`, ['--sheet-h' as string]: layout.sheetH ?? undefined }}
      >
        {layout.compact && welcomeCard}
        <BoardPad skip />
        <MoveStatus
          instruction={trouble?.text ?? (toldHere ? instruction : '')}
          question={mode === 'lesson' ? (lesson.task.open ? lesson.task.prompt : lesson.question) : undefined}
        />
        <Rail
          mode={recall.active ? 'lesson' : mode}
          training={{ on: !!training.active && !choosing, start: training.request, ...training.total }}
          onMode={(next) => {
            training.end()
            enterMode(next)
            if (next === 'analyze') gamesPlace.ask()
          }}
          compact={layout.compact}
          view={view}
          settingsOpen={!!showSettings}
          onSettings={() => setShowSettings('general')}
          onPalette={() => setPalette(true)}
          onTrends={() => setShowTrends(true)}
          camera={{ on: cameraOpen, toggle: () => setCameraOpen((v) => !v) }}
          onReport={openReport}
          onGuide={levels.openGuide}
          snapshotName={`${SNAPSHOT_NAME}-${mode}-${cursor}`}
        />
        <Stage className="app-stage" data-previewing={!!preview || (!atEnd && !tsume.watching) || (playing && mode !== 'view' && mode !== 'spar') || undefined}>
          <FsExit className="app-fs-exit" onClick={() => view.setHideUi(false)} aria-label={t('app.showUi')} title={`${t('app.showUi')} (Esc)`}>
            <Icon name="panel" size={18} />
            <span>{t('app.showUi')} (Esc)</span>
          </FsExit>
          {layout.compact && bar}
          {!layout.compact && !barInPanel && (
            <StageTools className="app-stage-tools">
              {bar}
              {banners}
            </StageTools>
          )}
          <BoardStage
            hints={(!keyInPanel && !layout.compact && controlKey) || (!hintsInPanel && !hintInStrip && hints)}
            stripHint={answerStrip || (layout.compact && !keyInPanel && controlKey) || (hintInStrip && !trouble && !(spar.erred && strip) && hints)}
            stuck={!!trouble}
            corner={layout.compact && !layout.drawer && levels.level === 'new' && <ThinkButton run={thinking} place="board" />}
            hideCoordinates={
              (mode === 'spar' && atEnd && !spar.over && !spar.assist && !spar.ownRules && levels.level !== 'new') ||
              (spoilerFree && mode !== 'tsume' && mode !== 'tesuji' && mode !== 'drill')
            }
            furigoma={pendingFurigoma && three}
            onFurigoma={(faces) => {
              if (!pendingFurigoma || furigomaCompleted.current) return
              furigomaResult.current = faces
              setFurigomaFaces(faces)
              const pawns = faces.filter(Boolean).length
              sayFurigomaResult(pawns, mode === 'view')
            }}
            onMoveLanded={(landed) => (onMoveLanded(landed), session.landed(landed))}
            evalRate={evalBar && !evalBlank ? evalRate : null}
            evalSlot={evalBlank || (mode === 'spar' && board.ai && !spar.ownRules && !view.hideUi)}
            view={view}
            decor={
              mode === 'tsume' || mode === 'tesuji' || mode === 'drill'
                ? { ...decor, heat: [...decor.heat, ...{ tsume, tesuji, drill }[mode].heat, ...mateRound.heat] }
                : decor
            }
            input={input}
            commit={commit}
            banners={layout.compact && banners}
            spar={spar}
            watch={watch}
            tsume={tsume.tsume}
            hasDrillCard={!!drill.item}
            arrived={arrived}
            phoneTask={phoneTask}
            announce={announce}
            onZones={layout.setZones}
          />
        </Stage>
        <SidePanels
          head={barInPanel && !picking ? bar : undefined}
          notice={
            <>
              {barInPanel && banners}
              {keyInPanel && controlKey && (
                <Box px="3" pb="3">
                  {controlKey}
                </Box>
              )}
              {troubleInPanel && <TroubleCard trouble={troubleInPanel} />}
              {hintsInPanel && !troubleInPanel && !(keyInPanel && controlKey) && (helpCard || !lesson.done) && !hintWaits && (
                <Box px="3" pb="3" _empty={{ display: 'none' }}>
                  {hints}
                </Box>
              )}
            </>
          }
          quiet={!!welcomeCard && !layout.compact}
          dock={
            welcomeCard && !layout.compact ? (
              welcomeCard
            ) : cameraOpen && cameraDocked ? (
              <WindowGuard onClose={() => setCameraOpen(false)}>{camera}</WindowGuard>
            ) : undefined
          }
          layout={layout}
          tab={tab}
          setTab={setTab}
          sheetOpen={layout.sheetOpen ?? (picking || (mode === 'drill' && !drill.item))}
          model={{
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
          }}
          canAutoplay={!!upcoming && autoplayAllowed}
          picking={choosing}
        />
        <TodaySummary training={training} onPlay={playAi} onPlayOut={spar.playOut} />
        {mode === 'view' && watchSetup && (
          <WindowGuard onClose={() => setWatchSetup(false)}>
            <WatchDialog
              watch={watch}
              onClose={() => setWatchSetup(false)}
              onStart={(order) => {
                setWatchSetup(false)
                if (order !== 'random') {
                  watch.start(order)
                  say('よろしくお願いします', true)
                  return
                }
                furigomaCompleted.current = false
                furigomaResult.current = null
                setFurigomaFaces(null)
                setPendingFurigoma(true)
                if (three) say('振り駒を行います', true)
              }}
            />
          </WindowGuard>
        )}
        {spar.newGameOpen && (
          <WindowGuard onClose={() => spar.setNewGameOpen(false)}>
            <NewGameDialog
              side={userSide}
              preset={spar.newGamePreset}
              onClose={() => spar.setNewGameOpen(false)}
              onSmall={spar.playSmall}
              onHelp={(unit) => {
                spar.setNewGameOpen(false)
                enterMode('lesson')
                lesson.setPickerSetup(`lesson-${unit}`)
              }}
              onSheet={(id) => {
                spar.setNewGameOpen(false)
                learn.onSheet(id)
              }}
              onStart={(side, isRandom, rival) => {
                spar.setNewGameOpen(false)
                spar.replaceGame(() => startSpar(side, isRandom, gameAgainst(rival)))
              }}
            />
          </WindowGuard>
        )}
        {pendingFurigoma && !three && (
          <WindowGuard onClose={() => completeFurigoma()}>
            <Furigoma spectator={mode === 'view'} onDone={completeFurigoma} />
          </WindowGuard>
        )}
        {pendingFurigoma && three && <FurigomaNotice faces={furigomaFaces} spectator={mode === 'view'} onDone={() => completeFurigoma()} />}
        {report && (
          <WindowGuard onClose={() => setReport(false)}>
            <ReportDialog
              game={mode === 'analyze' ? analyze.reviewed : game}
              userSide={userSide}
              onShow={(ply) => (mode === 'analyze' ? reviewFlow.line.show(ply - 1) : session.setCursor(ply - 1))}
              onRoute={(route) => {
                enterMode(route)
                if (route === 'tesuji') tesuji.start('両取り')
              }}
              onClose={() => setReport(false)}
            />
          </WindowGuard>
        )}
        {showTrends && (
          <WindowGuard onClose={() => setShowTrends(false)}>
            <InsightsDialog
              onClose={() => setShowTrends(false)}
              onPractice={(items) => enterMode('drill', keepMistakes(items))}
              onRoute={(route) => {
                const from = mode
                enterMode(route)
                store(ORIGIN_KEY, from)
                if (route === 'tesuji') tesuji.start('両取り')
              }}
              onLesson={(id) => {
                const from = mode
                enterMode('lesson')
                lesson.setPickerSetup(`lesson-${id}`)
                store(ORIGIN_KEY, from)
              }}
            />
          </WindowGuard>
        )}
        {showImport && (
          <WindowGuard onClose={() => setShowImport(false)}>
            <OpenGameDialog games={analyze} onClose={() => setShowImport(false)} />
          </WindowGuard>
        )}
        {palette && (
          <WindowGuard onClose={() => setPalette(false)}>
            <Palette commands={commands} onClose={() => setPalette(false)} />
          </WindowGuard>
        )}
        {confirm && (
          <WindowGuard onClose={() => setConfirm(null)}>
            <ConfirmDialog confirm={confirm} onClose={() => setConfirm(null)} />
          </WindowGuard>
        )}
        {showSettings && (
          <WindowGuard onClose={() => setShowSettings(null)}>
            <SettingsDialog start={showSettings} onClose={() => setShowSettings(null)} level={levels.level} onLevel={levels.setLevel} />
          </WindowGuard>
        )}
        {showViewer && (
          <WindowGuard onClose={() => setShowViewer(false)}>
            <PieceViewer onClose={() => setShowViewer(false)} />
          </WindowGuard>
        )}
        {cameraOpen && !cameraDocked && <WindowGuard onClose={() => setCameraOpen(false)}>{camera}</WindowGuard>}
        {levels.guide && (
          <WindowGuard onClose={levels.closeGuide}>
            <WelcomeDialog
              onClose={levels.closeGuide}
              level={levels.level}
              onPreviewLevel={levels.previewLevel}
              onTrain={welcomeDone(training.request)}
              onLearnRules={welcomeDone(() => {
                load(InitialPositionSFEN.STANDARD, 'sente', 'lesson', null)
                lesson.setPickerSetup('lesson-rules-game')
              })}
              onLearnBasics={welcomeDone(() => (openingChosen(levels.level) ? firstLesson && lesson.open(firstLesson, 'study') : training.chooseOpening()))}
              onPlayAi={welcomeDone(playAi)}
              onTsume={welcomeDone(() => enterMode('tsume'))}
              onLookAround={lookAround}
            />
          </WindowGuard>
        )}
        <NoticePlace />
        {notSaved && !notSavedRead && <Notice text={t('robust.notSaved')} onClose={() => setNotSavedRead(true)} />}
        {missing && <Notice text={t('robust.missing')} action={t('robust.reload')} run={() => location.reload()} onClose={closeMissing} />}
      </AppShell>
    </SessionContext.Provider>
  )
}
