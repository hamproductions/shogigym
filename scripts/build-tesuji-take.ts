import { readFileSync, writeFileSync } from 'node:fs'
import { PieceType, Position, Square } from 'tsshogi'
import { VALUE } from '../src/app/modes/tesuji/exchange'
import { movesThatMate } from './lessons/sheet-mate'
import { applyUsi, enginePositionIssue } from '../src/utils/shogi'
import { bestMoves, coursePositions, draft, legalMoves } from './tesuji-lab'

type Source = { sfen: string; take: boolean }
type Swap = { gain: number; line: string[] }
type Question = Source & { id: string; line: string[] }

const SOURCE = 'data/tesuji-first/games/take.json'
const TARGET = 'src/data/tesuji-take.json'
const CLEAR = 2
const LOSES = 250
const HOLDS = 100
const NODES = 80000
const FULL_EACH = 6
const LONGEST = 4
const DRAFTS = 3 * FULL_EACH

const problems: string[] = []

const taken = (position: Position, usi: string) => position.board.at(Square.newByUSI(usi.slice(2, 4))!)
const captures = (position: Position, square?: string) =>
  legalMoves(position).filter((usi) => usi[1] !== '*' && taken(position, usi) && (!square || usi.slice(2, 4) === square))

function bestSwap(position: Position, square: string, first = false): Swap {
  const lines = captures(position, square).map((usi): Swap => {
    const worth = VALUE[taken(position, usi)!.sfen.toUpperCase()]
    const reply = bestSwap(Position.newBySFEN(applyUsi(position.sfen, usi)!)!, square)
    return { gain: worth - reply.gain, line: [usi, ...reply.line] }
  })
  const best = lines.sort((a, b) => b.gain - a.gain || a.line.length - b.line.length)[0]
  return best && (first || best.gain >= 0) ? best : { gain: 0, line: [] }
}

function question({ sfen, take }: Source): { swap: Swap; faults: string[] } {
  const position = Position.newBySFEN(sfen)!
  const targets = new Set(captures(position).map((usi) => usi.slice(2, 4)))
  if (enginePositionIssue(sfen) || position.checked) return { swap: { gain: 0, line: [] }, faults: ['not a quiet legal position'] }
  if (targets.size !== 1) return { swap: { gain: 0, line: [] }, faults: [`${targets.size} pieces can be taken`] }
  const swap = bestSwap(position, [...targets][0], true)
  const faults = []
  if (swap.gain > 0 !== take || Math.abs(swap.gain) < CLEAR) faults.push(`the swap gives ${swap.gain}`)
  if (swap.line.some((usi) => usi.endsWith('+'))) faults.push('a piece promotes on the way')
  if (movesThatMate(position).length) faults.push('there is a mate')
  const after = Position.newBySFEN(applyUsi(sfen, swap.line[0])!)!
  if (swap.line.length === 1 && captures(after, swap.line[0].slice(2, 4)).length) faults.push('it is guarded, but the line does not show it')
  return { swap, faults }
}

async function engineFault({ sfen, take }: Source, line: string[]) {
  const [best] = await bestMoves(sfen, 1, NODES)
  const [reply] = await bestMoves(`${sfen} moves ${line[0]}`, 1, NODES)
  const loss = best.score + (reply?.score ?? -best.score)
  if (take && loss > HOLDS && best.usi !== line[0]) return `the engine prefers ${best.usi} by ${loss}`
  if (!take && loss < LOSES) return `the engine loses only ${loss}`
  return null
}

const plain = new Set([PieceType.PAWN, PieceType.LANCE, PieceType.KNIGHT, PieceType.SILVER, PieceType.GOLD, PieceType.BISHOP, PieceType.ROOK])
const spread = (sfen: string) => [...sfen].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 1000003, 7)

function* fromCourses(): Generator<Source> {
  const order = coursePositions()
    .filter((sfen) => sfen.split(' ')[1] === 'b')
    .sort((a, b) => spread(a) - spread(b))
  for (const sfen of order)
    for (const take of [true, false]) {
      const { swap, faults } = question({ sfen, take })
      const target = swap.line[0] && taken(Position.newBySFEN(sfen)!, swap.line[0])
      if (faults.length || !target || !plain.has(target.type) || swap.line.length > LONGEST) continue
      if (take ? target.type !== PieceType.PAWN : swap.line.length > 1) yield { sfen, take }
    }
}

const kindOf = ({ sfen, take }: Source) => {
  const [first] = question({ sfen, take }).swap.line
  return `${take} ${taken(Position.newBySFEN(sfen)!, first)!.type} ${first.slice(2, 4)}`
}

function collect(): Source[] {
  const kinds = new Map<string, Source>()
  const enough = (take: boolean) => [...kinds.values()].filter((entry) => entry.take === take).length >= DRAFTS
  for (const entry of fromCourses()) {
    if (!enough(entry.take) && !kinds.has(kindOf(entry))) kinds.set(kindOf(entry), entry)
    if (enough(true) && enough(false)) break
  }
  return [...kinds.values()]
}

const small = (JSON.parse(readFileSync(SOURCE, 'utf8')) as Source[]).map((entry, i) => ({ ...entry, id: `take-${i + 1}` }))
for (const entry of small) for (const fault of question(entry).faults) problems.push(`${entry.id}: ${fault}`)
const drafts = draft('tesuji-take', collect)
if (process.argv.includes('--draft')) {
  console.log(problems.join('\n') || 'the small ones count right')
  process.exit(problems.length ? 1 : 0)
}

const questions: Question[] = []
for (const entry of small) {
  const { line } = question(entry).swap
  const fault = await engineFault(entry, line)
  if (fault) problems.push(`${entry.id}: ${fault}`)
  questions.push({ ...entry, line })
}
const full: Record<'true' | 'false', Source[]> = { true: [], false: [] }
for (const entry of drafts) {
  const group = full[`${entry.take}`]
  if (group.length >= FULL_EACH) continue
  const fault = await engineFault(entry, question(entry).swap.line)
  if (!fault) group.push(entry)
  console.log(entry.take ? 'take' : 'leave', question(entry).swap.line.join(' '), entry.sfen, fault ?? 'ok')
}
const mixed = full.true.flatMap((entry, i) => (full.false[i] ? (i % 3 ? [entry, full.false[i]] : [full.false[i], entry]) : [entry]))
questions.push(...mixed.map((entry, i) => ({ ...entry, id: `take-full-${i + 1}`, line: question(entry).swap.line })))
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
writeFileSync(TARGET, JSON.stringify(questions))
console.log(`${questions.length} questions, ${questions.filter(({ take }) => take).length} to take -> ${TARGET}`)
process.exit(0)
