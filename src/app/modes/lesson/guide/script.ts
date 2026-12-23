import type { Course, JosekiMove, JosekiNode } from '@/utils/model'

export type Entry = { course: string; path: string[]; variation: boolean; pause: boolean; anchor?: 'branch' | 'main' }

const order = (node: JosekiNode | undefined) =>
  node?.figures?.length ? Math.min(...node.figures.map((figure) => Number(figure.id.split('-').at(-1)) || 0)) : Infinity
export const firstFigure = (node: JosekiNode | null | undefined): JosekiNode | undefined => {
  while (node) {
    if (node.figures?.length) return node
    node = node.branches.find((b) => b.kind === 'main')?.child ?? node.branches[0]?.child
  }
  return undefined
}
const stops = (node: JosekiNode | null | undefined) => !!node?.figures?.length || !!node?.branches.some((branch) => branch.kind === 'main' && branch.ask)
export const same = (a: string[], b: string[]) => a.length === b.length && a.every((usi, i) => usi === b[i])

export function scriptOf(courses: Course[]) {
  const out: Entry[] = []
  for (const course of courses) {
    const used = new Set<JosekiMove>()
    const detour = (branch: JosekiMove, base: string[], back: string[]) => {
      used.add(branch)
      if (out.at(-1)?.course !== course.id || !same(out.at(-1)!.path, base))
        out.push({ course: course.id, path: base, variation: true, pause: true, anchor: 'branch' })
      const hasFigure = (at: JosekiNode | null): boolean => !!at?.figures?.length || !!at?.branches.some((next) => hasFigure(next.child))
      const visit = (at: JosekiNode | null, path: string[]) => {
        out.push({ course: course.id, path, variation: true, pause: stops(at) })
        if (!at) return
        for (const [i, next] of at.branches.entries()) {
          if (i > 0) {
            if (!hasFigure(next.child)) continue
            out.push({ course: course.id, path, variation: true, pause: true, anchor: 'branch' })
          }
          visit(next.child, [...path, next.usi])
        }
      }
      visit(branch.child, [...base, branch.usi])
      out.push({ course: course.id, path: back, variation: false, pause: true, anchor: 'main' })
    }
    const sides = (node: JosekiNode) => {
      const main = node.branches.find((b) => b.kind === 'main')
      return node.branches.filter((b) => b !== main && !used.has(b) && firstFigure(b.child))
    }
    let node = course.root
    let parent: JosekiNode | undefined
    let path: string[] = []
    out.push({ course: course.id, path, variation: false, pause: stops(node) })
    for (;;) {
      const main = node.branches.find((b) => b.kind === 'main')
      if (node.figures?.length) {
        const limit = main ? order(firstFigure(main.child)) : Infinity
        const due = [
          ...sides(node).map((branch) => ({ branch, base: path })),
          ...(parent ? sides(parent).map((branch) => ({ branch, base: path.slice(0, -1) })) : []),
        ]
          .filter(({ branch }) => order(firstFigure(branch.child)) < limit)
          .sort((a, b) => order(firstFigure(a.branch.child)) - order(firstFigure(b.branch.child)))
        for (const { branch, base } of due) detour(branch, base, path)
      }
      if (!main?.child) break
      parent = node
      node = main.child
      path = [...path, main.usi]
      out.push({ course: course.id, path, variation: false, pause: stops(node) })
    }
    const end = path
    const rest = (at: JosekiNode, base: string[]) => {
      const main = at.branches.find((branch) => branch.kind === 'main')
      for (const branch of at.branches) {
        if (branch !== main && !used.has(branch) && firstFigure(branch.child)) detour(branch, base, end)
        if (branch === main && branch.child) rest(branch.child, [...base, branch.usi])
      }
    }
    rest(course.root, [])
  }
  return out
}

export function checkpointsOf(script: Entry[]) {
  const seen = new Set<string>()
  return script.flatMap((entry, at) => {
    const key = `${entry.course}:${entry.path.join(' ')}`
    if (!entry.pause || entry.anchor || seen.has(key)) return []
    seen.add(key)
    return [{ ...entry, at }]
  })
}
