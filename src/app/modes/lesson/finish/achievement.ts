import { setupOf, strip, timesSeen } from '@/utils/book'
import { lessonLeadIn } from '@/utils/lessonLeadIn'
import { isLessonAnswer } from '@/utils/lessonMoves'
import { sideToMove, type Course, type JosekiNode } from '@/utils/model'
import { positionOf } from '@/utils/shogi'
import { taskRecords } from '../tasks/records'
import type { Lesson } from '../useLesson'

export type Achievement = { found: number; total: number; stars: number }

const starsFor = (found: number, total: number) => (total === 0 ? 0 : found === total ? 3 : found * 2 >= total ? 2 : 1)

function questionsOn(course: Course, moves: string[]) {
  const keys: string[] = []
  const skipped = setupOf(course)?.path ? lessonLeadIn(course.root).length : 0
  let node: JosekiNode | null | undefined = course.root
  for (const [ply, usi] of moves.entries()) {
    if (!node) break
    const asked = node.branches.some((branch) => branch.kind === 'main' && branch.ask)
    if (asked && ply >= skipped && sideToMove(node) === course.userSide) keys.push(`${ply}:${strip(positionOf(node.sfen).sfen)}`)
    node = node.branches.find((branch) => branch.usi === usi)?.child
  }
  return keys
}

function tasksOn(course: Course, moves: string[]) {
  const nodes: JosekiNode[] = [course.root]
  for (const usi of moves) {
    const next = nodes.at(-1)!.branches.find((branch) => branch.usi === usi)?.child
    if (next) nodes.push(next)
    else break
  }
  return nodes.flatMap((node) => node.figures?.flatMap((figure) => (figure.task ? [`${course.id}:${figure.id}`] : [])) ?? [])
}

export function achievementOf(course: Course, lesson: Lesson, moves: string[]): Achievement {
  if (lesson.lessonMode === 'quiz') {
    const { right, retried = 0, shown = 0 } = lesson.score
    const total = right + retried + shown
    return { found: right, total, stars: starsFor(right, total) }
  }
  const tasks = tasksOn(course, moves)
  const { answered, missed, shown } = lesson.attempts()
  const keys = questionsOn(course, moves)
  const records = taskRecords()
  const solved = tasks.filter((id) => records[id] > 0).length
  const found = solved + keys.filter((key) => answered.includes(key) && !missed.includes(key) && !shown.includes(key)).length
  const total = keys.length + tasks.length
  return { found, total, stars: starsFor(found, total) }
}

export function otherReplies(course: Course, moves: string[]) {
  const replies: { id: string; ply: number; sfen: string; usi: string; seen: boolean }[] = []
  let node: JosekiNode | null | undefined = course.root
  for (const [ply, usi] of moves.entries()) {
    if (!node) break
    if (sideToMove(node) !== course.userSide)
      for (const branch of node.branches)
        if (branch.usi !== usi && branch.kind !== 'deviation' && branch.child?.branches.some(isLessonAnswer))
          replies.push({ id: branch.child.id, ply: ply + 1, sfen: node.sfen, usi: branch.usi, seen: timesSeen(course, node, branch.usi) > 0 })
    node = node.branches.find((branch) => branch.usi === usi)?.child
  }
  return [...replies.filter(({ seen }) => !seen), ...replies.filter(({ seen }) => seen)]
}
