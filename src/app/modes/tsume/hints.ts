import { isMixed } from './firstMates'
import type { TsumeState } from './state'

export type HintStep = 'exits' | 'piece' | 'arrow'

export const ownMovesLeft = ({ problem, good }: TsumeState) => (problem.mate + 1) / 2 - good

function hintSteps(state: TsumeState): HintStep[] {
  const { group } = state.problem
  const pieceIsKnown = !!group && !isMixed(group)
  return [...(ownMovesLeft(state) === 1 ? ['exits' as const] : []), ...(pieceIsKnown ? [] : ['piece' as const]), 'arrow']
}

export function hintStep(state: TsumeState): HintStep | undefined {
  const steps = hintSteps(state)
  return steps[Math.min(state.hint, steps.length) - 1]
}

export const hintsLeft = (state: TsumeState) => state.hint < hintSteps(state).length
