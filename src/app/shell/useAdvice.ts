import { useCandidateMoves } from '@/app/hooks/useCandidateMoves'
import { useCoach } from '@/app/hooks/useCoach'
import { useThinking } from '@/features/think-with-me/useThinking'
import { useAiTrouble } from '@/app/hooks/useEngineTrouble'
import { playsLikeHuman } from '@/utils/opponentMove'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { AppModes } from './useModes'

type AdviceInput = { session: BoardSession; modes: AppModes; pendingFurigoma: boolean }

export function useAdvice({ session, modes, pendingFurigoma }: AdviceInput) {
  const { mode, game } = session
  const { board, evaluation, insights, recall, lesson, drill, tsume, tesuji, reviewFlow, spar } = modes
  const spoilerFree =
    board.smallReview?.active ||
    (recall.active ? recall.hidesAnswer : lesson.hidesAnswer || drill.hidesAnswer || tsume.hidesAnswer || tesuji.hidesAnswer || reviewFlow.hidesAnswer)
  const candidateMoves = useCandidateMoves(
    board,
    evaluation.analysis,
    !spoilerFree && !spar.replaying && (mode !== 'spar' || (!spar.halted && !spar.newGameOpen && !spar.over)) && !pendingFurigoma,
  )
  const says = useCoach(board, {
    insights,
    analysis: evaluation.analysis,
    reads: board.ai && !evaluation.error,
    live: spar.live,
    exchange: spar.exchange,
    retry: spar.retry,
    replaying: spar.replaying,
    erred: spar.erred,
    takeBack: spar.takeBack,
    over: mode === 'spar' && spar.over,
    spoilerFree,
  })
  const thinking = useThinking(session, !spar.over && !spar.halted && !spar.small && !pendingFurigoma)
  const human = playsLikeHuman(spar.config.opponent)
  const trouble = useAiTrouble({
    needed: mode === 'view' || (mode === 'spar' && !spar.over && !human) || (mode === 'analyze' && !modes.analyze.ownRules && game.moves.length > 0),
    waiting: mode === 'spar' && spar.aiThinking,
    easier: mode === 'spar' ? () => spar.setConfig((config) => ({ ...config, opponent: 'learner' })) : undefined,
  })
  return { spoilerFree, candidateMoves, says, thinking, trouble }
}
