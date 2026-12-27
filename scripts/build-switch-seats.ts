import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { Position } from 'tsshogi'
import { shapeOf, VALUE } from '../src/app/modes/tesuji/exchange'
import { applyUsi, enginePositionIssue, hasLegalMove } from '../src/utils/shogi'
import { openEngine } from './lessons/engine.mjs'
import type { buildUnit, Node } from './lessons/unit'

type Candidate = { unit: string; chapter: number; before: string; sfen: string; mistake: string; shown?: string; note?: string }
type Lesson = { id: string; order: number; courses: ReturnType<typeof buildUnit> }
type Line = { usi: string; score: number; pv: string[] }
type Seat = { id: string; sfen: string; mistake: string; answer: string; also?: string[]; line: string[]; unit: string }
type Judged = { seat: Seat; points: number; shown: boolean; why: string }

const UNITS = 'data/lessons/units'
const BUILT = 'src/data/lessons'
const TARGET = 'src/data/switch-seats.json'
const KNOWN = '.cache/switch-seats-engine.jsonl'
const QUICK = 50000
const NODES = 200000
const DEPTH = 32
const SHARD_MS = 50000
const MATE = 30000
const CLEAR = 300
const GIFT = 300
const WINS = 2
const SMALL = 1
const LONGEST = 4
const LOOK = 8
const EACH = 2
const FEWEST = 60

const began = Date.now()
const known = new Map<string, Line[]>(
  existsSync(KNOWN)
    ? readFileSync(KNOWN, 'utf8')
        .split('\n')
        .filter(Boolean)
        .map((line) => JSON.parse(line))
    : [],
)
let engine: Awaited<ReturnType<typeof openEngine>> | null = null

async function search(sfen: string, lines: number, nodes = NODES): Promise<Line[]> {
  const key = `${sfen}|${lines}|${nodes}`
  const answer = known.get(key)
  if (answer) return answer
  if (Date.now() - began > SHARD_MS) {
    console.log(`${known.size} engine answers so far, start again to go on`)
    process.exit(3)
  }
  engine ??= await openEngine()
  const found = new Map<number, Line>()
  engine.post(`setoption name MultiPV value ${lines}`)
  engine.post('usinewgame')
  engine.post(`position sfen ${sfen}`)
  await engine.send(`go depth ${DEPTH} nodes ${nodes}`, 'bestmove', (text: string) => {
    const score = / score (cp|mate) ([+-]?\d+)/.exec(text)
    const pv = / pv (.+)$/.exec(text)?.[1].split(' ')
    if (!score || !pv) return
    const value = Number(score[2])
    const sign = score[2].startsWith('-') ? -1 : 1
    found.set(Number(/ multipv (\d+)/.exec(text)?.[1] ?? 1), { usi: pv[0], score: score[1] === 'cp' ? value : sign * MATE - value, pv: pv.slice(0, LOOK) })
  })
  const best = [...found.values()].sort((a, b) => b.score - a.score)
  known.set(key, best)
  mkdirSync('.cache', { recursive: true })
  appendFileSync(KNOWN, `${JSON.stringify([key, best])}\n`)
  return best
}

const plain = (sfen: string) => `${sfen.split(' ').slice(0, 3).join(' ')} 1`

function collect(): Candidate[] {
  const found: Candidate[] = []
  const lessons = readdirSync(UNITS)
    .filter((file) => file.endsWith('.json') && existsSync(`${BUILT}/${file}`))
    .map((file) => JSON.parse(readFileSync(`${BUILT}/${file}`, 'utf8')) as Lesson)
    .sort((a, b) => a.order - b.order)
  for (const { id: unit, courses } of lessons)
    for (const { id, mySide, root } of courses) {
      const chapter = Number(id.split('-').at(-1))
      const learner = mySide === 'sente' ? 'b' : 'w'
      const walk = (node: Node) => {
        for (const { usi, kind, child } of node.branches) {
          const sfen = plain(child.sfen)
          if (kind === 'deviation' && node.sfen.split(' ')[1] === learner) {
            const shown = child.branches.find((branch) => branch.kind === 'main')?.usi
            found.push({ unit, chapter, before: plain(node.sfen), sfen, mistake: usi, shown, note: child.comment })
          }
          walk(child)
        }
      }
      walk(root)
    }
  return found
}

