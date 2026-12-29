import { forcesMate, inCheck, legalMoves, matingMoves, parse, write } from './rules.mjs'
import { lessons, nodes } from './collect.mjs'

for (const course of lessons()) {
  const learner = course.userSide === 'gote' ? -1 : 1
  for (const { node, path } of nodes(course)) {
    let at = course.root
    let wrong = false
    for (const usi of path) {
      const side = parse(at.sfen).turn
      const branch = at.branches.find((option) => option.usi === usi)
      if (branch.kind === 'deviation' && side === learner) wrong = true
      at = branch.child
    }
    if (!wrong || node.branches?.length) continue
    const position = parse(node.sfen)
    if (position.turn !== learner || inCheck(position) || !forcesMate(position, 3)) continue
    console.log(
      `${course.id} [${path.join(' ')}] still mates: ${matingMoves(position, 1).join(' ') || `in three with ${matingMoves(position, 3).join(' ')}`} of ${legalMoves(position).length} | ${write(position)} | ${node.comment} | ${node.commentEn}`,
    )
  }
}
