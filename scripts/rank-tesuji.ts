import { readFileSync, writeFileSync } from 'node:fs'
import { shapeOf, type Shape } from '../src/app/modes/tesuji/exchange'

type Drill = { id: string; tesuji: string; sfen: string; answer: string; from: { ja: string }; level?: number }

const FILE = 'src/data/tesuji-drills.json'
const TOP = 4
const SHOWN = Number(process.argv.find((arg) => arg.startsWith('--show='))?.slice('--show='.length) ?? 0)
const drills = JSON.parse(readFileSync(FILE, 'utf8')) as Drill[]

const grade = (value: number, limits: number[]) => limits.filter((limit) => value > limit).length

function movesToMate({ id, from }: Drill) {
  const length = /^詰将棋 (\d+)手詰/.exec(from.ja)?.[1]
  return length ? Number(length) - Number(id.split('-').at(-1)) : null
}

function payoff(drill: Drill, { gain, mate, holds }: Shape) {
  const mateIn = movesToMate(drill)
  if (mate || (mateIn === null && gain >= 5)) return 0
  if (gain >= 3) return 1
  if (mateIn !== null) return mateIn <= 3 ? 2 : 3
  return holds <= 2 ? 2 : 4
}

const effort = (drill: Drill, shape: Shape) =>
  payoff(drill, shape) + grade(shape.near, [6, 9]) + grade(shape.tempting, [6, 14]) + (shape.mate ? 0 : grade(shape.holds, [0, 2]))

const ranked = drills.map((drill) => {
  const shape = shapeOf(drill.sfen, drill.answer)
  if (!shape) throw new Error(`${drill.id}: ${drill.answer} cannot be played`)
  const points = effort(drill, shape)
  return { drill, shape, points, level: Math.min(TOP, 1 + grade(points, [2, 4, 6])) }
})

writeFileSync(FILE, JSON.stringify(ranked.map(({ drill, level }) => ({ ...drill, level }))))

for (let level = 1; level <= TOP; level++) {
  const group = ranked.filter((entry) => entry.level === level)
  const kinds = new Map<string, number>()
  for (const { drill } of group) kinds.set(drill.tesuji, (kinds.get(drill.tesuji) ?? 0) + 1)
  console.log(`level ${level}: ${group.length}  ${[...kinds].map(([kind, count]) => `${kind} ${count}`).join(', ')}`)
  for (const { drill, shape, points } of group.filter((_, i) => i % Math.max(1, Math.floor(group.length / SHOWN)) === 0).slice(0, SHOWN))
    console.log(
      `  ${drill.id} ${drill.tesuji} ${drill.answer} points ${points}: near ${shape.near}, tempting ${shape.tempting}, gain ${shape.gain}, holds ${shape.holds}${shape.mate ? ', mate' : ''}`,
    )
}
