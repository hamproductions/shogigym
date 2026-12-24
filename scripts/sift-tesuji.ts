import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { outcome } from '../src/app/modes/tesuji/exchange'
import { MateSolver } from './fast-mates'
import { bestMoves, MATE } from './tesuji-lab'

type Drill = { id: string; sfen: string; answer: string; also?: string[]; from: { ja: string }; tesuji: string }
type Judged = { id: string; answer: string; also: string[]; loss: number }

const FILE = 'src/data/tesuji-drills.json'
const SEEN = '.cache/sift-tesuji.jsonl'
const SECONDS = Number(process.argv.find((arg) => arg.startsWith('--seconds='))?.slice('--seconds='.length) ?? 45)
const LINES = 6
const NODES_PER_PLY = 40000
const BUDGET = 60000
/** Mates are proved without the engine; only what is left waits for it. */
const ONLY_MATES = process.argv.includes('--mates')
const AS_GOOD = 30
const FAR_WORSE = 150
const MOST_ALSO = 2

const drills = JSON.parse(readFileSync(FILE, 'utf8')) as Drill[]
const key = ({ id, answer }: Pick<Drill, 'id' | 'answer'>) => `${id} ${answer}`
const judged = new Map(
  (existsSync(SEEN) ? readFileSync(SEEN, 'utf8').split('\n').filter(Boolean) : []).map((line) => {
    const entry = JSON.parse(line) as Judged
    return [key(entry), entry]
  }),
)

function movesToMate({ id, from }: Drill) {
  const length = /^詰将棋 (\d+)手詰/.exec(from.ja)?.[1]
  return length ? Number(length) - Number(id.split('-').at(-1)) : null
}

async function judge(drill: Drill): Promise<Judged | null> {
  const { id, sfen, answer } = drill
  const plies = movesToMate(drill)
  const others = (moves: string[]) => moves.filter((usi) => usi !== answer)
  const mates = plies && new MateSolver(BUDGET).firstMoves(sfen, plies)
  if (mates) {
    if (!mates.includes(answer)) throw new Error(`${id}: ${answer} does not mate within ${plies}`)
    return { id, answer, also: others(mates), loss: 0 }
  }
  if (ONLY_MATES) return null
  const lines = await bestMoves(sfen, LINES, plies ? plies * NODES_PER_PLY : undefined)
  if (plies) return { id, answer, also: others(lines.filter(({ score }) => score >= MATE - plies).map(({ usi }) => usi)), loss: 0 }
  const own = lines.find(({ usi }) => usi === answer)?.score ?? lines.at(-1)!.score - AS_GOOD
  return { id, answer, also: others(lines.filter(({ score }) => score >= own - AS_GOOD).map(({ usi }) => usi)), loss: lines[0].score - own }
}

const squares = (usi: string) => usi.slice(0, 4)

const rivals = ({ answer, also }: Judged) => new Set(also.map(squares).filter((move) => move !== squares(answer))).size

function emptyPromise({ sfen, answer, tesuji }: Drill) {
  if (!['両取り', 'ふんどしの桂', '王手飛車取り', '王手両取り', '割り打ちの銀'].includes(tesuji)) return false
  return outcome(sfen, answer)!.gain < 2
}

mkdirSync('.cache', { recursive: true })
const start = Date.now()
const open = drills
  .filter((drill) => !judged.has(key(drill)) && (!ONLY_MATES || movesToMate(drill)))
  .sort((a, b) => (movesToMate(a) ?? 0) - (movesToMate(b) ?? 0))
const skipped: string[] = []
const before = judged.size
for (const drill of open) {
  if (Date.now() - start > SECONDS * 1000) break
  const entry = await judge(drill)
  if (!entry) {
    skipped.push(drill.id)
    continue
  }
  judged.set(key(entry), entry)
  appendFileSync(SEEN, `${JSON.stringify(entry)}\n`)
}
if (ONLY_MATES && judged.size - before + skipped.length === open.length) {
  console.log(`${judged.size} judged, ${skipped.length} mates are left for the engine`)
  process.exit(0)
}
const left = drills.filter((drill) => !judged.has(key(drill))).length
console.log(`${drills.length - left} of ${drills.length} judged`)
if (left) process.exit(3)

if (process.argv.includes('--write')) {
  const reason = (drill: Drill) => {
    const entry = judged.get(key(drill))!
    if (entry.loss >= FAR_WORSE) return 'much weaker than the best move'
    if (rivals(entry) > MOST_ALSO) return 'too many moves are as good'
    return emptyPromise(drill) ? 'wins nothing' : null
  }
  const dropped = new Map<string, number>()
  const kept = drills.flatMap((drill) => {
    const why = reason(drill)
    if (why) dropped.set(why, (dropped.get(why) ?? 0) + 1)
    const { also: _, ...rest } = drill
    const { also } = judged.get(key(drill))!
    return why ? [] : [also.length ? { ...rest, also } : rest]
  })
  writeFileSync(FILE, JSON.stringify(kept))
  console.log(`${kept.length} kept, ${kept.filter((drill) => 'also' in drill).length} with a second right move`, Object.fromEntries(dropped))
}
process.exit(0)
