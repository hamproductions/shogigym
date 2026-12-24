type Branch = { kind: string; child?: DerivableNode | null }
type DerivableNode = { branches: Branch[] }
type DerivableCourse = { id: string; title: string; titleEn?: string; goalFormation?: string; source?: string; root: DerivableNode }

export const DERIVED: { id: string; from: string; start: number; end: number; title: string; titleEn: string; goalFormation: string }[] = [
  {
    id: 'sabaki--kuboryu',
    from: 'shikenbisha-vs-bougin--kuboryu',
    start: 37,
    end: 46,
    title: 'さばき：棒銀に△４五歩と突いて駒を働かせる（久保流）',
    titleEn: 'Sabaki vs Climbing Silver: Open the Bishop Line with △4五歩',
    goalFormation: '△4五歩で角道を開けて角を成り込み、守りの銀も4五へ使います。',
  },
  {
    id: 'sabaki--torisashi',
    from: 'shikenbisha-vs-torisashi--basic',
    start: 21,
    end: 24,
    title: 'さばき：鳥刺しには軽く動かず、しっかり受ける',
    titleEn: 'Sabaki vs Bird Catcher: When a Solid Defense Is Better',
    goalFormation: '鳥刺しには△3二銀型のまま軽く捌かず、△4三銀から手厚く受け止めます。',
  },
]

function cut<N extends DerivableNode>(node: N, depth: number): N {
  const main = node.branches.find((b) => b.kind === 'main') ?? node.branches.find((b) => b.kind !== 'deviation')
  if (depth <= 0) return { ...node, branches: [] }
  return { ...node, branches: node.branches.map((b) => (b === main && b.child ? { ...b, child: cut(b.child, depth - 1) } : b)) }
}

export function derive<C extends DerivableCourse>(base: C, spec: (typeof DERIVED)[number]): C {
  let node: DerivableNode = base.root
  for (let i = 0; i < spec.start; i++) {
    const next = node.branches.find((b) => b.kind === 'main') ?? node.branches.find((b) => b.kind !== 'deviation')
    if (!next?.child) break
    node = next.child
  }
  return {
    ...base,
    id: spec.id,
    title: spec.title,
    titleEn: spec.titleEn,
    goalFormation: spec.goalFormation,
    source: `${base.title}から選んだ手順の${spec.start + 1}手目から${spec.end}手目までと、付随する変化を使った練習です。${base.source ? ` ${base.source}` : ''}`,
    root: cut(node, spec.end - spec.start),
  }
}
