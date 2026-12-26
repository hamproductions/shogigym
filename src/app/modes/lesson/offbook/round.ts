import { useMemo, useSyncExternalStore } from 'react'
import { goodBranches, mainBranch, quizReply, replyWeight, setupOf, strip } from '@/utils/book'
import { lessonLeadIn } from '@/utils/lessonLeadIn'
import { isLessonAnswer } from '@/utils/lessonMoves'
import { sideToMove, type Course, type JosekiMove, type JosekiNode } from '@/utils/model'

export type Surprise = { node: JosekiNode; reply: JosekiMove; path: string[] }
export type Left = Surprise & { answer?: JosekiMove; end?: JosekiNode; back: boolean }
type Round = { courseId: string; path: string[] }

let round: Round | null = null
const listeners = new Set<() => void>()

export function setRound(next: Round | null) {
  if (round === next) return
  round = next
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function mainPath(course: Course) {
  const nodes = [course.root]
  const moves: string[] = []
  for (let branch = mainBranch(course.root); branch?.child; branch = mainBranch(branch.child)) {
    moves.push(branch.usi)
    nodes.push(branch.child)
  }
  return { nodes, moves }
}

export function surprisesOf(course: Course): Surprise[] {
  const { nodes, moves } = mainPath(course)
  const from = setupOf(course)?.path ? lessonLeadIn(course.root).length : 0
  return nodes.flatMap((node, ply) =>
    ply < from || sideToMove(node) === course.userSide
      ? []
      : goodBranches(node)
          .filter((reply) => reply.usi !== moves[ply] && reply.child?.branches.some(isLessonAnswer))
          .map((reply) => ({ node, reply, path: [...moves.slice(0, ply), reply.usi] })),
  )
}

export function pickSurprise(course: Course, last?: string[], random = Math.random): Surprise | undefined {
  const all = surprisesOf(course)
  const others = all.filter(({ path }) => path.length > 1 && path.join() !== last?.join())
  const choices = others.length ? others : all
  const weights = choices.map(({ node, reply }) => replyWeight(course, node, reply))
  let at = random() * weights.reduce((sum, weight) => sum + weight, 0)
  return choices.find((_, i) => (at -= weights[i]) <= 0) ?? choices[0]
}

export function leftBook(course: Course, moves: readonly string[]): Left | null {
  let node: JosekiNode = course.root
  let left: Surprise | null = null
  let answer: JosekiMove | undefined
  const book = new Set(mainPath(course).nodes.map(({ sfen }) => strip(sfen)))
  let back = false
  for (const [ply, usi] of moves.entries()) {
    const branch = node.branches.find((option) => option.usi === usi)
    if (!branch?.child) return left && { ...left, answer, back }
    if (left) answer ??= branch
    else if (sideToMove(node) !== course.userSide && usi !== mainBranch(node)?.usi) left = { node, reply: branch, path: moves.slice(0, ply + 1) }
    node = branch.child
    if (answer && book.has(strip(node.sfen))) back = true
  }
  return left && { ...left, answer, back, end: node }
}

export function roundReply(path: readonly string[], course: Course, node: JosekiNode | undefined, moves: readonly string[]) {
  if (moves.length >= path.length) return mainBranch(node)
  if (moves.some((usi, ply) => path[ply] !== usi)) return leftBook(course, moves) ? mainBranch(node) : quizReply(course, node)
  return node?.branches.find((branch) => branch.usi === path[moves.length]) ?? mainBranch(node)
}

export const roundQuestion = ({ reply }: Left) => (reply.slip ? 'offBook.round.what' : 'offBook.round.other')

export type RoundView = { path: string[]; left: Left | null; asking: boolean; over: boolean }

export function useRound(course: Course | null | undefined, moves: readonly string[]): RoundView | null {
  const current = useSyncExternalStore(
    subscribe,
    () => round,
    () => null,
  )
  const path = course && current?.courseId === course.id ? current.path : null
  return useMemo(() => {
    if (!path || !course) return null
    const left = leftBook(course, moves)
    const answered = !!left?.answer
    return { path, left, asking: !!left && !answered, over: answered && (left.back || !mainBranch(left.end)) }
  }, [path, course, moves])
}
