import type { Course } from '@/utils/model'

const BEFORE_NOTATION = /^lesson-rules-(game|moves|setup)$/

/** The unit about setting up the board teaches how a square and a move are written; until then the texts do without. */
export const readsNotation = ({ setupId }: Pick<Course, 'setupId'>) => !BEFORE_NOTATION.test(setupId)

export function pawnCue(course: Course | null, move: string) {
  if (course?.baseId !== 'lesson-rules-game-1') return undefined
  return move === '2g2f' ? 'rookPawn' : move === '2f2e' ? 'advancedPawn' : undefined
}
