import type { ReactNode } from 'react'
import { useGameChoice } from '@/app/modes/analyze/useGameChoice'
import { useTranslation } from 'react-i18next'
import { LABELS, type Label } from '@/utils/analysis'
import { enginePositionIssue, turnSide } from '@/utils/shogi'
import { useEngineSupported } from '@/utils/engine'
import { cachedReview, useReviewVersion } from '@/app/memory'
import { useSession } from '@/app/hooks/session'
import { useShortScreen } from '@/app/hooks/useShortScreen'
import type { Evaluation } from '@/app/hooks/useEvaluation'
import type { CandidateMoves } from '@/app/hooks/useCandidateMoves'
import { CandidateMoves as CandidateMoveChoices } from './CandidateMoves'
import type { RatingProgress } from '@/app/hooks/useAutoRate'
import type { Mistakes } from '@/app/hooks/useMistake'
import type { Reply } from '@/app/hooks/useOpponent'
import { strip, type BookHit, type BookMove } from '@/utils/book'
import type { Coach } from '@/app/hooks/useCoach'
import type { Insight } from '@/utils/coach/insight'
import type { Course } from '@/utils/model'
import type { Lane } from '@/utils/lanes'
import type { AnalyzeGames } from '@/app/modes/analyze/useAnalyzeGames'
import type { Drill } from '@/app/modes/drill/useDrill'
import type { Lesson } from '@/app/modes/lesson/useLesson'
import type { Spar } from '@/app/modes/spar/useSpar'
import type { Watch } from '@/app/modes/view/useWatch'
import type { TesujiTrainer } from '@/app/modes/tesuji/useTesuji'
import type { Tsume } from '@/app/modes/tsume/useTsume'
import { PieceGuide } from '@/app/pieces'
import { isGameMode, type Confirm, type Level, type Mode, type Tab } from '@/app/types'
import { Button } from '@/app/ui/Button'
import type { useTabPanel } from '@/app/ui/useTabPanel'
import type { FixRoute } from '@/utils/coach/topics'
import type { Mistake } from '@/utils/mistakes'
import { Box, styled } from 'styled-system/jsx'
import { BackLink, CountsHeading, CountsSection, Muted, Note, PanelContent, PinnedGraph } from './panels.styles'
import { PanelSkeleton } from './PanelSkeleton'
import { MovesTab } from './MovesTab'
import { PasteGame } from '@/app/modes/analyze/PasteGame'
import type { GameReviewFlow } from '@/app/modes/analyze/useReview'
import { KifuNotes } from '@/app/modes/analyze/KifuNotes'
import { ReviewPane, type NextStep } from '@/app/modes/drill/ReviewPane'
import { OtherGames, YourGames } from '@/app/modes/drill/YourGames'
import { PlayOutCard } from '@/app/modes/lesson/finish/PlayOutCard'
import { JobLine } from '@/features/opponents/JobLine'
import { useRivalGame } from '@/features/opponents/useRivalGame'
import { useLearnView } from '@/app/modes/lesson/learnView'
import { LessonPane } from '@/app/modes/lesson/LessonPane'
import type { LearnActions } from '@/app/modes/lesson/LearnPage'
import { SheetRecall } from '@/features/sheets/SheetRecall'
import { StuckNow } from '@/features/sheets/StuckNow'
import { GoalHelp } from '@/features/small-games/ReviewPrompt'
import { smallGameAt } from '@/app/modes/lesson/finish/smallGames'
import type { SheetRecaller } from '@/features/sheets/useSheetRecall'
import { MateRoundPane } from '@/features/is-it-mate/MateRoundPane'
import type { MateRound } from '@/features/is-it-mate/useMateRound'
import { ThinkButton } from '@/features/think-with-me/ThinkCard'
import type { ThinkingRun } from '@/features/think-with-me/useThinking'
import { TesujiPane } from '@/app/modes/tesuji/TesujiPane'
import { TsumePane } from '@/app/modes/tsume/TsumePane'
import { ComingUp } from './ComingUp'
import { CoachPane } from './CoachPane'
import { EnginePane } from './EnginePane'
import { EvalGraph } from './EvalGraph'
import { FlowPane } from './FlowPane'
import { LookUp, useLookUp } from './LookUp'
import { Marks } from '@/app/ui/SideMark'
import { WindowGuard } from '@/app/ui/WindowGuard'
import { lazyWindow } from '@/app/ui/lazyWindow'
import { reloadBringsAi, reloadForAi } from '@/utils/isolation'

