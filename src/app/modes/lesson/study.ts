import { lineOf, setupOf, strip } from '@/utils/book'
import { lessonLeadIn } from '@/utils/lessonLeadIn'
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

export function lineProgress(course: Course, moves: string[], cursor: number, quiz: boolean, answered: string[]) {
  const guided = !!setupOf(course)?.path
  const from = guided ? lessonLeadIn(course.root).length : 0
  const { steps } = lineOf(course, moves)
  const mine = steps
    .map((step, ply) => ({ ...step, ply }))
    .filter(({ node, ply }) => ply >= from && sideToMove(node) === course.userSide && node.branches.some(isLessonAnswer))
  const questions = guided || quiz ? [] : mine.filter(({ node }) => studyBranch(course, node))
  const counted = questions.length ? questions : mine
  const done = counted.filter(({ node, usi, ply }) => ply < cursor && moves[ply] === usi && (guided || answered.includes(answerKeyOf(node, ply)))).length
  const complete = done > 0 && done === counted.length && steps.length === cursor && steps.every(({ usi }, ply) => moves[ply] === usi)
  return { done, total: counted.length, questions: questions.length > 0, complete }
}
