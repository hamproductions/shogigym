import { readFileSync } from 'node:fs'
import { Color, Square } from 'tsshogi'
import { CASTLES, type Castle } from '../../src/features/castles/castles'
import { planOf } from '../../src/features/castles/lessonOrder'
import { usiOf } from '../../src/features/castles/ownBoard'
import { wayAfter, wayHome } from '../../src/features/castles/route'
import { afterLine, homeSquares, lanceTooFar, moveAlone, START } from '../../src/features/castles/shape'
import { applyUsi, legalTargets, positionOf } from '../../src/utils/shogi'

type Text = { ja: string; en: string }
type Step = { moves?: string[]; marks?: { boxes?: string[] }; task?: { done: Text } }
type Unit = { chapters: { title: Text; steps: Step[] }[] }
type Sheet = { title: Text; remember: Text; blocks: { cards?: { board: { sfen: string; good?: string[] } }[] }[] }

const LESSONS: Record<string, [unit: string, chapter: number]> = {
  boat: ['castles-funa', 0],
  mino: ['castles-mino', 1],
  'high-mino': ['castles-mino', 4],
  'gold-mino': ['castles-mino', 10],
  'left-mino': ['castles-hidarimino', 0],
  yagura: ['castles-yagura', 1],
  'right-anaguma': ['castles-anaguma', 2],
  anaguma: ['castles-anaguma', 0],
}
const WALKS = 80
const STRAY_MOVES = 6

const step = (sfen: string, usi: string) => moveAlone(sfen, Square.newByUSI(usi.slice(0, 2))!, Square.newByUSI(usi.slice(2, 4))!)?.sfen
const hasWay = (castle: Castle, sfen: string, way: string[] | undefined) => check(!!way || lanceTooFar(castle, sfen), castle, `no way home from ${sfen}`)
const read = <T>(path: string) => JSON.parse(readFileSync(new URL(`../../data/${path}.json`, import.meta.url), 'utf8')) as T
const faults: string[] = []
const check = (ok: boolean, castle: Castle, what: string) => ok || faults.push(`${castle.id}: ${what}`)
const letters = (text: string) => text.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase()
const finished = (castle: Castle, sfen: string) => homeSquares(castle, sfen).length === Object.keys(castle.shape).length

function againstLesson(castle: Castle) {
  const [unit, chapter] = LESSONS[castle.id]
  const { title, steps } = read<Unit>(`lessons/units/${unit}`).chapters[chapter]
  let sfen = START
  const shapes = steps.map(({ moves = [], marks }) => {
    sfen = moves.reduce((at, usi) => applyUsi(at, usi)!, sfen)
    return { sfen, boxes: marks?.boxes ?? [], moved: moves.length > 0 }
  })
  const shown = shapes.find((shape) => shape.moved && finished(castle, shape.sfen))
  check(!!shown, castle, `the lesson ${unit} ${chapter + 1} never reaches this shape`)
  check(!!shown?.boxes.length && shown.boxes.every((usi) => usi in castle.shape), castle, `the lesson marks ${shown?.boxes}`)
  const line = letters(steps.at(-1)!.task!.done.ja)
  if (castle.sheet) return
  check(letters(title.ja).startsWith(letters(castle.name.ja)) && letters(title.en).startsWith(letters(castle.name.en)), castle, `the lesson says ${title.ja}`)
  check(line.endsWith(letters(castle.remember.ja)), castle, `the lesson remembers ${steps.at(-1)!.task!.done.ja}`)
  check(letters(steps.at(-1)!.task!.done.en).endsWith(letters(castle.remember.en)), castle, `the lesson remembers ${steps.at(-1)!.task!.done.en}`)
}

function againstSheet(castle: Castle) {
  if (!castle.sheet) return
  const { title, remember, blocks } = read<Sheet>(`sheets/${castle.sheet}`)
  const { sfen, good = [] } = blocks[0].cards![0].board
  check(finished(castle, sfen), castle, 'the finished shape of the sheet is another one')
  check(good.toSorted().join() === Object.keys(castle.shape).toSorted().join(), castle, `the sheet marks ${good}`)
  check(JSON.stringify(remember) === JSON.stringify(castle.remember), castle, `the sheet remembers ${remember.ja}`)
  check(castle.id === 'anaguma' || JSON.stringify(title) === JSON.stringify(castle.name), castle, `the sheet is called ${title.ja}`)
}