const LessonMap = lazyWindow(() => import('@/components/Flowchart').then((m) => ({ default: m.LessonMap })))
const GameReview = lazyWindow(() => import('@/app/modes/analyze/GameReview').then((m) => ({ default: m.GameReview })))
const GameReport = lazyWindow(() => import('@/app/dialogs/ReportDialog').then((m) => ({ default: m.GameReport })))

export type PanelModel = {
  rating: RatingProgress | null
  ratingPaused: boolean
  onToggleRating: () => void
  lesson: Lesson
  drill: Drill
  tsume: Tsume
  tesuji: TesujiTrainer
  recall: SheetRecaller
  mateRound: MateRound
  thinking: ThinkingRun
  learn: LearnActions
  onSheet: (id: string) => void
  nextStep?: NextStep
  spar: Spar
  watch: Watch
  analyze: AnalyzeGames
  mistakes: Mistakes
  evaluation: Evaluation
  candidateMoves: CandidateMoves
  insights: Insight[]
  flow: GameReviewFlow
  coach: Coach
  level: Level
  reply: Reply | null
  spoilerFree: boolean
  bookHere: BookMove[]
  bookLast: BookHit | null
  lanes: Lane[]
  lanesSfen: string
  onHoverLane: (usi: string | null) => void
  onBack: () => void
  onPlayAi: () => void
  backToGames?: () => void
  setConfirm: (confirm: Confirm) => void
  onReportRoute: (route: FixRoute) => void
  onReportExpand: () => void
  onReportPractice: (items: Mistake[]) => void
  onReturnTo: (mode: Mode) => void
  onReportLesson: (topicId: string) => void
  onReportCourse: (course: Course) => void
}

function EngineSection({ model }: { model: PanelModel }) {
  const { t } = useTranslation()
  const { mode, course, ai, assist, gameOver, toMove, sfen, userTurn, play } = useSession()
  const supported = useEngineSupported()
  const { spoilerFree, evaluation, bookHere } = model
  const live = ai && assist && !spoilerFree && !gameOver
  return (
    <>
      {!ai && (
        <div role="alert">
          <Muted>
            {t(
              !supported
                ? 'robust.engine.unsupported'
                : course?.noEngine
                  ? 'engine.disabledForLesson'
                  : `engine.positionUnavailable.${enginePositionIssue(sfen) ?? 'invalid'}`,
            )}
          </Muted>
          {!supported && reloadBringsAi() && <Button onClick={reloadForAi}>{t('robust.reload')}</Button>}
        </div>
      )}
      {ai && spoilerFree && <Muted>{t('app.theAiStaysQuietUntil')}</Muted>}
      {ai && !spoilerFree && gameOver && (
        <Muted>
          <Marks>{t('app.checkmateWon', { winner: t(toMove === 'sente' ? 'common.gote' : 'common.sente') })}</Marks>
        </Muted>
      )}
      {!assist && <Muted>{t(mode === 'spar' ? 'app.coachAfterGame' : 'app.helpIsOffTurnIt')}</Muted>}
      {live && (mode === 'lesson' || mode === 'drill') && <Note>{t('engine.lessonNote')}</Note>}
      {live && (
        <EnginePane
          sfen={sfen}
          toMove={toMove}
          analysis={evaluation.analysis}
          showBest={evaluation.showBest}
          setShowBest={evaluation.setShowBest}
          onPlay={play}
          canPlay={userTurn && mode !== 'lesson' && mode !== 'drill'}
          book={bookHere}
        />
      )}
    </>
  )
}

