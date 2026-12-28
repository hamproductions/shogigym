import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { InitialPositionSFEN } from 'tsshogi'
import { Box } from 'styled-system/jsx'
import { loadBookFor, loadCatalog, useCourseVersion } from '@/utils/model'
import { isRoom } from '@/appearance/rooms'
import { loadSounds, useSettings } from '@/appearance/settings'
import { loadFormations } from '@/utils/formationTags'
import { SessionContext } from '@/app/hooks/session'
import { useAnnouncements } from '@/app/hooks/useAnnouncements'
import { usePageTitle } from '@/app/hooks/usePageTitle'
import { MoveStatus } from '@/features/board-keys/MoveStatus'
import { ReviewPrompt } from '@/features/small-games/ReviewPrompt'
import { BoardPad } from '@/app/modes/lesson/tasks/BoardPad'
import { useAutoplay } from '@/app/hooks/useAutoplay'
import { useBoardDecor } from '@/app/hooks/useBoardDecor'
import { useBoardInput } from '@/app/hooks/useBoardInput'
import { useBoardSession } from '@/app/hooks/useBoardSession'
import { useGamesPlace } from '@/app/hooks/useGamesPlace'
import { useFlowLanes } from '@/app/hooks/useFlowLanes'
import { bookForMove, bookMovesAt } from '@/utils/book'
import { GameLibrary } from '@/app/modes/analyze/GameLibrary'
import type { Side } from '@/utils/shogi'
import { unfinishedGame, type SparConfig } from '@/app/modes/spar/game'
import { resultRate } from '@/app/modes/spar/outcome'
import { TodaySummary } from '@/app/modes/today/TrainingBar'
import { ThinkButton, ThinkCard } from '@/features/think-with-me/ThinkCard'
import { SidePanels } from '@/app/panels/SidePanels'
import { AppShell } from '@/app/layout.styles'
import { useSteadyRate } from '@/app/hooks/useSteadyRate'
import { say } from '@/utils/voice'
import { AppRail } from '@/app/shell/AppRail'
import { BoardStage } from '@/app/stage/BoardStage'
import { BoardBanners } from '@/app/stage/BoardBanners'
import { Stage, StageTools } from '@/app/stage/stage.styles'
import { TroubleCard } from '@/app/panels/TroubleCard'
import { Notice, NoticePlace } from '@/app/ui/Notice'
import { WindowGuard } from '@/app/ui/WindowGuard'
import { useSavingRefused } from '@/utils/saving'
import { closeMissing, tellMissing, useMissing } from '@/utils/missing'
import { useModes } from '@/app/shell/useModes'
import { useWindows } from '@/app/shell/useWindows'
import { useShellEvents } from '@/app/shell/useShellEvents'
import { useGameEnd } from '@/app/shell/useGameEnd'
import { useToss, useTossEnd } from '@/app/shell/useToss'
import { useShellCommands } from '@/app/shell/useShellCommands'
import { instructionOf, revealedAnswer, titleOf } from '@/app/shell/instruction'
import { phoneTaskOf, stripOf } from '@/app/shell/phoneTask'
import { panelModel } from '@/app/shell/panelModel'
import { useAdvice } from '@/app/shell/useAdvice'
import { useHints } from '@/app/shell/useHints'
import { AppWelcome } from '@/app/shell/AppWelcome'
import { AppWindows } from '@/app/shell/AppWindows'
import { AppCamera } from '@/app/shell/AppCamera'
import { AppBar } from '@/app/shell/AppBar'
import { StudyHelp } from '@/app/shell/StudyTools'
import { isGameMode, type Confirm, type Tab } from './types'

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
  const { mode, course, preview, sfen, sfens, nodes, prevSfen, lastMove, cursor, atEnd, playing, game } = session
  const needsBook = mode !== 'tsume' && mode !== 'tesuji' && mode !== 'lesson'
  useEffect(() => {
    if (needsBook) loadBookFor([...sfens.slice(Math.max(0, cursor - 2), cursor + 1), sfen]).catch((error) => console.warn('opening book not loaded', error))
  }, [needsBook, sfens, cursor, sfen])
  const [tab, setTab] = useState<Tab>('coach')
  const [ratingPaused, setRatingPaused] = useState(false)
  const windows = useWindows()
  const { cameraOpen, setCameraOpen, cameraLive, setShowTrends, setReport } = windows
  const [watchSetup, setWatchSetup] = useState(false)
  const toss = useToss()
  const { stop: stopToss } = toss
  const pendingFurigoma = !!toss.faces
  const [confirm, setConfirm] = useState<Confirm | null>(null)
  const modes = useModes({
    session,
    tab,
    setTab,
    ratingPaused,
    pendingFurigoma,
    cameraOpen,
    cameraLive,
    setConfirm,
    startSpar: (side, isRandom, game) => startSpar(side, isRandom, game),
    routeMode,
    routeMain,
    t,
  })
  const { nudge, setNudge, levels, view, slots, layout, enterMode, training, arrived, arriving, opponent, board, reviewFlow } = modes
  const { mistakes, coach, watch, evaluation, drill, lesson, tsume, tesuji, recall, mateRound, spar } = modes
  const { announce, tesujiNote, onMoveLanded } = useAnnouncements(
    session,
    lesson.questionOpen ||
      lesson.hidesAnswer ||
      drill.hidesAnswer ||
      (mode === 'spar' && (spar.ownRules || (!spar.over && !spar.assist))) ||
      (mode === 'analyze' && modes.analyze.ownRules) ||
      ((mode === 'lesson' || mode === 'drill') && !!course?.setupId.startsWith('lesson-rules-')),
  )
  const flow = useFlowLanes(session, evaluation.analysis)
  const upcoming = useAutoplay(session, evaluation.best?.move, drill.pauseAfterReply ? 2 : undefined)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const bookHere = useMemo(() => bookMovesAt(sfen, nodes), [sfen, nodes, courseVersion])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const bookLast = useMemo(() => bookForMove(prevSfen, lastMove, nodes, course), [prevSfen, lastMove, nodes, course, courseVersion])
  const { mistake } = mistakes
  const tossEnd = useTossEnd(toss, modes, mode === 'view')

  const commit = (usi: string) => {
    session.setPromotion(null)
    session.setPeekFrom(null)
    if (mode === 'view') {
      session.setPlaying(false)
      session.play(usi)
      return
    }
    if (board.smallReview?.commit(usi) || recall.commit(usi) || mateRound.commit(usi)) return
    if (mode === 'tesuji' && tesuji.drill) return tesuji.commit(usi)
    if (mode === 'tsume' && tsume.tsume) return tsume.commit(usi)
    if (lesson.commit(usi) || drill.commit(usi) || reviewFlow.commit(usi)) return
    session.play(usi)
  }
  const goBack = () => {
    session.exitPreview()
    tsume.resume()
  }
  const { spoilerFree, candidateMoves, says, thinking, trouble } = useAdvice({ session, modes, pendingFurigoma })
  const resultOpen = mode === 'spar' && !spar.small && spar.over && atEnd && !preview && spar.endHidden !== sfen
  const quietBoard = thinking.open || resultOpen
  const { simple, expanded, places } = board.study
  const notSaved = useSavingRefused()
  const [notSavedRead, setNotSavedRead] = useState(false)
  const missing = useMissing()
  const strip = stripOf({ mode, game, modes, says, t })
  const decor = useBoardDecor(board, {
    thinking,
    candidateMove: tab === 'coach' ? (candidateMoves.selected?.move ?? null) : null,
    coach: says,
    speaks: strip ? 'strip' : tab === 'coach' ? 'card' : null,
    analysis: evaluation.analysis,
    showBest: evaluation.showBest && !lesson.questionOpen && !(mode === 'analyze' && tab === 'report'),
    tab,
    spoilerFree,
    reviewPrompt: board.smallReview?.prompt?.text,
    nameless: drill.which.secret,
    sparOver: spar.over,
    modeArrows: board.smallReview?.active
      ? board.smallReview.arrows
      : recall.active
        ? recall.arrows
        : [...tesuji.arrows, ...drill.arrows, ...lesson.arrows, ...tsume.arrows, ...mateRound.arrows, ...reviewFlow.arrows],
    review: spoilerFree || lesson.questionOpen || spar.replaying ? null : coach.review,
    reviewAt: coach.reviewAt,
    reply: board.smallReview?.active ? null : opponent.reply,
    upcoming: board.smallReview?.active || (drill.pauseAfterReply && !playing) ? undefined : upcoming,
    hoverLane: spoilerFree || lesson.questionOpen ? null : flow.hoverLane,
    showControl: view.showControl,
    showEscape: tsume.showEscape,
    level: levels.level,
    nudge,
    checking: lesson.checking,
    tesujiNote,
    bookLast,
  })
  const input = useBoardInput(board, {
    mistakes,
    commit,
    lessonMode: lesson.lessonMode,
    halted: spar.halted && !board.smallReview?.active,
    counting: view.showControl && !quietBoard,
    setNudge,
  })

  useEffect(() => {
    if (mode !== 'view' || game.moves.length !== 0) return
    setWatchSetup(true)
    stopToss()
    return () => {
      setWatchSetup(false)
      stopToss()
    }
  }, [mode, game, stopToss])

  useShellEvents({ session, modes, setTab, setShowViewer: windows.setShowViewer })
  if (layout.twoPanels && tab === 'moves') setTab('coach')

  const instruction = instructionOf({ session, modes, cameraOpen, cameraLive, t })
  const title = titleOf(mode, modes)
  usePageTitle(mode, !arriving && mode === 'lesson' && course ? title : undefined)
  const picking = mode === 'lesson' && !course
  const gamesPlace = useGamesPlace({ session, reviewing: reviewFlow.busy, silent: !strip, setTab })
  const troubleInPanel = layout.compact && layout.drawer ? trouble : null
  const phoneTask = phoneTaskOf({ session, modes, trouble, strip, games: gamesPlace.count, picking, instruction, setTab, t })
  const correction = strip?.linked && strip === phoneTask ? strip.text : undefined
  const toldHere = isGameMode(mode) || mode === 'view' || mode === 'drill' || (layout.compact && !layout.drawer)
  const answer = revealedAnswer(session, modes, t)
  const spoken = drill.explanation
    ? [!preview && (answer ?? drill.verdict), drill.explanation].filter(Boolean).join(' ')
    : (answer ?? (toldHere ? instruction : ''))
  const autoplayAllowed = !board.smallReview?.active && (isGameMode(mode) || !!preview)
  useGameEnd({ session, modes, pendingFurigoma, watchSetup })
  const evalOn = board.ai && board.assist && (isGameMode(mode) || mode === 'view' || (mode === 'lesson' && !!course && lesson.lessonMode === 'study'))
  const steadyRate = useSteadyRate(evalOn && evaluation.evalSente ? evaluation.senteRate : null)
  const mateRate = session.toMove === 'sente' ? 0 : 1
  const endRate = mode === 'spar' && spar.outcome && atEnd && !preview ? resultRate(spar.outcome, session.userSide) : null
  const evalRate = evalOn ? (endRate ?? (session.gameOver ? mateRate : (steadyRate ?? 0.5))) : null
  const evalBar = evalRate !== null && !view.hideUi
  const evalBlank = evalBar && !game.moves.length && game.start === InitialPositionSFEN.STANDARD
  const startSpar = (side: Side, isRandom?: boolean, game?: SparConfig) => {
    spar.startNew(side, game)
    spar.clearFurigomaBanner()
    spar.setDrawn(!!isRandom)
    session.setPlaying(false)
    if (isRandom) toss.begin()
    else say('よろしくお願いします', true)
  }
  const openReport = isGameMode(mode) && game.moves.length > 0 ? () => (setTab('report'), layout.revealPanel()) : undefined
  const commands = useShellCommands({
    session,
    modes,
    windows,
    confirm,
    setConfirm,
    watchSetup,
    setWatchSetup,
    pendingFurigoma,
    completeFurigoma: tossEnd.finish,
    commit,
    autoplayAllowed,
    quietBoard,
    openReport,
  })

  const welcomeDone = (next?: () => void) => () => {
    levels.finishWelcome()
    next?.()
  }
  const lookAround = welcomeDone(training.dismiss)
  const welcomeCard = levels.welcome && !levels.guide && !view.hideUi && <AppWelcome modes={modes} lookAround={lookAround} />
  const settings = useSettings()
  const three = isRoom(settings.environment)
  const mainStrategy = settings.mainStrategy
  const cameraDocked = !layout.compact && !layout.panelHidden
  const camera = <AppCamera session={session} modes={modes} input={input} windows={windows} commit={commit} docked={cameraDocked} />

  const playAi = () => {
    const here = slots.current('spar')
    const unfinished = unfinishedGame(here)
    if (mode === 'spar' && unfinished && unfinished !== here) return spar.backToGame?.()
    enterMode('spar')
    if (!unfinished) spar.setNewGameOpen(true)
  }
  const choosing = layout.browsing || picking || (mode === 'drill' && !drill.item && !training.active)
  const barInPanel = !layout.compact && !layout.panelHidden
  const readingReport = layout.compact && layout.drawer && mode === 'analyze' && (tab === 'report' || tab === 'coach') && !preview
  const toldInPanel =
    mistakes.previewing && (mode === 'lesson' || drill.correction) && tab === 'coach' && (layout.compact ? layout.drawer : !layout.panelHidden)
  const banners = board.smallReview?.prompt ? (
    <ReviewPrompt prompt={board.smallReview.prompt} />
  ) : (
    !toldInPanel &&
    !reviewFlow.busy &&
    !readingReport &&
    !tsume.watching && (
      <BoardBanners
        mistake={mistake}
        onBack={goBack}
        retry={drill.personal ? drill.retry : undefined}
        playOn={!spar.halted && !spar.over}
        plainDrill={!!drill.correction}
      />
    )
  )
  const { helpCard, hints, controlKey, hintsInPanel, keyInPanel, hintInStrip, hintWaits, answerStrip } = useHints({
    session,
    modes,
    says,
    barInPanel,
  })
  const panelHints = hintsInPanel && !troubleInPanel && !(keyInPanel && controlKey) && (helpCard || !lesson.done) && !hintWaits && hints
  const readingTask = lesson.task.open || lesson.questionOpen || (lesson.done && lesson.readingComplete && !lesson.task.visible)
  const inlineHelp = layout.compact && mode === 'lesson' && tab === 'coach' && helpCard && readingTask
  const bar = !simple && (
    <AppBar
      session={session}
      modes={modes}
      windows={windows}
      title={title}
      instruction={instruction}
      trouble={trouble}
      choosing={choosing}
      coachTab={tab === 'coach'}
      evalRate={evalRate}
      evalBar={evalBar}
      evalBlank={evalBlank}
      setConfirm={setConfirm}
      setWatchSetup={setWatchSetup}
      playAi={playAi}
    />
  )

  return (
    <SessionContext.Provider value={board}>
      <AppShell
        className="app-shell"
        data-library={layout.browsing || undefined}
        data-study={simple ? mode : undefined}
        data-fs={view.hideUi || quietBoard || undefined}
        data-room={three || undefined}
        data-arriving={arriving ? (arrived ? 'switching' : 'initial') : undefined}
        data-covered={(layout.compact && !!welcomeCard) || undefined}
        data-zoned={layout.zoned || undefined}
        data-panel-hidden={(!layout.zoned && layout.panelHidden) || undefined}
        data-drawer-open={(layout.compact && layout.drawer) || undefined}
        data-panel-side={(layout.compact && layout.panelSide) || undefined}
        data-focus={(layout.compact && layout.drawer && !choosing && !simple && !(expanded && places)) || undefined}
        data-choosing={(layout.compact && layout.drawer && choosing) || undefined}
        data-sheet-set={(!layout.browsing && !simple && !quietBoard && !!layout.sheetH) || undefined}
        style={{ ['--panel-w' as string]: `${layout.panelWidth}px`, ['--sheet-h' as string]: layout.sheetH ?? undefined }}
      >
        {layout.compact && welcomeCard}
        {!arriving && (
          <>
            {!layout.browsing && <BoardPad skip />}
            <MoveStatus
              instruction={thinking.words ?? trouble?.text ?? correction ?? spoken}
              question={mode === 'lesson' ? (lesson.task.open ? lesson.task.prompt : lesson.question) : undefined}
            />
          </>
        )}
        <AppRail modes={modes} windows={windows} choosing={choosing} askGames={gamesPlace.ask} openReport={openReport} />
        <Stage
          className="app-stage"
          inert={arriving || undefined}
          data-small-review={board.smallReview?.active || undefined}
          data-game-card={((drill.personal || drill.positionCard) && !layout.drawer) || undefined}
          data-position-card={(drill.positionCard && !layout.drawer) || undefined}
          data-playing={(mode === 'spar' && !quietBoard && !three && !layout.drawer && !view.hideUi && !board.smallReview?.active) || undefined}
          data-previewing={!!preview || (!atEnd && !tsume.watching) || (playing && mode !== 'view' && mode !== 'spar') || undefined}
        >
          {layout.compact && bar}
          {!layout.compact && !barInPanel && (
            <StageTools className="app-stage-tools">
              {bar}
              {banners}
            </StageTools>
          )}
          <BoardStage
            quiet={quietBoard}
            keysBelow={layout.compact}
            hints={(!keyInPanel && !layout.compact && controlKey) || (!hintsInPanel && !hintInStrip && hints)}
            stripHint={
              (!simple && answerStrip) || (layout.compact && !keyInPanel && controlKey) || (hintInStrip && !trouble && !(spar.erred && strip) && hints)
            }
            stuck={!!trouble}
            corner={
              layout.compact &&
              !layout.drawer &&
              !board.smallReview?.active &&
              levels.level === 'new' &&
              thinking.canStart && <ThinkButton run={thinking} place="board" />
            }
            hideCoordinates={
              (mode === 'spar' && atEnd && !spar.over && !spar.assist && !spar.ownRules && levels.level !== 'new') ||
              (spoilerFree && !lesson.questionOpen && !board.smallReview?.active && mode !== 'tsume' && mode !== 'tesuji' && mode !== 'drill')
            }
            toss={three ? toss : null}
            tossEnd={tossEnd}
            onMoveLanded={(landed) => (onMoveLanded(landed), session.landed(landed))}
            evalRate={!quietBoard && !simple && evalBar && !evalBlank ? evalRate : null}
            evalSlot={!quietBoard && !simple && (evalBlank || (mode === 'spar' && board.ai && !spar.ownRules && !view.hideUi))}
            view={view}
            decor={
              mode === 'tsume' || mode === 'tesuji' || mode === 'drill'
                ? { ...decor, heat: [...decor.heat, ...{ tsume, tesuji, drill }[mode].heat, ...mateRound.heat] }
                : decor
            }
            input={input}
            commit={commit}
            banners={!quietBoard && !simple && layout.compact && banners}
            spar={spar}
            watch={watch}
            tsume={tsume.tsume}
            hasDrillCard={!!drill.item}
            arrived={arrived}
            phoneTask={phoneTask}
            announce={quietBoard ? null : announce}
            onZones={layout.setZones}
          />
          {thinking.open && <ThinkCard run={thinking} clock={spar.clockFace(session.userSide)} />}
        </Stage>
        <SidePanels
          games={
            layout.browsing &&
            mode === 'analyze' && (
              <GameLibrary
                games={modes.analyze}
                onPlay={playAi}
                onOpen={() => windows.setShowImport(true)}
                onTrends={() => setShowTrends(true)}
                onExplore={() => {
                  layout.revealPanel()
                  modes.gameList.explore()
                }}
              />
            )
          }
          head={barInPanel && !picking ? bar : undefined}
          lessonHelp={<StudyHelp movementTip={expanded ? decor.movementTip : null} hints={inlineHelp && panelHints} />}
          notice={
            <>
              {barInPanel && !simple && banners}
              {keyInPanel && controlKey && (
                <Box px="3" pb="3">
                  {controlKey}
                </Box>
              )}
              {troubleInPanel && <TroubleCard trouble={troubleInPanel} />}
              {!inlineHelp && panelHints && (
                <Box px="3" pb="3" _empty={{ display: 'none' }}>
                  {panelHints}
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
          model={panelModel({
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
          })}
          canAutoplay={!!upcoming && autoplayAllowed}
          picking={choosing}
        />
        <TodaySummary training={training} onPlay={playAi} onPlayOut={spar.playOut} />
        <AppWindows
          session={session}
          modes={modes}
          windows={windows}
          commands={commands}
          confirm={confirm}
          setConfirm={setConfirm}
          watchSetup={watchSetup}
          setWatchSetup={setWatchSetup}
          toss={toss}
          tossEnd={tossEnd}
          startSpar={startSpar}
          three={three}
          camera={camera}
          cameraDocked={cameraDocked}
          mainStrategy={mainStrategy}
          welcomeDone={welcomeDone}
          lookAround={lookAround}
          playAi={playAi}
        />
      </AppShell>
      <NoticePlace />
      {modes.skipPreparation && <Notice text={t('robust.preparing')} closeLabel={t('robust.skipForNow')} onClose={modes.skipPreparation} />}
      {notSaved && !notSavedRead && <Notice text={t('robust.notSaved')} onClose={() => setNotSavedRead(true)} />}
      {missing && <Notice text={t('robust.missing')} action={t('robust.reload')} run={() => location.reload()} onClose={closeMissing} />}
    </SessionContext.Provider>
  )
}
