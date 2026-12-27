import type { Course } from '@/utils/model'

const BEFORE_NOTATION = /^lesson-rules-(game|moves|setup)$/

/** The unit about setting up the board teaches how a square and a move are written; until then the texts do without. */
export const readsNotation = ({ setupId }: Pick<Course, 'setupId'>) => !BEFORE_NOTATION.test(setupId)

export const isFirstGame = (course: Course | null) => course?.setupId === 'lesson-rules-game'

export function firstGameCue(course: Course | null, expected: string, played: string) {
  switch (course?.baseId) {
    case 'lesson-rules-game-1':
      if (expected === '2g2f') return 'rookPawn'
      if (expected === '2f2e') return 'advancedPawn'
      break
    case 'lesson-rules-game-2':
      if (expected === '4e4d') return 'pawnCapture'
      if (expected === '7f7e') return played.startsWith('P*') ? 'dropOrTake' : 'theirPawn'
      break
    case 'lesson-rules-game-3':
      if (expected === 'P*1e') return played.startsWith('P*') ? 'faceKnight' : 'fromStand'
      if (expected === '2g2f') return played === '1e1d' ? 'emptySquare' : 'knightJump'
      break
    case 'lesson-rules-game-4':
      if (expected === 'G*3b') return played.startsWith('G*') ? 'guardGold' : 'goldInHand'
  }
}

export type FirstGameCue = NonNullable<ReturnType<typeof firstGameCue>>