function CoachSection({ model }: { model: PanelModel }) {
  const { t } = useTranslation()
  const { mode, game, cursor, assist, preview, smallReview } = useSession()
  const { tesuji, recall, tsume, drill, spar, analyze, mistakes, evaluation, bookHere, onBack } = model
  const rivalGame = useRivalGame(spar)
  const lookUp = useLookUp()
  const small = mode === 'spar' && !!spar.small
  const coachFirst = useShortScreen()
  const ownRules = (mode === 'spar' && spar.ownRules) || (mode === 'analyze' && analyze.ownRules)
  const questions = ownRules ? (
    <GoalHelp race={smallGameAt(game.start)?.kind === 'race'} />
  ) : (
    (mode === 'spar' || (mode === 'analyze' && game.moves.length > 0)) && <StuckNow openId={lookUp.look?.sheet} onOpen={lookUp.toggle} />
  )
  const think = mode === 'spar' && <ThinkButton run={model.thinking} />
  const fold = mode === 'spar' && !ownRules && !spar.over
  const references = isGameMode(mode) && <LookUp state={lookUp} plan={!small && !(mode === 'analyze' && analyze.ownRules)} />
  const job = rivalGame?.job && (
    <styled.div mb="3" px="4" role="status">
      <JobLine game={rivalGame} />
    </styled.div>
  )
  return (
    <>
      {mode === 'analyze' && smallReview && !smallReview.active && (
        <>
          <styled.p m="0 0 {spacing.2}">{smallReview.summary}</styled.p>
          <Button id={smallReview.triggerId} variant="primary" minH="11" mb="2" onClick={smallReview.begin}>
            {smallReview.label}
          </Button>
        </>
      )}
      {!fold && !coachFirst && questions}
      {mode === 'tesuji' && recall.active && <SheetRecall recall={recall} onBack={model.onSheet} />}
      {mode === 'tesuji' && !recall.active && tesuji.drill && (
        <TesujiPane trainer={tesuji} drill={tesuji.drill} replaying={!!mistakes.mistake && mistakes.previewing} onBack={onBack} />
      )}
      {model.mateRound.active && <MateRoundPane round={model.mateRound} />}
      {mode === 'tsume' && tsume.tsume && <TsumePane trainer={tsume} tsume={tsume.tsume} banner={!!mistakes.mistake && !!preview} onBack={onBack} />}
      {mode === 'drill' && (
        <ReviewPane
          trainer={drill}
          mistakePreview={mistakes.previewing}
          nextStep={model.nextStep}
          onOpenGame={(g) => analyze.openSlot(g)}
          onReturn={drill.origin ? () => model.onReturnTo(drill.origin!) : undefined}
          onSheet={model.onSheet}
          onMates={() => model.learn.onLink({ kind: 'tsume', id: 'due' })}
          onLesson={() => model.onReturnTo('lesson')}
        />
      )}
      {!coachFirst && think}
      {mode === 'spar' && <PlayOutCard spar={spar} />}
      {!coachFirst && job}
      {mode === 'view' && <Note>{t('watch.description')}</Note>}
      {model.backToGames && (
        <BackLink
          minH="11"
          onClick={(event) => {
            model.backToGames?.()
            if (event.detail === 0) requestAnimationFrame(() => document.getElementById('explore-board')?.focus())
          }}
        >
          ‹ {t('nav.games')}
        </BackLink>
      )}
      {mode === 'analyze' && !game.moves.length && !model.backToGames && (
        <>
          <YourGames onOpen={analyze.openSlot} onPlay={model.onPlayAi} />
          <PasteGame onImport={analyze.importGame} />
        </>
      )}
      {mode === 'analyze' && analyze.gameNotes && <KifuNotes notes={analyze.gameNotes} moves={game.moves} ply={cursor} />}
      {mode === 'analyze' && analyze.ownRules && !smallReview && <Muted>{t('myGames.ownRules.text')}</Muted>}
      {(isGameMode(mode) || mode === 'view') && !assist && !(mode === 'spar' ? spar.unjudged : mode === 'analyze' && analyze.ownRules) && (
        <Muted>{t(mode === 'spar' ? 'app.coachAfterGame' : 'app.helpIsOffNoRatings')}</Muted>
      )}
      {(isGameMode(mode) || mode === 'view') && assist && (
        <CoachPane insights={model.insights} coach={model.coach} over={spar.over} onLesson={model.onReportLesson} bookHere={bookHere} />
      )}
      {coachFirst && (
        <>
          {job}
          {!fold && questions}
          {think}
        </>
      )}
      {fold ? (
        <styled.details mb="3">
          <styled.summary minH="11" alignContent="center" cursor="pointer" fontWeight="bold">
            {t('sheets.stuck')}
          </styled.summary>
          {questions}
          {references}
          {assist && <MoveCounts />}
        </styled.details>
      ) : (
        references
      )}
      {mode === 'spar' && assist && !spar.replaying && model.level !== 'new' && !small && !model.thinking.open && <ComingUp />}
      {isGameMode(mode) && assist && !spar.replaying && !model.thinking.open && (
        <CandidateMoveChoices model={model.candidateMoves} error={evaluation.error} book={bookHere} />
      )}
      {!fold && isGameMode(mode) && assist && <MoveCounts />}
    </>
  )
}

