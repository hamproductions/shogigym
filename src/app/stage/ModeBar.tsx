import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { moveText } from '@/utils/shogi'
import { useSession } from '@/app/hooks/session'
import { Icon } from '@/app/icons'
import type { Spar } from '@/app/modes/spar/useSpar'
import type { Watch } from '@/app/modes/view/useWatch'
import type { TesujiTrainer as Tesuji } from '@/app/modes/tesuji/useTesuji'
import type { Tsume } from '@/app/modes/tsume/useTsume'
import { LessonControls, ReviewControls, TesujiControls, TsumeControls } from './PracticeControls'
import type { Drill } from '@/app/modes/drill/useDrill'
import type { Lesson } from '@/app/modes/lesson/useLesson'
import { isBeginnerUnit } from '@/app/modes/lesson/finish/beginner'
import { STRENGTH, TIME_CONTROLS, setSettings, useSettings } from '@/appearance/settings'
import { MODES, isGameMode, type LessonMode, type Mode } from '@/app/types'
import {
  BarButton,
  ControlIcon,
  ControlLabel,
  Controls,
  Evaluation,
  HelpToggle,
  MiniNav,
  MiniNavButton,
  MiniStep,
  MiniWideLabel,
  PanelToggle,
  ModeBarHeader,
  PhoneBack,
  TakeBack,
  Tools,
  barIcon,
} from './mode-bar.styles'
import { EvalChip, ModeBarHeading } from './ModeBarHeading'
import { SectionTabs } from './SectionTabs'
import { restartEngine, useEngineStatus, useEngineSupported } from '@/utils/engine'

export type BarTraining = { steps: ReactNode; controls: ReactNode; stepDone: boolean; finished: boolean }

type ModeBarProps = {
  inPanel?: boolean
  onMode: (mode: Mode) => void
  onLessonBack?: () => void
  onTrends: () => void
  training?: BarTraining
  onFlip: () => void
  title: string
  instruction: string
  lessonMode: LessonMode
  sheetUp: boolean
  panelHidden: boolean
  onPanel: (hidden: boolean) => void
  spar: Spar
  watch: Watch
  onWatchSetup: () => void
  evalRate: number | null
  barShown: boolean
  onStartOver: () => void
  onOpenGame: () => void
  tsume: Tsume
  tesuji: Tesuji
  recalling: boolean
  lesson: Lesson
  drill: Drill
}

