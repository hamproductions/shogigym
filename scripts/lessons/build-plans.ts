import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { Color, InitialPositionSFEN, PieceType, Position, Square } from 'tsshogi'
import { STRATEGY_PAGES } from '../../src/data/curriculum'
import { COURSE_SIDES } from '../../src/data/courseSides'
import { strategiesAt } from '../../src/utils/catalog'
import { looksLike } from '../../src/utils/planSigns'
import type { Side } from '../../src/utils/shogi'
import { formationTagsAt, loadFormations } from '../../src/utils/formationTags'
import { checkArrows, checkSign } from './plan-pictures'
import { runOf, type Course, type Node } from './plan-runs'
import type { Pocket } from './pocket-sheets'
import type { Text } from './unit'

type At = { course: string; ply: number }
type Branch = {
  id: string
  see: Text
  name: Text
  coming: Text
  answer: Text
  why: Text
  at: At
  theirs: string[]
  yours: string[]
  look?: string[] | 'camp'
  detect: string[]
  practise: string
  /** The lesson chapter that explains the branch, where `practise` is a drill. */
  learn?: string
  /** The strategy the opponent plays in a whole game against this branch. */
  rival?: string
  /** False where the answer of the chart is not good enough at the moment to ask for it. */
  quiz?: false
}
type Plan = {
  id: string
  goal: Text
  insight: Text
  build: { at: At; steps: Text[] }
  branches: Branch[]
  mistakes: { do: Text; instead: Text; because: Text }[]
  pocket?: Pocket
}

const IN = 'data/plans'
const OUT = 'src/data/plans'
const LIMIT = { ja: 95, en: 210 }
const COORDINATE = /[1-9１-９][一二三四五六七八九]|\b[1-9][a-i]\b/g

const courses = new Map<string, Course>()
for (const dir of ['src/data/joseki', 'src/data/lessons'])
  for (const file of readdirSync(dir)) {
    const data = JSON.parse(readFileSync(`${dir}/${file}`, 'utf8'))
    for (const course of (data.courses ?? [data]) as Course[]) courses.set(course.id, course)
  }
const playedBy = (strategy: string, side: Side) => Object.keys(COURSE_SIDES).some((course) => strategiesAt(course, side).includes(strategy))
const formations = readFileSync('src/data/formations.json', 'utf8')

const errors: string[] = []
const fail = (where: string, message: string) => errors.push(`${where}: ${message}`)

const text = (value: Text | undefined, where: string, limit = LIMIT) => {
  for (const lang of ['ja', 'en'] as const) {
    const words = value?.[lang]?.trim()
    if (!words) fail(where, `missing ${lang}`)
    else if (words.length > limit[lang]) fail(where, `${lang} is ${words.length} characters, over ${limit[lang]}`)
    else if ((words.match(COORDINATE) ?? []).length > 1) fail(where, `${lang} relies on coordinates; explain the idea and let the arrows show the squares`)
  }
}

function place({ course: id, ply }: At, where: string) {
  const course = courses.get(id)
  let node = course?.root
  const moves: string[] = []
  for (let n = 0; node && n < ply; n++) {
    const next: Node['branches'][number] | undefined = node.branches.find((b) => b.kind === 'main') ?? node.branches.find((b) => b.kind !== 'deviation')
    if (next) moves.push(next.usi)
    node = next?.child
  }
  if (!course || !node) {
    fail(where, `no position ${id} ply ${ply}`)
    return undefined
  }
  return { position: { sfen: node.sfen, side: course.userSide ?? course.mySide }, moves }
}

const HOME = Position.newBySFEN(InitialPositionSFEN.STANDARD)!.board

function standing({ sfen, side }: { sfen: string; side: string }) {
  const board = Position.newBySFEN(sfen)!.board
  const theirs = side === 'sente' ? Color.WHITE : Color.BLACK
  return new Map(
    board.listNonEmptySquares().flatMap((at) => {
      const piece = board.at(at)!
      const home = HOME.at(at)
      if (piece.color !== theirs || piece.type === PieceType.PAWN || (home?.color === theirs && home.type === piece.type)) return []
      const seen = side === 'sente' ? at : at.opposite
      return [[at.usi, `${piece.type}@${seen.usi}`] as const]
    }),
  )
}

