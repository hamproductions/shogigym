import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { Position, Square } from 'tsshogi'
import { KING_FALLS, outcome } from '../src/app/modes/tesuji/exchange'
import { enginePositionIssue, HAND_ORDER, legalTargets, promotionOptions } from '../src/utils/shogi'
import { movesThatMate } from './lessons/sheet-mate'

type Text = { ja: string; en: string }
type Item = { id?: string; drill?: string; sfen: string; answer: string; also?: string[]; marks?: string[]; crop?: number[]; gain: Text }
type Trick = {
  id: string
  order: number
  tesuji?: string
  name: Text
  ask: Text
  short: Text
  idea: Text
  keep: Text
  aim?: Text
  picture: Item
  tiny: Item[]
  full: Item[]
}

const SOURCE = 'data/tesuji-first'
const TARGET = 'src/data/tesuji-first.json'
const LIMITS = { name: [14, 34], ask: [60, 130], short: [24, 45], idea: [64, 150], keep: [16, 40], aim: [48, 96], gain: [48, 110] }
const MARGIN = 2
const MIN_GAIN = 2

const drills = new Map(
  (JSON.parse(readFileSync('src/data/tesuji-drills.json', 'utf8')) as { id: string; sfen: string; answer: string }[]).map((drill) => [drill.id, drill]),
)
const problems: string[] = []
const seen = new Map<string, string>()

function words(where: string, text: Text, [ja, en]: number[]) {
  if ([...text.ja].length > ja) problems.push(`${where}: ja has ${[...text.ja].length} characters, limit ${ja}`)
  if (text.en.length > en) problems.push(`${where}: en has ${text.en.length} characters, limit ${en}`)
}

function legalMoves(position: Position) {
  const hand = position.hand(position.color)
  const own = position.board.listNonEmptySquares().filter((square) => position.board.at(square)!.color === position.color)
  return [...own, ...HAND_ORDER.filter((type) => hand.count(type))].flatMap((from) =>
    legalTargets(position, from).flatMap((to) => promotionOptions(position, from, to).map((move) => move.usi)),
  )
}

function check(where: string, { sfen, answer, also = [], marks = [], gain }: Item, strict: boolean) {
  words(`${where} gain`, gain, LIMITS.gain)
  const issue = enginePositionIssue(sfen)
  const position = Position.newBySFEN(sfen)
  if (issue || !position) return problems.push(`${where}: position is not legal (${issue})`)
  const moves = legalMoves(position)
  for (const usi of [answer, ...also]) if (!moves.includes(usi)) return problems.push(`${where}: ${usi} is not legal`)
  const same = seen.get(sfen)
  if (same) problems.push(`${where}: same position as ${same}`)
  seen.set(sfen, where)
  for (const mark of marks) if (!Square.newByUSI(mark)) problems.push(`${where}: bad mark ${mark}`)
  const mates = movesThatMate(position)
  if (mates.includes(answer)) {
    if (mates.length > 1) problems.push(`${where}: also mates ${mates.filter((usi) => usi !== answer)}`)
    return console.log(`${where} ${answer} mate, only one`)
  }
  if (mates.length) problems.push(`${where}: ${mates} mates at once`)
  const own = outcome(sfen, answer)!
  const next = moves
    .filter((usi) => usi !== answer && !also.includes(usi))
    .map((usi) => ({ usi, gain: outcome(sfen, usi)!.gain }))
    .sort((a, b) => b.gain - a.gain)[0]
  if (own.gain >= KING_FALLS) problems.push(`${where}: unexpected mate score`)
  if (strict && (own.gain < MIN_GAIN || own.gain - next.gain < MARGIN)) problems.push(`${where}: gains ${own.gain}, but ${next.usi} gains ${next.gain}`)
  console.log(`${where} ${answer} gains ${own.gain} after ${own.reply}, next ${next.usi} ${next.gain}`)
}

function checkFront(where: string, trick: string, { sfen, marks = [] }: Item) {
  if (trick !== 'strike' && trick !== 'pinned') return
  const position = Position.newBySFEN(sfen)!
  const front = Square.newByUSI(marks[0] ?? '')
  const owner = front && position.board.at(front)?.color
  if (!front || !owner) return problems.push(`${where}: no piece on the first mark`)
  position.board.remove(front)
  if (position.board.isChecked(owner) !== (trick === 'pinned')) problems.push(`${where}: the piece on ${marks[0]} is ${trick === 'pinned' ? 'not ' : ''}pinned`)
}

const tricks = readdirSync(SOURCE)
  .filter((name) => name.endsWith('.json'))
  .map((name) => {
    const trick = JSON.parse(readFileSync(`${SOURCE}/${name}`, 'utf8')) as Trick
    if (name !== `${trick.id}.json`) problems.push(`${name}: id is ${trick.id}`)
    return trick
  })
  .sort((a, b) => a.order - b.order)

const built = tricks.map((trick) => {
  for (const key of ['name', 'ask', 'short', 'idea', 'keep'] as const) words(`${trick.id} ${key}`, trick[key], LIMITS[key])
  if (trick.aim) words(`${trick.id} aim`, trick.aim, LIMITS.aim)
  if (trick.tiny.length < 4 || trick.tiny.length > 6) problems.push(`${trick.id}: ${trick.tiny.length} tiny positions`)
  if (!trick.full.length) problems.push(`${trick.id}: no full board`)
  check(`${trick.id} picture`, trick.picture, false)
  checkFront(`${trick.id} picture`, trick.id, trick.picture)
  const settle = (kind: 'tiny' | 'full') => (item: Item, i: number) => {
    const { drill, ...rest } = item
    const source = drill ? drills.get(drill) : undefined
    if (drill && !source) problems.push(`${trick.id}: unknown drill ${drill}`)
    const whole = { ...rest, id: drill ?? `first-${trick.id}-${kind}-${i + 1}`, sfen: source?.sfen ?? item.sfen, answer: source?.answer ?? item.answer }
    check(`${trick.id} ${kind} ${i + 1}`, whole, !drill)
    checkFront(`${trick.id} ${kind} ${i + 1}`, trick.id, whole)
    return whole
  }
  const { order: _, ...rest } = trick
  return { ...rest, tiny: trick.tiny.map(settle('tiny')), full: trick.full.map(settle('full')) }
})

if (problems.length) {
  console.error(`\n${problems.length} problems\n${problems.join('\n')}`)
  process.exit(1)
}
writeFileSync(TARGET, JSON.stringify(built))
console.log(`\n${built.length} tricks, ${built.flatMap((trick) => trick.tiny).length} tiny, ${built.flatMap((trick) => trick.full).length} full -> ${TARGET}`)
