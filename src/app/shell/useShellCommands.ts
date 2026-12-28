import { InitialPositionSFEN } from 'tsshogi'
import { useCommands } from '@/app/dialogs/commands'
import { useShortcuts } from '@/app/hooks/useShortcuts'
import { useLineAhead } from '@/app/hooks/useLineAhead'
import type { Confirm } from '@/app/types'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { AppModes } from './useModes'
import type { Windows } from './useWindows'

type ShellCommands = {
  session: BoardSession
  modes: AppModes
  windows: Windows
  confirm: Confirm | null
  setConfirm: (confirm: Confirm | null) => void
  watchSetup: boolean
  setWatchSetup: (open: boolean) => void
  pendingFurigoma: boolean
  completeFurigoma: () => void
  commit: (usi: string) => void
  autoplayAllowed: boolean
  quietBoard: boolean
  openReport?: () => void
}

export function useShellCommands({
  session,
  modes,
  windows,
  confirm,
  setConfirm,
  watchSetup,
  setWatchSetup,
  pendingFurigoma,
  completeFurigoma,
  commit,
  autoplayAllowed,
  quietBoard,
  openReport,
}: ShellCommands) {
  const { mode, course, sfen, userSide } = session
  const { load, view, levels, spar, lesson, tsume, watch, opponent, layout, learn, enterMode } = modes
  const { palette, setPalette, showImport, setShowImport, setCameraOpen, showTrends, setShowTrends } = windows
  const { report, setReport, showSettings, setShowSettings, showViewer, setShowViewer } = windows
  const newGame = () => {
    if (mode === 'spar') return spar.openNewGame()
    const next = mode === 'lesson' ? 'analyze' : mode
    load(InitialPositionSFEN.STANDARD, userSide, next, null)
  }
  const commands = useCommands({
    sfen,
    setMode: enterMode,
    flip: () => session.setFlipped((v) => !v),
    tilt: view.nextAngle,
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
    session: modes.board,
    disabled: modes.arriving,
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
    togglePanel: () => !quietBoard && layout.togglePanel(),
    toggleEscape: tsume.toggleEscape,
    toggleWatch: watch.toggle,
    lineAhead,
  })
  return commands
}