const OPENING_PLIES = 60
const PARTNERS = [PieceType.ROOK, PieceType.LANCE, PieceType.KING, PieceType.GOLD, PieceType.BISHOP, PieceType.SILVER]
const RANGED = /^(?!右四間).*(四間|三間|中|向かい|振り)飛車/
type Line = { shapes: Set<string>[]; named: string[] }
const lines = new Map<string, Line>()

function lineOf(id: string) {
  const known = lines.get(id)
  if (known) return known
  const course = courses.get(id)!
  const side = course.userSide ?? course.mySide
  const sfens: string[] = []
  const moves: string[] = []
  let node: Node | undefined = course.root
  while (node && sfens.length <= OPENING_PLIES) {
    sfens.push(node.sfen)
    const next: Node['branches'][number] | undefined = node.branches.find((b) => b.kind === 'main') ?? node.branches.find((b) => b.kind !== 'deviation')
    if (next?.child) moves.push(next.usi)
    node = next?.child
  }
  const line = {
    shapes: sfens.map((sfen) => new Set([...standing({ sfen, side }).values(), ...bishopAtHome(sfen, side)])),
    named: formationTagsAt(sfens, moves, sfens.length - 1)[side === 'sente' ? 1 : 0].map((tag) => tag.name),
  }
  lines.set(id, line)
  return line
}

function bishopAtHome(sfen: string, side: string) {
  const home = Square.newByUSI('2b')!
  const piece = Position.newBySFEN(sfen)!.board.at(side === 'sente' ? home : home.opposite)
  return piece?.type === PieceType.BISHOP && piece.color === (side === 'sente' ? Color.WHITE : Color.BLACK) ? ['bishop@2b'] : []
}

function signOf(plan: Plan, branch: Branch, { sfen, side }: { sfen: string; side: string }) {
  const page = STRATEGY_PAGES.find(({ id }) => id === plan.id)
  const own = [branch.at.course, branch.practise]
  const practised = plan.branches.flatMap((other) => [other.at.course, other.practise])
  const taught = [...courses.values()].filter(
    ({ id, myStrategy }) =>
      (page?.mains.includes(myStrategy) || page?.units.some((unit) => id.startsWith(`lesson-${unit}-`))) &&
      plan.branches.some((other) => other !== branch && other.detect.some((name) => lineOf(id).named.includes(name))) &&
      !branch.detect.some((name) => lineOf(id).named.includes(name)),
  )
  const elsewhere = new Set([...practised, ...taught.map(({ id }) => id)].filter((id) => !own.includes(id)))
  const seen = [...elsewhere].flatMap((id) => lineOf(id).shapes)
  const shape = standing({ sfen, side })
  const moving = branch.theirs.flatMap((usi) => shape.get(usi.slice(0, 2)) ?? [])
  const standingBy = [...shape.values(), ...bishopAtHome(sfen, side)]
  const partners = PARTNERS.flatMap((type) =>
    standingBy.filter((piece) => (type === PieceType.KING ? /^king@[1-3][ab]$/.test(piece) : piece.startsWith(`${type}@`))),
  )
  const swung = branch.detect.some((name) => RANGED.test(name))
  const pairs = moving.flatMap((piece) => partners.filter((other) => other !== piece).map((other) => [piece, other]))
  const triples = pairs.flatMap(([piece, other]) =>
    partners.slice(partners.indexOf(other) + 1).flatMap((third) => (third === piece ? [] : [[piece, other, third]])),
  )
  return [...moving.map((piece) => [piece]), ...pairs, ...triples].find(
    (pieces) => (!swung || pieces.some((piece) => piece.startsWith('rook@'))) && !seen.some((there) => pieces.every((piece) => there.has(piece))),
  )
}

