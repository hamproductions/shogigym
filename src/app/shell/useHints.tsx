import { BoardHints } from '@/app/modes/welcome/BoardHints'
import { Hint } from '@/app/modes/welcome/Hint'
import { isStrategyUnit } from '@/app/modes/lesson/finish/beginner'
import { useShortScreen } from '@/app/hooks/useShortScreen'
import { ControlKey } from '@/features/control-map/ControlKey'
import { PieceHelpCard } from '@/features/piece-help/PieceHelpCard'
import { usePieceHelp } from '@/features/piece-help/usePieceHelp'
import { ThinkCard } from '@/features/think-with-me/ThinkCard'
import { CheckStrip, MateRoundStrip } from '@/features/is-it-mate/CheckStrip'
import { BranchStrip } from '@/features/which-one/BranchAnswers'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Coach } from '@/app/hooks/useCoach'
import type { ThinkingRun } from '@/features/think-with-me/useThinking'
import type { AppModes } from './useModes'

type HintsInput = {
  session: BoardSession
  modes: AppModes
  says: Coach
  thinking: ThinkingRun
  barInPanel: boolean
}

export function useHints({ session, modes, says, thinking, barInPanel }: HintsInput) {
  const { mode, course, game } = session
  const { lesson, levels, spar, board, training, view, analyze, layout, mistakes, mateRound, drill } = modes
  const chapterOver = lesson.done && lesson.readingComplete && !lesson.task.visible
  const quiz = mode === 'lesson' && !!course && lesson.lessonMode === 'quiz'
  const strategy = mode === 'lesson' && !!course && isStrategyUnit(course)
  const help = usePieceHelp({
    courseId: mode === 'lesson' ? course?.id : undefined,
    resting: mode === 'lesson' ? !course || chapterOver : mode === 'spar' && !game.moves.length,
  })
  const helpCard = !levels.welcome && (help.intro || help.codes.length > 0) && <PieceHelpCard help={help} />
  const hints =
    !board.smallReview?.active &&
    (helpCard ||
      (levels.level === 'new' &&
        !levels.welcome &&
        !says.question &&
        !says.message?.linked &&
        !quiz &&
        (strategy ? (
          <>
            <Hint id="promote" when={!!session.promotion} />
            <Hint id="hand" when={lesson.arrows.some(({ usi }) => usi[1] === '*')} />
          </>
        ) : (
          <BoardHints spar={spar} coachSays={board.assist ? says.message?.kind : undefined} lessonDone={lesson.done} onTeach={training.request} />
        ))))
  const controlKey = view.showControl && (
    <ControlKey sidesKnown={mode !== 'view' && (mode !== 'analyze' || analyze.sideKnown)} onClose={() => view.setShowControl(false)} />
  )
  const hintsInPanel = barInPanel || mode === 'lesson' || (layout.compact && layout.drawer)
  const keyInPanel = barInPanel || (layout.compact && layout.drawer)
  const hintInStrip = !hintsInPanel && layout.compact
  const lowScreen = useShortScreen()
  const hintWaits = lowScreen
    ? lesson.questionOpen || lesson.task.open || mistakes.previewing || (mode === 'spar' && board.assist && !!(says.message || says.question))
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
  return { helpCard, hints, controlKey, hintsInPanel, keyInPanel, hintInStrip, hintWaits, answerStrip }
}
