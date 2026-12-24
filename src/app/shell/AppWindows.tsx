import type { ReactNode } from 'react'
import { InitialPositionSFEN } from 'tsshogi'
import { COURSES, SETUPS } from '@/utils/model'
import type { Side } from '@/utils/shogi'
import { gameAgainst, type SparConfig } from '@/app/modes/spar/game'
import { openingChosen } from '@/features/path/openingChoice'
import { keepMistakes } from '@/utils/mistakes'
import { say } from '@/utils/voice'
import { ORIGIN_KEY, store } from '@/app/modes/lesson/reading'
import { WatchDialog } from '@/app/dialogs/WatchDialog'
import type { Confirm } from '@/app/types'
import { lazyWindow } from '@/app/ui/lazyWindow'
import { WindowGuard } from '@/app/ui/WindowGuard'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Command } from '@/app/dialogs/commands'
import type { AppModes } from './useModes'
import type { Toss, useTossEnd } from './useToss'
import type { Windows } from './useWindows'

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

type AppWindowsProps = {
  session: BoardSession
  modes: AppModes
  windows: Windows
  commands: (query: string) => Command[]
  confirm: Confirm | null
  setConfirm: (confirm: Confirm | null) => void
  watchSetup: boolean
  setWatchSetup: (open: boolean) => void
  toss: Toss
  tossEnd: ReturnType<typeof useTossEnd>
  startSpar: (side: Side, isRandom?: boolean, game?: SparConfig) => void
  three: boolean
  camera: ReactNode
  cameraDocked: boolean
  mainStrategy: string
  welcomeDone: (next?: () => void) => () => void
  lookAround: () => void
  playAi: () => void
}

export function AppWindows({
  session,
  modes,
  windows,
  commands,
  confirm,
  setConfirm,
  watchSetup,
  setWatchSetup,
  toss,
  tossEnd,
  startSpar,
  three,
  camera,
  cameraDocked,
  mainStrategy,
  welcomeDone,
  lookAround,
  playAi,
}: AppWindowsProps) {
  const { mode, game, userSide } = session
  const { levels, load, watch, lesson, tesuji, analyze, spar, reviewFlow, enterMode, learn, training } = modes
  const { palette, setPalette, showImport, setShowImport, cameraOpen, setCameraOpen, showTrends, setShowTrends } = windows
  const { report, setReport, showSettings, setShowSettings, showViewer, setShowViewer } = windows
  const firstLesson = COURSES.find(
    (c) => c.id === (SETUPS.find((x) => x.basics && x.main === mainStrategy) ?? SETUPS.find((x) => x.main === mainStrategy) ?? SETUPS[0])?.courseIds[0],
  )
  return (
    <>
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
              toss.begin()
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
      {toss.faces && !three && (
        <WindowGuard onClose={tossEnd.finish}>
          <Furigoma faces={toss.faces} spectator={mode === 'view'} onLand={tossEnd.land} onDone={tossEnd.finish} />
        </WindowGuard>
      )}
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
    </>
  )
}