function MoveCounts() {
  const { t } = useTranslation()
  const { game, sfens, userSide } = useSession()
  useReviewVersion()
  const counts = new Map<Label, number>()
  let total = 0
  for (const [i, usi] of game.moves.entries()) {
    if (turnSide(sfens[i]) !== userSide) continue
    total++
    const review = cachedReview(sfens[i], usi)
    if (review) counts.set(review.label, (counts.get(review.label) ?? 0) + 1)
  }
  const rated = [...counts.values()].reduce((sum, count) => sum + count, 0)
  if (rated === 0) return null
  return (
    <CountsSection>
      <CountsHeading>{t('lesson.yourMoves', { value: rated, total })}</CountsHeading>
      <styled.dl display="grid" gridTemplateColumns="repeat(2, minmax(0, 1fr))" gap="{spacing.1} {spacing.3}" m="{spacing.2} 0 0">
        {(Object.entries(LABELS) as [Label, (typeof LABELS)[Label]][])
          .filter(([label]) => counts.has(label))
          .map(([label, meta]) => (
            <styled.div key={label} display="flex" justifyContent="space-between" gap="1" style={{ ['--label' as string]: meta.color }}>
              <dt>
                <styled.span
                  display="inline-block"
                  whiteSpace="nowrap"
                  ml="1.5"
                  color="light-dark(color-mix(in srgb, var(--label) 55%, #000), var(--label))"
                  fontFamily="sans"
                  fontWeight="bold"
                  fontSize="xs"
                >
                  {meta.symbol}
                </styled.span>{' '}
                {meta.text}
              </dt>
              <styled.dd m="0" fontVariantNumeric="tabular-nums">
                {counts.get(label)}
              </styled.dd>
            </styled.div>
          ))}
      </styled.dl>
    </CountsSection>
  )
}

function FlowSection({ model }: { model: PanelModel }) {
  const { t } = useTranslation()
  const { mode, ai, assist, gameOver, startPreview } = useSession()
  const { spoilerFree, lanes, lanesSfen, onHoverLane, evaluation } = model
  return (
    <>
      {spoilerFree && <Muted>{t('app.findTheMoveYourselfFirst')}</Muted>}
      {!spoilerFree && gameOver && <Muted>{t('app.theGameIsOverCheckmate')}</Muted>}
      {!assist && <Muted>{t(mode === 'spar' ? 'app.coachAfterGame' : 'app.helpIsOffTurnIt2')}</Muted>}
      {assist && !spoilerFree && !gameOver && (lanes.length > 0 || (ai && !evaluation.error)) && (
        <FlowPane lanes={lanes} sfen={lanesSfen} onPreview={(moves, title) => startPreview(moves, title)} onHover={onHoverLane} />
      )}
    </>
  )
}

type PanelBodyProps = {
  panel: ReturnType<typeof useTabPanel>
  tab: Tab
  model: PanelModel
  lessonHelp?: ReactNode
  overlays?: boolean
}

