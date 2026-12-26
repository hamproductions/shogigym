import { InitialPositionSFEN, PieceType } from 'tsshogi'
import { LONG_BREAK, dayLog, daysAway, practisedOn } from '@/app/daily'
import { finishedChapters } from '@/data/curriculum'
import { goodBranches, lineOf } from '@/utils/book'
import { isLessonAnswer } from '@/utils/lessonMoves'
import { courseById, courseLoaded, loadCourses, sideToMove, type Course } from '@/utils/model'
import { isMate, positionOf } from '@/utils/shogi'
import { cardKey } from '@/utils/srs'
import type { MoveItem } from './cards'

const LAST_CHAPTERS = 6

const lastChapters = () =>
  [...finishedChapters()]
    .slice(-LAST_CHAPTERS)
    .reverse()
    .flatMap((id) => courseById(id) ?? [])

function lastMove(course: Course): MoveItem | undefined {
  const { steps } = lineOf(course, [])
  const at = steps.findLastIndex(({ node }) => sideToMove(node) === course.userSide && node.branches.some(isLessonAnswer))
  if (at < 0 || steps[at].node.sfen === InitialPositionSFEN.STANDARD) return undefined
  const { node, usi } = steps[at]
  const accept = [
    usi,
    ...goodBranches(node)
      .filter(isLessonAnswer)
      .map((branch) => branch.usi),
  ]
  return { kind: 'win', key: cardKey('win', course.id), course, node, moves: steps.slice(0, at).map((step) => step.usi), accept: [...new Set(accept)] }
}

/** A move that ends in something to see: a mate, a promotion, a piece won or a finished castle. */
function isFinish({ course, node, accept: [usi] }: MoveItem) {
  const move = positionOf(node.sfen).createMoveByUSI(usi)
  const won = move?.capturedPieceType && move.capturedPieceType !== PieceType.PAWN
  return isMate(node.sfen, usi) || usi.endsWith('+') || !!won || course.setupId.startsWith('lesson-castles-')
}

const onBreak = (now: number) => !practisedOn(dayLog()) && daysAway(now) >= LONG_BREAK

export const loadComeback = (now = Date.now()) => (onBreak(now) ? loadCourses(lastChapters()) : Promise.resolve())

export function comeback(now = Date.now()): MoveItem | undefined {
  if (!onBreak(now)) return undefined
  const moves = lastChapters()
    .filter(courseLoaded)
    .flatMap((course) => lastMove(course) ?? [])
  return moves.find(isFinish) ?? moves[0]
}
