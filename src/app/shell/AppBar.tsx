import { useTranslation } from 'react-i18next'
import { InitialPositionSFEN } from 'tsshogi'
import { TrainingControls, TrainingSteps } from '@/app/modes/today/TrainingBar'
import { rememberSection } from '@/app/nav'
import { ModeBar } from '@/app/stage/ModeBar'
import type { Confirm } from '@/app/types'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Trouble } from '@/app/hooks/useEngineTrouble'
import type { AppModes } from './useModes'
import type { Windows } from './useWindows'

type AppBarProps = {
  session: BoardSession
  modes: AppModes
  windows: Windows
  title: string
  instruction: string
  trouble: Trouble | null
  choosing: boolean
  coachTab: boolean
  evalRate: number | null
  evalBar: boolean
  evalBlank: boolean
  setConfirm: (confirm: Confirm | null) => void
  setWatchSetup: (open: boolean) => void
  playAi: () => void
}

export function AppBar({
  session,
  modes,
  windows,
  title,
  instruction,
  trouble,
  choosing,
  coachTab,
  evalRate,
  evalBar,
  evalBlank,
  setConfirm,
  setWatchSetup,
  playAi,
}: AppBarProps) {
  const { t } = useTranslation()
  const { mode, course, game, userSide } = session
  const { layout, lesson, drill, tsume, tesuji, recall, mateRound, spar, watch, training, enterMode, load } = modes
  const { setShowTrends, setShowImport } = windows
  const nextInPanel = training.active === 'review' && mode === 'drill' && !!drill.drill?.items.length && !drill.item && coachTab && !layout.panelHidden
  const placesOpen = modes.board.study.expanded && modes.board.study.review
  const startOver = () =>
    game.moves.length > 0
      ? setConfirm({
          text: t('app.startOverFromTheBeginning'),
          run: () => load(course ? course.root.sfen : InitialPositionSFEN.STANDARD, userSide, mode, course),
        })
      : undefined
  return (
    <ModeBar
      inPanel={!layout.compact}
      onMode={(next) => {
        rememberSection(next)
        enterMode(next)
      }}
      onLessonBack={mode === 'lesson' && course ? lesson.leave : undefined}
      onPlaces={mode !== 'lesson' && layout.compact && layout.drawer && !choosing && !placesOpen ? () => layout.setDrawer(false) : undefined}
      onTrends={() => setShowTrends(true)}
      training={
        training.active
          ? {
              steps: <TrainingSteps training={training} />,
              controls: <TrainingControls nextInPanel={nextInPanel} training={training} onPlay={playAi} onPlayOut={spar.playOut} />,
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
}
