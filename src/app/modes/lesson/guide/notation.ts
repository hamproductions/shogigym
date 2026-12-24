import type { Course } from '@/utils/model'

const BEFORE_NOTATION = /^lesson-rules-(game|moves|setup)$/

/** The unit about setting up the board teaches how a square and a move are written; until then the texts do without. */
export const readsNotation = ({ setupId }: Pick<Course, 'setupId'>) => !BEFORE_NOTATION.test(setupId)