function everyOrder(castle: Castle) {
  const { ways } = planOf(castle)
  const counts = new Map<string, number>()
  const stuck: string[] = []
  const orders = (made: number[], sfen: string, path: string[], way: string[] | undefined): number => {
    hasWay(castle, sfen, way)
    const key = made.join()
    if (counts.has(key)) return counts.get(key)!
    if (made.every((at, i) => at === ways[i].squares.length - 1)) {
      check(finished(castle, sfen), castle, `${path} does not finish it`)
      return 1
    }
    const total = ways.reduce((sum, { squares }, i) => {
      if (made[i] + 1 === squares.length) return sum
      const usi = usiOf(squares[made[i]], squares[made[i] + 1])
      const next = step(sfen, usi)
      return next ? sum + orders(made.with(i, made[i] + 1), next, [...path, usi], wayAfter(castle, way, usi, next)) : sum
    }, 0)
    if (!total) stuck.push(sfen)
    counts.set(key, total)
    return total
  }
  const total = orders(
    ways.map(() => 0),
    START,
    [],
    wayHome(castle, START),
  )
  return { total, places: counts.size, stuck: stuck.length }
}

function random(seed: number) {
  let at = seed
  return (below: number) => {
    at = (at * 48271) % 2147483647
    return at % below
  }
}

const ownMoves = (sfen: string) => {
  const position = positionOf(sfen)
  return position.board.listSquaresByColor(Color.BLACK).flatMap((from) => legalTargets(position, from).flatMap((to: Square) => moveAlone(sfen, from, to) ?? []))
}

function wander(castle: Castle) {
  const pick = random(castle.id.length * 7919 + 11)
  let [homes, lances, slowest, longest] = [0, 0, 0, 0]
  for (let walk = 0; walk < WALKS; walk++) {
    let [sfen, way] = [START, wayHome(castle, START)]
    const go = (usi: string, next: string) => {
      const started = process.cpuUsage().user
      ;[sfen, way] = [next, wayAfter(castle, way, usi, next)]
      slowest = Math.max(slowest, (process.cpuUsage().user - started) / 1000)
    }
    for (const usi of castle.line.slice(0, pick(castle.line.length))) go(usi, step(sfen, usi)!)
    for (let i = 0; i < STRAY_MOVES; i++) {
      const moves = ownMoves(sfen)
      const move = moves[pick(moves.length)]
      go(move.usi, move.sfen)
    }
    hasWay(castle, sfen, way)
    if (!way) {
      lances += lanceTooFar(castle, sfen) ? 1 : 0
      continue
    }
    longest = Math.max(longest, way.length)
    const end = way.reduce<string | undefined>((at, usi) => at && step(at, usi), sfen)
    check(!!end && finished(castle, end), castle, `a way home does not finish it: ${way}`)
    homes += end && finished(castle, end) ? 1 : 0
  }
  return `${homes}/${WALKS} ways home after ${STRAY_MOVES} stray moves, ${lances} with a lance too far, longest ${longest}, slowest ${Math.round(slowest)} ms of processor time`
}

const wanted = process.argv.slice(2)
for (const castle of CASTLES.filter(({ id }) => !wanted.length || wanted.includes(id))) {
  againstLesson(castle)
  againstSheet(castle)
  check(finished(castle, afterLine(castle.line)), castle, 'its own line does not finish it')
  check(wayHome(castle, START)?.join() === castle.line.join(), castle, `the arrows start with ${wayHome(castle, START)}`)
  const { total, places, stuck } = everyOrder(castle)
  console.log(
    `${castle.id}: ${castle.line.length} moves, ${total} orders finish it (${places} positions, ${stuck} where a piece has to step aside); ${wander(castle)}`,
  )
}
console.log(faults.length ? faults.join('\n') : 'every castle agrees with its lesson and its sheet')
process.exit(faults.length ? 1 : 0)