export function ModeBar({
  inPanel,
  onMode,
  onLessonBack,
  onTrends,
  training,
  onFlip,
  title,
  instruction,
  lessonMode,
  sheetUp,
  panelHidden,
  onPanel,
  spar,
  watch,
  onWatchSetup,
  evalRate,
  barShown,
  onStartOver,
  onOpenGame,
  tsume,
  tesuji,
  recalling,
  lesson,
  drill,
}: ModeBarProps) {
  const { t } = useTranslation()
  const settings = useSettings()
  const engine = useEngineStatus()
  const unavailable = !useEngineSupported()
  const ja = settings.lang === 'ja'
  const { mode, course, lastMove, prevSfen, plyBase, preview, cursor, toMove, nav, gameOver, game, flipped } = useSession()
  const selectedEngine = (mode === 'spar' || mode === 'view' ? settings.enginePlaying : settings.engineAnalysis) ?? settings.engine
  const matchingEngine = engine.kind === selectedEngine
  const loading = matchingEngine && engine.loading && mode !== 'lesson'
  const helpOn = mode === 'spar' ? spar.assist : settings.assist
  const firstSteps = mode === 'lesson' && !!course && isBeginnerUnit(course)
  const seal = !ja ? (
    <Icon name={MODES.find((m) => m.id === mode)!.icon} size={22} />
  ) : mode === 'lesson' && course ? (
    t(lessonMode === 'study' ? 'modes.sealStudy' : 'modes.sealQuiz')
  ) : (
    t(`modes.${mode}.name`)
  )
  return (
    <ModeBarHeader
      className="app-modebar"
      mode={mode === 'lesson' ? lessonMode : mode}
      data-sheet-up={sheetUp || undefined}
      data-in-panel={inPanel || undefined}
    >
      {!training && !recalling && <SectionTabs onMode={onMode} />}
      <ModeBarHeading
        seal={seal}
        title={title}
        instruction={
          unavailable
            ? t('engine.theAiNeedsACross')
            : matchingEngine && engine.error
              ? engine.error
              : loading
                ? t('engine.loadingEngine')
                : inPanel && (mode === 'lesson' || recalling)
                  ? ''
                  : instruction
        }
        note={unavailable || loading || (matchingEngine && engine.error) ? undefined : training?.steps}
        busy={loading}
        ply={
          lastMove && prevSfen
            ? t('app.move', { value: plyBase + (preview ? preview.base + preview.step : cursor) })
            : plyBase > 0
              ? t('app.afterMove', { plyBase })
              : t('app.startPosition')
        }
        lastMove={lastMove && prevSfen && !firstSteps ? moveText(prevSfen, lastMove) : undefined}
        turn={toMove}
        flipped={flipped}
        taskBelow={mode === 'tsume' || mode === 'tesuji' || (mode === 'drill' && !!drill.item)}
        turnCompactOnly={mode !== 'analyze' && mode !== 'view'}
      />
      {evalRate !== null && (
        <Evaluation>
          <EvalChip rate={evalRate} barShown={barShown} flipped={flipped} />
        </Evaluation>
      )}
      <Controls>
        {onLessonBack && (
          <PhoneBack size="sm" variant="ghost" onClick={onLessonBack} title={t('lesson.lessons')} aria-label={t('lesson.lessons')}>
            <Icon name="back" size={18} className={barIcon} />
          </PhoneBack>
        )}
        <Tools>
          {training?.controls}
          {matchingEngine && engine.error && (isGameMode(mode) || mode === 'view') && (
            <BarButton
              size="sm"
              onClick={() => {
                restartEngine()
                if (mode === 'view') watch.toggle()
              }}
            >
              {t('tsume.tryAgain')}
            </BarButton>
          )}
          {mode === 'view' && (
            <>
              <BarButton
                size="sm"
                onClick={watch.started ? watch.toggle : onWatchSetup}
                disabled={watch.started && !watch.canPlay}
                title={t(!watch.started ? 'newGame.start' : watch.running ? 'watch.pause' : 'watch.resume')}
                aria-label={t(!watch.started ? 'newGame.start' : watch.running ? 'watch.pause' : 'watch.resume')}
              >
                <Icon name={watch.running ? 'pause' : 'play'} size={16} className={barIcon} />
                <ControlLabel>{t(!watch.started ? 'newGame.start' : watch.running ? 'watch.pause' : 'watch.resume')}</ControlLabel>
              </BarButton>
              <BarButton size="sm" onClick={watch.restart} title={t('watch.newGame')} aria-label={t('watch.newGame')}>
                <ControlIcon>
                  <Icon name="newGame" size={16} className={barIcon} />
                </ControlIcon>
                <ControlLabel>{t('watch.newGame')}</ControlLabel>
              </BarButton>
            </>
          )}
          {(isGameMode(mode) || mode === 'view') && (
            <HelpToggle
              size="sm"
              variant="ghost"
              onClick={() => (mode === 'spar' ? spar.toggleCoach() : setSettings({ assist: !settings.assist }))}
              title={helpOn ? t('app.helpIsOnEvalBar') : t('app.noHelpClickToShow')}
              aria-pressed={helpOn}
              aria-label={helpOn ? t('app.coachOn') : t('app.coachOff')}
            >
              <ControlIcon>
                <Icon name="coach" className={barIcon} />
              </ControlIcon>
              <ControlLabel>{helpOn ? t('app.coachOn') : t('app.coachOff')}</ControlLabel>
            </HelpToggle>
          )}
          {mode === 'spar' && game.moves.length > 0 && !gameOver && !spar.resigned && !spar.aiEnded && (
            <>
              <TakeBack
                size="sm"
                variant={spar.erred ? 'primary' : 'secondary'}
                onClick={spar.takeBack}
                disabled={spar.lastUserMove < 0}
                title={t('app.takeBackYourLastMove3')}
                aria-label={t('app.takeBack')}
              >
                <ControlIcon>
                  <Icon name="undo" className={barIcon} />
                </ControlIcon>
                <ControlLabel>{t('app.takeBack')}</ControlLabel>
              </TakeBack>
              <BarButton size="sm" variant="ghost" _compact={{ order: '3' }} onClick={spar.confirmResign} title={t('app.resign')} aria-label={t('app.resign')}>
                <ControlIcon>
                  <Icon name="resign" className={barIcon} />
                </ControlIcon>
                <ControlLabel>{t('app.resign')}</ControlLabel>
              </BarButton>
            </>
          )}
          {mode === 'lesson' && course && (lessonMode === 'quiz' || !firstSteps) && <LessonControls lesson={lesson} />}
          {mode === 'drill' && (!training || training.finished) && <ReviewControls drill={drill} />}
          {mode === 'tsume' && <TsumeControls trainer={tsume} training={training} />}
          {mode === 'tesuji' && !recalling && <TesujiControls trainer={tesuji} training={training} />}
          {mode === 'analyze' && (
            <BarButton size="sm" onClick={onOpenGame} title={t('rail.openTitle')} aria-label={t('rail.open')}>
              <ControlIcon>
                <Icon name="import" size={16} className={barIcon} />
              </ControlIcon>
              <ControlLabel>{t('rail.open')}</ControlLabel>
            </BarButton>
          )}
          {mode === 'analyze' && (
            <BarButton size="sm" onClick={onTrends} title={t('insights.railTitle')} aria-label={t('insights.rail')}>
              <ControlIcon>
                <Icon name="trends" size={16} className={barIcon} />
              </ControlIcon>
              <ControlLabel>{t('insights.rail')}</ControlLabel>
            </BarButton>
          )}
          {game.moves.length > 0 && mode !== 'drill' && mode !== 'spar' && mode !== 'view' && mode !== 'tsume' && mode !== 'tesuji' && (
            <BarButton size="sm" variant="ghost" onClick={onStartOver} title={t('app.startOver')} aria-label={t('app.startOver')}>
              <Icon name="reset" size={16} className={barIcon} />
            </BarButton>
          )}
          {mode === 'spar' && (
            <BarButton
              variant={game.moves.length === 0 ? 'primary' : 'secondary'}
              _compact={{ order: '4' }}
              onClick={spar.openNewGame}
              title={`${STRENGTH[spar.config.opponent].label} · ${TIME_CONTROLS[spar.config.timeControl].label}`}
              aria-label={t('newGame.button')}
            >
              <ControlIcon>
                <Icon name="newGame" className={barIcon} />
              </ControlIcon>
              <ControlLabel>{t('newGame.button')}</ControlLabel>
            </BarButton>
          )}
          <BarButton size="sm" variant="ghost" _compact={{ order: '1' }} onClick={onFlip} title={t('app.flipTheBoardF')} aria-label={t('app.flip')}>
            <Icon name="flip" size={16} className={barIcon} />
          </BarButton>
        </Tools>
        <MiniNav data-panel-open={!panelHidden || undefined}>
          <MiniStep size="sm" onClick={nav.back} disabled={!nav.canBack} title={t('app.back')} aria-label={t('app.back2')}>
            <Icon name="prev" size={16} className={barIcon} />
          </MiniStep>
          <MiniStep size="sm" onClick={nav.forward} disabled={!nav.canForward} title={t('app.forward')} aria-label={t('app.forward2')}>
            <Icon name="next" size={16} className={barIcon} />
          </MiniStep>
          {mode === 'spar' && !preview && cursor < game.moves.length && !spar.over && (
            <MiniNavButton
              size="sm"
              variant="primary"
              _compact={{ display: 'none' }}
              onClick={nav.last}
              title={t('app.toLivePosition')}
              aria-label={t('app.toLivePosition')}
            >
              <Icon name="last" size={16} className={barIcon} />
            </MiniNavButton>
          )}
          <PanelToggle
            size="sm"
            onClick={() => onPanel(!panelHidden)}
            title={t(panelHidden ? 'app.showThePanelP' : 'app.boardOnlyHideThePanel')}
            aria-label={t(panelHidden ? 'app.showThePanel' : 'app.hideThePanel')}
          >
            <Icon name="panel" size={16} className={barIcon} />
            <MiniWideLabel>{t(panelHidden ? 'app.panel' : 'app.hidePanel')}</MiniWideLabel>
          </PanelToggle>
        </MiniNav>
      </Controls>
    </ModeBarHeader>
  )
}