export function PanelBody({ panel, tab, model, lessonHelp, overlays = true }: PanelBodyProps) {
  const { t } = useTranslation()
  const session = useSession()
  useReviewVersion()
  const { mode, course, game, sfens, sfen, cursor, setCursor, selection, ai, assist, userSide, nodes, play } = session
  const { lesson, tsume, drill, mistakes, evaluation, level, reply, bookLast, onBack } = model
  const [choice, choose] = useGameChoice(model.analyze)
  const viewer = mode === 'spar' || (mode === 'analyze' && model.analyze.sideKnown && model.analyze.mine) ? userSide : undefined
  const line = mode === 'analyze' && tab === 'report' ? model.flow.line : { game, sfens, ply: cursor, show: setCursor }
  const { castle } = useLearnView()
  const guide = overlays && !session.study.simple && level === 'new' && selection && !model.flow.busy && !(mode === 'lesson' && (course || castle)) && (
    <PieceGuide sfen={sfen} from={selection.from} color={selection.color} />
  )
  const region = session.study.simple
    ? { id: panel.id, role: 'region', tabIndex: 0, 'aria-label': t(mode === 'lesson' ? 'app.lesson' : `modes.${mode}.name`) }
    : panel
  const key = `${mode}|${course?.id ?? ''}|${lesson.lessonMode}|${tab}|${tsume.tsume?.problem.id ?? ''}|${drill.drill?.index ?? ''}`
  const report = (
    <GameReport
      key={game.start}
      game={line.game}
      userSide={userSide}
      rate={false}
      ended={mode !== 'spar' || model.spar.over}
      choice={choice}
      onChoose={choose}
      progress={model.rating}
      onShow={(ply) => line.show(ply - 1)}
      onRoute={model.onReportRoute}
      onExpand={model.onReportExpand}
      onPractice={model.onReportPractice}
      onLesson={model.onReportLesson}
    />
  )
  const otherGames = mode === 'analyze' && game.moves.length > 0 && !model.flow.busy && (
    <OtherGames key={model.analyze.slotId} openId={model.analyze.slotId} onOpen={model.analyze.openSlot} />
  )
  return (
    <>
      {(tab === 'moves' || (tab === 'report' && !(mode === 'analyze' && (model.flow.busy || !model.analyze.sideKnown)))) &&
        ai &&
        assist &&
        game.moves.length > 0 &&
        (isGameMode(mode) || mode === 'view') && (
          <PinnedGraph>
            <EvalGraph
              values={line.sfens.map((s) => evaluation.evals[strip(s)])}
              labels={line.sfens.map((_, i) =>
                i > 0 && (!viewer || turnSide(line.sfens[i - 1]) === viewer) ? cachedReview(line.sfens[i - 1], line.game.moves[i - 1])?.label : undefined,
              )}
              viewer={viewer}
              ply={line.ply}
              onJump={line.show}
            />
          </PinnedGraph>
        )}
      <PanelContent {...region} className="app-panel-body" key={key}>
        {tab === 'coach' && otherGames}
        {tab === 'engine' && mode === 'analyze' && model.analyze.ownRules && <Muted>{t('myGames.ownRules.text')}</Muted>}
        {tab === 'engine' && !(mode === 'analyze' && model.analyze.ownRules) && (
          <>
            <EngineSection model={model} />
            <FlowSection model={model} />
          </>
        )}
        {tab === 'report' && isGameMode(mode) && game.moves.length > 0 && (
          <WindowGuard fallback={<PanelSkeleton />}>
            {mode === 'analyze' ? (
              <GameReview
                flow={model.flow}
                games={model.analyze}
                progress={model.rating}
                onLesson={model.onReportLesson}
                onCourse={model.onReportCourse}
                onPractice={model.onReportPractice}
              >
                {report}
              </GameReview>
            ) : (
              report
            )}
          </WindowGuard>
        )}
        {tab === 'report' && otherGames}
        {tab === 'coach' && mode === 'lesson' && (
          <LessonPane
            lesson={lesson}
            mistake={mistakes.mistake}
            mistakePreview={mistakes.previewing}
            level={level}
            reply={reply}
            onPlayReply={play}
            lastNote={bookLast?.branch.note}
            onPlayOut={model.spar.playOut}
            learn={model.learn}
            onBack={onBack}
          />
        )}
        {overlays && lesson.mapOpen && course && (
          <WindowGuard onClose={() => lesson.setMapOpen(false)}>
            <LessonMap course={course} currentNodeId={nodes?.get(strip(sfen))?.id ?? null} onJump={lesson.jumpTo} onClose={() => lesson.setMapOpen(false)} />
          </WindowGuard>
        )}
        {tab === 'coach' && <CoachSection model={model} />}
        {lessonHelp}
        {tab === 'moves' && <MovesTab model={model} />}
        {mode === 'drill' && guide && <Box pt="2">{guide}</Box>}
      </PanelContent>
      {mode !== 'drill' && guide && (
        <Box flex="none" px="4" pt="2">
          {guide}
        </Box>
      )}
    </>
  )
}