/** What the side to move is ahead after each move of the line, counted in the pieces taken. */
function balance(sfen: string, line: string[]) {
  const position = Position.newBySFEN(sfen)!
  let ahead = 0
  return line.map((usi, i) => {
    const move = position.createMoveByUSI(usi)!
    const taken = position.board.at(move.to)
    const won = taken ? VALUE[taken.sfen.toUpperCase().replace('+', '')] : 0
    position.doMove(move)
    ahead += i % 2 ? -won : won
    return ahead
  })
}

/** The best single piece won, so that the text never boasts about a pawn. */
const biggest = (ahead: number[]) => Math.max(...ahead.map((now, i) => now - (ahead[i - 1] ?? 0)))

const isMate = (sfen: string, line: string[]) => {
  const end = line.reduce<string | null>((at, usi) => at && applyUsi(at, usi), sfen)
  const position = end ? Position.newBySFEN(end) : null
  return !!position && position.checked && !hasLegalMove(position)
}

/** The shortest line that shows the gain: they cannot take back at once, and later moves return a pawn at most. */
function shownLine(sfen: string, pv: string[]): { line: string[]; why: string } | null {
  const lengths = Array.from({ length: Math.min(LONGEST, pv.length) }, (_, i) => i + 1)
  const mate = lengths.find((length) => isMate(sfen, pv.slice(0, length)))
  if (mate) return { line: pv.slice(0, mate), why: `mate in ${mate}` }
  const ahead = balance(sfen, pv)
  const length = lengths.find((at) => {
    const now = ahead[at - 1]
    const taken = at % 2 === 1 && ahead[at] < now
    return now >= WINS && biggest(ahead.slice(0, at)) >= WINS && !taken && Math.min(...ahead.slice(at - 1)) >= now - SMALL
  })
  return length ? { line: pv.slice(0, length), why: `wins ${ahead[length - 1]}` } : null
}

const grade = (value: number, limits: number[]) => limits.filter((limit) => value > limit).length

function effort(sfen: string, answer: string, length: number) {
  const shape = shapeOf(sfen, answer)!
  return grade(shape.near, [6, 9]) + grade(shape.tempting, [6, 14]) + (shape.mate ? 0 : grade(shape.holds, [0, 2])) + (shape.gain >= 5 ? 0 : 1) + length - 1
}

const twinOf = (a: Line, b: Line) => a.usi.slice(0, 4) === b.usi.slice(0, 4)

/** A short look that sends away the positions with several good moves, so that the long search has less to do. */
async function hopeful(sfen: string) {
  const [best, ...others] = await search(sfen, 3, QUICK)
  const second = others.find((other) => !twinOf(best, other))
  return !!second && best.score - second.score >= CLEAR / 2 && best.score >= -CLEAR / 2
}

async function judge(entry: Candidate): Promise<Judged | string> {
  const { sfen, before, mistake, unit, chapter } = entry
  const position = Position.newBySFEN(sfen)!
  if (enginePositionIssue(sfen) || enginePositionIssue(before)) return 'not a full legal position'
  if (position.checked) return 'the answer has to stop a check'
  if (!(await hopeful(sfen))) return 'no single best move at first sight'
  const [best, ...others] = await search(sfen, 4)
  if (!best || others.length === 0) return 'no choice of moves'
  const twins = others.filter((other) => twinOf(best, other))
  const second = others.find((other) => !twins.includes(other))
  if (!second || best.score - second.score < CLEAR) return `only ${second && best.score - second.score} better than ${second?.usi}`
  if (second.score > 700) return `${second.usi} wins as well (${second.score})`
  if (best.score < 0) return `still behind (${best.score})`
  const [right] = await search(before, 1)
  if (best.score + right.score < GIFT) return `the mistake costs only ${best.score + right.score}`
  const shown = shownLine(sfen, best.pv)
  if (!shown) return `no gain on the board: ${best.pv.join(' ')}`
  const also = twins.filter(({ score }) => best.score - score < CLEAR).map(({ usi }) => usi)
  const id = `switch-${unit}-${chapter}-${mistake.replace('*', '').replace('+', 'p').toLowerCase()}`
  const seat = { id, sfen, mistake, answer: best.usi, ...(also.length ? { also } : {}), line: shown.line, unit }
  return {
    seat,
    points: effort(sfen, best.usi, shown.line.length),
    shown: entry.shown === best.usi,
    why: `${shown.why}, ${best.score} against ${second.score}`,
  }
}

