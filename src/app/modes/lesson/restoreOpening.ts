import type { Snapshot } from '@/app/hooks/useModeSwitch'
import { strip } from '@/utils/book'
import type { Course } from '@/utils/model'
import { sfenAfter } from '@/utils/notation'
import { surprisesOf } from './offbook/round'

export const OPENING_VERSION = 1

const earlyAttack = new Set(['shikenbisha-vs-45hayashikake--gote-1', 'shikenbisha-vs-45hayashikake--gote-2'])
const common = ['7g7f', '3c3d', '2g2f', '4c4d', '2f2e']
const rookFirst = [...common, '8b4b', '4g4f', '2b3c']
const bishopFirst = [...common, '2b3c', '4g4f', '8b4b']

function updateLine(moves: string[]) {
  if (moves.length <= common.length || !rookFirst.slice(0, moves.length).every((usi, i) => moves[i] === usi)) return moves
  return moves.length < rookFirst.length ? [...common] : [...bishopFirst, ...moves.slice(rookFirst.length)]
}

function correctedAttempts(start: string, attempts: NonNullable<Snapshot['lessonAttempts']>) {
  const key = (line: string[], ply: number) => `${ply}:${strip(sfenAfter(start, line.slice(0, ply)))}`
  const keys = new Map([5, 6, 7].map((ply) => [key(rookFirst, ply), key(bishopFirst, bishopFirst.indexOf(rookFirst[ply]))]))
  const update = (entries: string[]) => entries.map((entry) => keys.get(entry) ?? entry)
  return {
    answered: update(attempts.answered),
    missed: update(attempts.missed),
    shown: attempts.shown && update(attempts.shown),
    revealed: attempts.revealed && update(attempts.revealed),
  }
}

function beforeMistake(course: Course, moves: string[]) {
  if (!course.mirrored) return moves
  let node = course.root
  for (const [ply, usi] of moves.entries()) {
    const next = node.branches.find((branch) => branch.usi === usi)
    if (next?.kind === 'deviation' && next.slip) return moves.slice(0, ply)
    if (!next?.child) break
    node = next.child
  }
  return moves
}

export function restoreOpening(snapshot: Snapshot | undefined, version = 0): Snapshot | undefined {
  if (!snapshot?.course || version >= OPENING_VERSION) return snapshot
  const { course, game, round, lessonAttempts } = snapshot
  const reordered = earlyAttack.has(course.baseId)
  if (!course.mirrored && !reordered) return snapshot
  const moves = beforeMistake(course, reordered ? updateLine(game.moves) : game.moves)
  const path = round && reordered ? updateLine(round) : round
  const nextRound = path && surprisesOf(course).some((reply) => reply.path.join() === path.join()) ? path : undefined
  if (moves === game.moves && nextRound === round && !reordered) return snapshot
  return {
    ...snapshot,
    game: { ...game, moves },
    cursor: moves.length,
    revisedOpening: moves.length < game.moves.length,
    round: nextRound,
    lessonAttempts: reordered && lessonAttempts ? correctedAttempts(game.start, lessonAttempts) : lessonAttempts,
  }
}