await loadFormations()
if (existsSync(OUT)) rmSync(OUT, { recursive: true })
mkdirSync(OUT, { recursive: true })
let branches = 0
let asked = 0
for (const file of readdirSync(IN).filter((name) => name.endsWith('.json'))) {
  const plan = JSON.parse(readFileSync(`${IN}/${file}`, 'utf8')) as Plan
  if (file !== `${plan.id}.json`) fail(file, 'id must match the file name')
  text(plan.goal, `${plan.id} goal`)
  text(plan.insight, `${plan.id} insight`)
  if (plan.build.steps.length < 3 || plan.build.steps.length > 6) fail(`${plan.id} build`, 'needs 3 to 6 steps')
  plan.build.steps.forEach((step, i) => text(step, `${plan.id} build ${i + 1}`, { ja: 40, en: 90 }))
  if (plan.branches.length < 4 || plan.branches.length > 9) fail(plan.id, `${plan.branches.length} branches; use 4 to 9`)
  if (plan.branches.at(-1)?.detect.length) fail(plan.id, 'the last branch is the "nothing special" case and detects nothing')
  if (plan.mistakes.length < 2 || plan.mistakes.length > 4) fail(plan.id, 'needs 2 to 4 mistakes')
  for (const { branch } of plan.pocket?.signs ?? []) if (!plan.branches.some(({ id }) => id === branch)) fail(`${plan.id} pocket`, `no branch ${branch}`)
  plan.mistakes.forEach((mistake, i) => {
    const where = `${plan.id} mistake ${i + 1}`
    text(mistake.do, where, { ja: 40, en: 90 })
    text(mistake.instead, `${where} instead`, { ja: 40, en: 90 })
    text(mistake.because, where)
  })
  const { pocket: _pocket, ...told } = plan
  const built = {
    ...told,
    build: { steps: plan.build.steps, ...place(plan.build.at, `${plan.id} build`)?.position },
    branches: plan.branches.map(({ at, quiz: _quiz, ...branch }) => {
      const where = `${plan.id} ${branch.id}`
      text(branch.see, `${where} see`, { ja: 40, en: 90 })
      text(branch.name, `${where} name`, { ja: 20, en: 50 })
      for (const key of ['coming', 'answer', 'why'] as const) text(branch[key], `${where} ${key}`)
      if (!courses.has(branch.practise)) fail(where, `unknown course ${branch.practise}`)
      if (branch.learn && !branch.learn.startsWith('lesson-')) fail(where, `${branch.learn} is no lesson`)
      if (branch.learn && !courses.has(branch.learn)) fail(where, `unknown lesson ${branch.learn}`)
      for (const name of branch.detect) if (!formations.includes(`"${name}"`)) fail(where, `unknown formation ${name}`)
      const { position, moves } = place(at, where) ?? {}
      if (position) {
        const report = (message: string) => fail(where, message)
        checkArrows(branch, position, report)
        checkSign({ ...branch, ...position }, report)
      }
      if (!branch.yours.length) fail(where, 'show your answer with at least one arrow')
      if (branch.rival && position && !playedBy(branch.rival, position.side === 'sente' ? 'gote' : 'sente'))
        fail(where, `the opponent cannot play ${branch.rival} on that side`)
      return { ...branch, ...position, lead: at.course === branch.practise ? moves : undefined }
    }),
  }
  plan.branches.slice(0, -1).forEach((branch, i) => {
    const { sfen, side } = built.branches[i]
    const sign = sfen && side ? signOf(plan, branch, { sfen, side }) : undefined
    if (sign) Object.assign(built.branches[i], { sign })
  })
  plan.branches.forEach(({ at, practise, quiz }, i) => {
    const branch = built.branches[i]
    const { sfen, side } = branch as { sfen?: string; side?: Side }
    if (!sfen || !side || quiz === false) return
    const showsSign = (now: string) => looksLike({ ...branch, sfen, side }, now, side)
    const run = runOf([at, { course: practise, ply: 0 }], { side, yours: branch.yours, showsSign }, courses)
    if (!run) return
    Object.assign(branch, { run })
    asked++
  })
  branches += built.branches.length
  writeFileSync(`${OUT}/${plan.id}.json`, JSON.stringify(built))
}
console.log(`${readdirSync(OUT).length} plans, ${branches} branches, ${asked} to recognise, ${errors.length} errors`)
if (errors.length) {
  console.log(errors.join('\n'))
  process.exit(1)
}