const mistakes = collect()
const published: Seat[] = existsSync(TARGET) ? JSON.parse(readFileSync(TARGET, 'utf8')) : []

/** Lessons are rebuilt without an engine; this finds the positions whose lesson or mistake went away meanwhile. */
if (process.argv.includes('--check')) {
  const nameOf = ({ unit, mistake, sfen }: Pick<Candidate, 'unit' | 'mistake' | 'sfen'>) => `${unit} ${mistake} ${plain(sfen)}`
  const inLessons = new Set(mistakes.map(nameOf))
  if (!published.length) throw new Error(`No positions in ${TARGET}`)
  const lost = published.filter((seat) => !inLessons.has(nameOf(seat)))
  for (const { id } of lost) console.error(`${id}: the lesson no longer has this mistake`)
  console.log(`${published.length - lost.length}/${published.length} positions still belong to a mistake in their lesson`)
  process.exit(lost.length ? 1 : 0)
}

const seen = new Set<string>()
const candidates = mistakes.filter(({ sfen }) => !seen.has(sfen) && !!seen.add(sfen))
console.log(`${candidates.length} mistakes of the learner in ${new Set(candidates.map(({ unit }) => unit)).size} units`)
for (const { sfen } of candidates) if (!enginePositionIssue(sfen) && !Position.newBySFEN(sfen)!.checked) await hopeful(sfen)
console.log('first look done')
const good: Judged[] = []
const reasons = new Map<string, number>()
for (const entry of candidates) {
  const judged = await judge(entry)
  if (typeof judged !== 'string') good.push(judged)
  else {
    const kind = judged.replace(/[-\d]+.*/, '')
    reasons.set(kind, (reasons.get(kind) ?? 0) + 1)
    if (process.argv.includes('--why')) console.log(entry.unit, entry.chapter, entry.mistake, judged)
  }
}
console.log([...reasons].map(([reason, count]) => `${count} ${reason}`).join('\n'))
console.log(`${good.length} fit in ${new Set(good.map(({ seat }) => seat.unit)).size} units`)

const taken = new Map<string, number>()
const previous = new Map(published.map(({ id, sfen }) => [id, sfen]))
const retained = ({ seat }: Judged) => Number(previous.get(seat.id) === seat.sfen)
const turns = good
  .toSorted((a, b) => retained(b) - retained(a) || a.points - b.points)
  .map((entry) => {
    const turn = taken.get(entry.seat.unit) ?? 0
    taken.set(entry.seat.unit, turn + 1)
    return { ...entry, turn }
  })
const chosen = turns
  .filter(({ turn }) => turn < EACH)
  .toSorted((a, b) => a.turn - b.turn || a.points - b.points)
  .toSorted((a, b) => a.points - b.points)
const ids = new Set(chosen.map(({ seat }) => seat.id))
if (chosen.length < FEWEST || ids.size < chosen.length) {
  console.error(`${chosen.length} positions with ${ids.size} names, at least ${FEWEST} are needed`)
  process.exit(1)
}
writeFileSync(TARGET, JSON.stringify(chosen.map(({ seat }) => seat)))
for (const { seat, points, shown, why } of chosen) console.log(points, seat.id, seat.line.join(' '), why, shown ? '= lesson' : '')
console.log(`${chosen.length} positions from ${new Set(chosen.map(({ seat }) => seat.unit)).size} units -> ${TARGET}`)
process.exit(0)
