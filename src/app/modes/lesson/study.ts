import { lineOf, setupOf, strip } from '@/utils/book'
import { positionOf } from '@/utils/shogi'
import { isLessonAnswer } from '@/utils/lessonMoves'
import { sideToMove, type Course, type JosekiMove, type JosekiNode } from '@/utils/model'

export function studyBranch(course: Course, node?: JosekiNode) {
  if (!node || sideToMove(node) !== course.userSide) return
  const main = node.branches.find((branch) => branch.kind === 'main' && branch.ask && isLessonAnswer(branch))
  if (main || node.branches.length < 2 || setupOf(course)?.path) return main
  return node.branches.find((branch) => branch.child && isLessonAnswer(branch))
}

export function studyQuestion(branch: JosekiMove, choices: number, lang: string) {
  if (branch.ask) return lang === 'ja' ? branch.ask : (branch.askEn ?? branch.ask)
  if (choices > 1) return lang === 'ja' ? '指し方は一つではありません。どう指しますか？' : 'More than one move works. What would you play?'
  return lang === 'ja' ? '相手の次の手を考えて、どう指しますか？' : 'What would you play? Think about their reply.'
}

export function openingSetup(course: Course) {
  const path: string[] = []
  for (const { node, usi } of lineOf(course, []).steps) {
    if (studyBranch(course, node)) return path.length > 1 ? path : undefined
    path.push(usi)
  }
}

export const answerKeyOf = (node: JosekiNode, ply: number) => `${ply}:${strip(positionOf(node.sfen).sfen)}`

export function playedOpening(course: Course, moves: string[], quiz: boolean, answered: string[]) {
  const { steps } = lineOf(course, moves)
  if (steps.length !== moves.length || steps.some((step, ply) => step.usi !== moves[ply])) return false
  return steps.some(({ node }, ply) => (quiz || studyBranch(course, node)) && answered.includes(answerKeyOf(node, ply)))
}
