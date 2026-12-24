import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import type { FlowLink, Sheet, SheetBlock, SheetBoard, SheetCard, SheetEntry, SheetLinkKind } from '../../src/features/sheets/types'
import { applyUsi, engineReady, positionOf } from '../../src/utils/shogi'
import { evaluate } from './engine-scores'
import { isPocket, pocketIds, pocketSheet, setupFaults, singleMoves } from './pocket-sheets'
import { checkBoard, type Report } from './sheet-board'
import { checkFlow } from './sheet-flow'
import { isMate } from './sheet-mate'
import type { Text } from './unit'

const args = process.argv.slice(2)
const flags = args.filter((arg) => arg.startsWith('--'))
const option = (name: string) => flags.find((flag) => flag.startsWith(`--${name}=`))?.slice(name.length + 3)
const IN = option('in') ?? 'data/sheets'
const OUT = option('out') ?? 'src/data/sheets'
const checkOnly = flags.includes('--check')
const useEngine = flags.includes('--engine')
const only = args.filter((arg) => !arg.startsWith('--')).map((arg) => arg.replace(/^.*\//, '').replace(/\.json$/, ''))
const unknownFlag = flags.find((flag) => !/^--(check|engine|in=.+|out=.+)$/.test(flag))
if (unknownFlag) {
  console.log(`unknown option ${unknownFlag}. Usage: bun scripts/lessons/build-sheets.ts [id ...] [--check] [--engine] [--in=dir] [--out=dir]`)
  process.exit(1)
}

type Limit = Record<'ja' | 'en', number>
const REMEMBER = { ja: 32, en: 80 }
const CARD_TITLE = { ja: 14, en: 34 }
const CARD_TEXT = { ja: 48, en: 110 }
const FLOW_TEXT = { ja: 30, en: 75 }
const FLOW_LABEL = { ja: 12, en: 26 }
const GROUPS = ['start', 'tactics', 'mates', 'castles', 'openings']
const LOSS = 300

type Finding = { level: 'ERROR' | 'NOTE'; where: string; message: string }
type Counted = { boards: { board: SheetBoard; where: string }[] }

const read = (file: string) => JSON.parse(readFileSync(file, 'utf8'))
const jsonIn = (dir: string) => (existsSync(dir) ? readdirSync(dir).filter((name) => name.endsWith('.json') && name !== 'index.json') : [])

const sheetIds = () => [...jsonIn(IN).map((name) => name.slice(0, -5)), ...pocketIds()]

let courses: Set<string> | undefined
const courseIds = () =>
  (courses ??= new Set(
    ['src/data/joseki', 'src/data/lessons'].flatMap((dir) =>
      jsonIn(dir).flatMap((file) => {
        const data = read(`${dir}/${file}`)
        return ((data.courses ?? [data]) as { id: string }[]).map(({ id }) => id)
      }),
    ),
  ))
let tesuji: Set<string> | undefined
const tesujiNames = () => (tesuji ??= new Set((read('src/data/tesuji-drills.json') as { tesuji: string }[]).map((drill) => drill.tesuji)))

const LINKS: Record<SheetLinkKind, { known: (id: string) => boolean; what: string }> = {
  lesson: { known: (id) => existsSync(`data/lessons/units/${id}.json`), what: 'lesson unit in data/lessons/units' },
  course: { known: (id) => courseIds().has(id), what: 'course id in src/data/joseki or src/data/lessons' },
  tesuji: { known: (id) => tesujiNames().has(id), what: 'tesuji name with drills (Japanese, as in src/app/tesuji.ts)' },
  sheet: { known: (id) => sheetIds().includes(id), what: 'cheat sheet' },
  tsume: { known: (id) => ['1', '3', '5', '7'].includes(id), what: 'mate length 1, 3, 5 or 7' },
}

function checkLink({ kind, id }: FlowLink, where: string, { error }: Report) {
  const target = LINKS[kind]
  if (!target) error(`${where}.kind`, `"${kind}" is not one of ${Object.keys(LINKS).join(', ')}`)
  else if (!target.known(id)) error(`${where}.id`, `"${id}" is not a ${target.what}`)
}

function checkText(value: Text | undefined, where: string, { error, note }: Report, limit?: Limit) {
  for (const lang of ['ja', 'en'] as const) {
    const words = value?.[lang]
    if (typeof words !== 'string' || !words.trim()) {
      error(`${where}.${lang}`, 'missing')
      continue
    }
    const length = [...words.replaceAll('\u2060', '')].length
    if (limit && length > limit[lang]) error(`${where}.${lang}`, `${length} characters, at most ${limit[lang]}`)
    if (/—|--/.test(words)) note(`${where}.${lang}`, 'has a long dash; use a comma or a full stop')
  }
}

function checkCard(card: SheetCard | undefined, where: string, report: Report, counted: Counted) {
  if (!card) return report.error(where, 'missing')
  checkText(card.title, `${where}.title`, report, CARD_TITLE)
  if (card.text) checkText(card.text, `${where}.text`, report, CARD_TEXT)
  if (card.ask) checkText(card.ask, `${where}.ask`, report, CARD_TEXT)
  if (card.ask && !card.board?.answer && !card.board?.theirs) report.error(`${where}.ask`, 'needs a board with an answer')
  if (card.tone && !['good', 'bad'].includes(card.tone)) report.error(`${where}.tone`, `"${card.tone}" is not good or bad`)
  if (!card.board) return
  counted.boards.push({ board: card.board, where: `${where}.board` })
  checkBoard(
    card.board,
    [card.title, card.text].filter((text): text is Text => !!text?.ja && !!text.en),
    `${where}.board`,
    report,
    card.tone,
  )
}

function checkBlock(block: SheetBlock, where: string, report: Report, counted: Counted) {
  if (block.title) checkText(block.title, `${where}.title`, report)
  if (block.kind === 'cards') {
    const count = block.cards?.length ?? 0
    if (count < 3 || count > 9) report.error(`${where}.cards`, `${count} cards; use 3 to 9`)
    block.cards?.forEach((card, i) => checkCard(card, `${where}.cards[${i}]`, report, counted))
  } else if (block.kind === 'pairs') {
    if (!block.pairs?.length) report.error(`${where}.pairs`, 'is empty')
    block.pairs?.forEach((pair, i) => {
      checkCard(pair.good, `${where}.pairs[${i}].good`, report, counted)
      checkCard(pair.bad && { ...pair.bad, tone: pair.bad.tone ?? 'bad' }, `${where}.pairs[${i}].bad`, report, counted)
    })
  } else if (block.kind === 'ladder') {
    if (!block.items?.length) report.error(`${where}.items`, 'is empty')
    block.items?.forEach((item, i) => {
      if (!/^(\+?[PLNSBR]|G|K)$/.test(item.piece)) report.error(`${where}.items[${i}].piece`, `"${item.piece}" is not one of P L N S G B R K +P +L +N +S +B +R`)
      if (!Number.isFinite(item.value) || item.value <= 0) report.error(`${where}.items[${i}].value`, 'must be a number above 0')
      if (item.text) checkText(item.text, `${where}.items[${i}].text`, report, CARD_TEXT)
    })
  } else if (block.kind === 'flow') {
    const count = block.nodes?.length ?? 0
    if (count < 4 || count > 12) report.error(`${where}.nodes`, `${count} nodes; use 4 to 12`)
    block.nodes?.forEach((node, i) => {
      const at = `${where}.nodes[${i}]`
      checkText(node.text, `${at}.text`, report, FLOW_TEXT)
      node.next?.forEach(({ label }, n) => label && checkText(label, `${at}.next[${n}].label`, report, FLOW_LABEL))
      if (node.link) checkLink(node.link, `${at}.link`, report)
      if (node.link && node.next.length) report.error(`${at}.link`, 'only an end of the chart has a link')
      if (!node.board) return
      counted.boards.push({ board: node.board, where: `${at}.board` })
      checkBoard(node.board, node.text?.ja && node.text.en ? [node.text] : [], `${at}.board`, report)
    })
    if (block.nodes?.length) checkFlow(block.start, block.nodes, where, report)
  } else report.error(`${where}.kind`, `"${(block as { kind: string }).kind}" is not cards, pairs, ladder or flow`)
}

function compareWithEngine({ boards }: Counted, report: Report) {
  const asked = boards.flatMap(({ board, where }) => {
    const next = board.answer && engineReady(board.sfen) ? applyUsi(board.sfen, board.answer) : null
    return next && !isMate(positionOf(next)) ? [{ where, answer: board.answer!, sfens: [board.sfen, next] }] : []
  })
  const scores = evaluate(asked.flatMap(({ sfens }) => sfens))
  asked.forEach(({ where, answer }, i) => {
    const [before, after] = [scores[i * 2], scores[i * 2 + 1]]
    const loss = before.score + after.score
    if (loss > LOSS) report.note(`${where}.answer`, `${answer} loses ${loss} against ${before.best} in a 400 ms search; check it with a longer one`)
  })
  const skipped = boards.filter(({ board }) => board.answer && !engineReady(board.sfen))
  if (skipped.length)
    report.note('--engine', `${skipped.length} answers not searched, the board has no two kings: ${skipped.map(({ where }) => where).join(', ')}`)
}

function checkSheet(id: string) {
  const file = isPocket(id) ? `${id} (from data/plans)` : `${IN}/${id}.json`
  const findings: Finding[] = []
  const report: Report = {
    error: (where, message) => void findings.push({ level: 'ERROR', where, message }),
    note: (where, message) => void findings.push({ level: 'NOTE', where, message }),
  }
  const counted: Counted = { boards: [] }
  let sheet: Sheet | undefined
  try {
    sheet = isPocket(id) ? pocketSheet(id) : (read(file) as Sheet)
    if (sheet.id !== id || !/^[a-z0-9-]+$/.test(id)) report.error('id', `"${sheet.id}" must be kebab-case and equal the file name`)
    if (id === 'index') report.error('id', '"index" is taken by the built list')
    if (!Number.isFinite(sheet.order)) report.error('order', 'must be a number')
    if (!GROUPS.includes(sheet.group)) report.error('group', `"${sheet.group}" is not one of ${GROUPS.join(', ')}`)
    checkText(sheet.title, 'title', report)
    checkText(sheet.remember, 'remember', report, REMEMBER)
    const count = sheet.blocks?.length ?? 0
    if (count < 1 || count > 4) report.error('blocks', `${count} blocks; use 1 to 4`)
    if (isPocket(id)) for (const fault of setupFaults(sheet)) report.error('blocks[0]', fault)
    const checkable = isPocket(id) ? singleMoves(sheet) : sheet
    checkable.blocks?.forEach((block, i) => checkBlock(block, `blocks[${i}]`, report, counted))
    if (counted.boards.length < 3) report.error('blocks', `${counted.boards.length} boards; every sheet needs at least 3`)
    sheet.links?.forEach((link, i) => {
      checkText(link.label, `links[${i}].label`, report)
      checkLink(link, `links[${i}]`, report)
    })
    if (useEngine && !findings.some(({ level }) => level === 'ERROR')) compareWithEngine(counted, report)
  } catch (error) {
    report.error('file', (error as Error).message)
  }
  const failed = findings.some(({ level }) => level === 'ERROR')
  const answers = counted.boards.filter(({ board }) => board.answer).length
  console.log(`${file}: ${failed ? 'FAIL' : 'ok'} (${counted.boards.length} boards, ${answers} answers)`)
  for (const { level, where, message } of findings) console.log(`  ${level} ${file} ${where}: ${message}`)
  return { sheet, failed }
}

const place = (file: string, value: unknown) => {
  const part = `${OUT}/.${file}.${process.pid}`
  writeFileSync(part, JSON.stringify(value))
  renameSync(part, `${OUT}/${file}`)
}

const recallCount = ({ blocks }: Sheet) =>
  blocks
    .flatMap((block) => (block.kind === 'cards' ? block.cards : block.kind === 'pairs' ? block.pairs.flatMap(({ good, bad }) => [good, bad]) : []))
    .filter(({ board }) => board?.answer).length

const coverOf = ({ blocks }: Sheet) =>
  blocks
    .flatMap((block) =>
      block.kind === 'cards'
        ? block.cards.map((card) => card.board)
        : block.kind === 'pairs'
          ? block.pairs.flatMap(({ good, bad }) => [good.board, bad.board])
          : block.kind === 'flow'
            ? block.nodes.map((node) => node.board)
            : [],
    )
    .find((board) => !!board)

const ids = only.length ? only : sheetIds()
const checked = ids.map(checkSheet)
const failures = checked.filter(({ failed }) => failed).length
const orders = new Map<number, string>()
for (const { sheet } of checked) {
  if (!sheet) continue
  if (orders.has(sheet.order)) console.log(`NOTE order ${sheet.order} is used by ${orders.get(sheet.order)} and ${sheet.id}; they are then sorted by id`)
  orders.set(sheet.order, sheet.id)
}

if (failures) {
  console.log(`${failures} of ${ids.length} sheets have errors; nothing written`)
  process.exit(1)
}
if (checkOnly) console.log(`${ids.length} sheets checked, 0 errors`)
else {
  mkdirSync(OUT, { recursive: true })
  for (const { sheet } of checked) place(`${sheet!.id}.json`, sheet)
  const sources = new Set(sheetIds())
  for (const name of jsonIn(OUT)) if (!sources.has(name.slice(0, -5))) rmSync(`${OUT}/${name}`)
  const index = jsonIn(OUT)
    .map((name): SheetEntry => {
      const sheet = read(`${OUT}/${name}`) as Sheet
      const { id, order, group, title, remember } = sheet
      return { id, order, group, title, remember, cover: coverOf(sheet), recall: recallCount(sheet) }
    })
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id))
  place('index.json', index)
  console.log(`${ids.length} sheets written, ${index.length} in ${OUT}/index.json`)
}
