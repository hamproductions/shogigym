type LessonBranch<Node> = { kind: string; slip?: boolean; child?: Node | null }
type LessonPosition<Node> = { sfen: string; branches: LessonBranch<Node>[] }

export const isLessonAnswer = (move: { kind: string; slip?: boolean }) => move.kind !== 'deviation' && !move.slip

export function walkQuestions<Node extends LessonPosition<Node>>(
  root: Node,
  side: 'sente' | 'gote',
  leadIn: number,
  visit: (node: Node, depth: number) => void,
) {
  const turn = side === 'sente' ? 'b' : 'w'
  const walk = (node: Node, depth: number) => {
    const mine = node.sfen.split(' ')[1] === turn
    const question = mine && node.branches.some(isLessonAnswer)
    if (question && depth >= leadIn) visit(node, depth)
    if (mine && !question) {
      const example = node.branches.find((move) => move.kind === 'main') ?? node.branches.find((move) => move.kind !== 'deviation')
      if (example?.child) walk(example.child, depth + 1)
      return
    }
    for (const move of node.branches) {
      if (move.child && move.kind !== 'deviation' && !(mine && move.slip)) walk(move.child, depth + 1)
    }
  }
  walk(root, 0)
}
