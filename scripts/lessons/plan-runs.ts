export type Node = { sfen: string; branches: { usi: string; kind: string; child?: Node }[] }
export type Course = { id: string; mySide: string; userSide?: string; myStrategy: string; root: Node }

const SHOWN = 8

function mainLine({ root }: Course) {
  const line: { sfen: string; usi?: string }[] = []
  let node: Node | undefined = root
  while (node) {
    const next: Node['branches'][number] | undefined = node.branches.find((b) => b.kind === 'main') ?? node.branches.find((b) => b.kind !== 'deviation')
    line.push({ sfen: node.sfen, usi: next?.usi })
    node = next?.child
  }
  return line
}

type Asked = { side: string; yours: string[]; showsSign: (sfen: string) => boolean }
type Place = { course: string; ply: number }

const bare = (usi: string) => usi.slice(0, 4)

/** The last moves before the learner plays the first arrow of the chart in a real line, best where the sign of the branch is on the board. Later arrows count only when no line plays the first one. */
export function runOf(places: Place[], { side, yours, showsSign }: Asked, courses: Map<string, Course>) {
  const turn = side === 'sente' ? 'b' : 'w'
  const found = places.flatMap(({ course: id, ply: from }) => {
    const course = courses.get(id)
    if (!course || (course.userSide ?? course.mySide) !== side) return []
    const line = mainLine(course)
    return line.flatMap(({ sfen, usi }, at) => {
      const arrow = usi ? yours.findIndex((entry) => bare(entry) === bare(usi)) : -1
      if (at < from || arrow < 0 || sfen.split(' ')[1] !== turn) return []
      return [{ line, at, answer: usi!, rank: (arrow ? 2 : 0) + (showsSign(sfen) ? 0 : 1) }]
    })
  })
  const [best] = found.toSorted((a, b) => a.rank - b.rank)
  if (!best) return undefined
  const start = Math.max(0, best.at - SHOWN)
  return { start: best.line[start].sfen, moves: best.line.slice(start, best.at).flatMap(({ usi }) => usi ?? []), answer: best.answer }
}
