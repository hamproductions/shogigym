import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { Color, PieceType, Position, Square } from 'tsshogi'
import { legalTargets } from '../../src/utils/shogi.ts'
import { buildUnit } from './unit.ts'

const PIECES = {
  king: PieceType.KING,
  rook: PieceType.ROOK,
  bishop: PieceType.BISHOP,
  gold: PieceType.GOLD,
  silver: PieceType.SILVER,
  knight: PieceType.KNIGHT,
  lance: PieceType.LANCE,
  pawn: PieceType.PAWN,
  dragon: PieceType.DRAGON,
  horse: PieceType.HORSE,
  tokin: PieceType.PROM_PAWN,
  'flipped pawn': PieceType.PROM_PAWN,
  'flipped lance': PieceType.PROM_LANCE,
  'flipped knight': PieceType.PROM_KNIGHT,
  'flipped silver': PieceType.PROM_SILVER,
  'promoted pawn': PieceType.PROM_PAWN,
  'promoted lance': PieceType.PROM_LANCE,
  'promoted knight': PieceType.PROM_KNIGHT,
  'promoted silver': PieceType.PROM_SILVER,
  'promoted rook': PieceType.DRAGON,
  'promoted bishop': PieceType.HORSE,
}
const NAME = Object.keys(PIECES)
  .sort((a, b) => b.length - a.length)
  .join('|')
const OWNER = "your opponent[’']s|the enemy|your own|your|the|an?"
const MOVES = new RegExp(`^Tap every square (${OWNER}) (${NAME})(?: on the (left|right) edge)? can (?:safely )?(?:move to|reach|escape to|run to)`, 'i')
const TAP = new RegExp(`^(${OWNER})?\\s*(one|two|three|four)?\\s*(?:left |right )?(${NAME})(s?)(?=$|[\\s,.!])`, 'i')
const ANSWER = new RegExp(`^(?:(?:It is|The answer is) )?(?:the )?(${NAME})[.!]`, 'i')
const COLLECT = new RegExp(`\\bwith (?:the |your |an? )(${NAME})\\b`, 'i')
const RANKS = '一二三四五六七八九'
const JAPANESE = {
  王将: PieceType.KING,
  玉: PieceType.KING,
  王: PieceType.KING,
  飛車: PieceType.ROOK,
  飛: PieceType.ROOK,
  角: PieceType.BISHOP,
  金: PieceType.GOLD,
  銀: PieceType.SILVER,
  桂馬: PieceType.KNIGHT,
  桂: PieceType.KNIGHT,
  香車: PieceType.LANCE,
  香: PieceType.LANCE,
  歩: PieceType.PAWN,
  竜: PieceType.DRAGON,
  龍: PieceType.DRAGON,
  馬: PieceType.HORSE,
  と金: PieceType.PROM_PAWN,
  成銀: PieceType.PROM_SILVER,
  成桂: PieceType.PROM_KNIGHT,
  成香: PieceType.PROM_LANCE,
}
const JA_NAME = Object.keys(JAPANESE)
  .sort((a, b) => b.length - a.length)
  .join('|')
const counts = {
  units: 0,
  chapters: 0,
  nodes: 0,
  moves: 0,
  tasks: 0,
  pairs: 0,
  movementTasks: 0,
  pieceTasks: 0,
  collectPieces: 0,
  occupancyClaims: 0,
  illustratedClaims: 0,
}
const errors = []
const notes = []
const unhandled = []
const sources = []
const same = (a, b) => a.length === b.length && [...a].sort().every((value, i) => value === [...b].sort()[i])
const typeOf = (text, pattern) => {
  const name = text.match(pattern)?.[1].toLowerCase()
  return name ? PIECES[name] : undefined
}
const ownerOf = (words, side) => {
  if (/enemy|opponent/i.test(words)) return side === 'sente' ? Color.WHITE : Color.BLACK
  if (/your/i.test(words)) return side === 'sente' ? Color.BLACK : Color.WHITE
  return null
}
const requestsOf = (text, side) => {
  if (!text.startsWith('Tap ')) return { requests: [], total: null }
  const requests = []
  let rest = text.slice(4)
  while (true) {
    const match = rest.match(TAP)
    if (!match) break
    const [, owner = '', count, name, plural] = match
    requests.push({
      type: PIECES[name.toLowerCase()],
      color: ownerOf(owner, side),
      plural: !!plural,
      count: count ? { one: 1, two: 2, three: 3, four: 4 }[count.toLowerCase()] : plural ? null : 1,
    })
    rest = rest.slice(match[0].length)
    const separator = rest.match(/^(?:,\s*(?:and\s+)?|\s+and\s+)/)
    if (!separator) break
    rest = rest.slice(separator[0].length)
  }
  const unresolved = new RegExp(`\\band (?:${OWNER}) (?:one |two |three |four )?(?:${NAME})\\b`, 'i').test(rest)
  const total = requests.length > 1 && requests.every((r) => r.plural) && requests.slice(1).every((r) => r.count === null) ? requests[0].count : null
  if (total !== null) requests[0].count = null
  return { requests, total, unresolved }
}
const squares = (text) => {
  const normalized = text.normalize('NFKC')
  return [
    ...new Set([
      ...[...normalized.matchAll(/\b([1-9])([a-i])\b/gi)].map(([, file, rank]) => file + rank.toLowerCase()),
      ...[...normalized.matchAll(/([1-9])([一二三四五六七八九])/g)].map(([, file, rank]) => file + 'abcdefghi'[RANKS.indexOf(rank)]),
    ]),
  ].sort()
}

function paired(value, where) {
  if (!value || typeof value !== 'object') return
  if (typeof value.ja === 'string' && typeof value.en === 'string') {
    counts.pairs++
    const ja = squares(value.ja)
    const en = squares(value.en)
    if (!same(ja, en)) notes.push({ kind: 'bilingual-squares', where, ja, en, text: value })
    return
  }
  for (const [key, child] of Object.entries(value)) paired(child, `${where}.${key}`)
}

function taskOf(task, sfen, side, where) {
  counts.tasks++
  const position = Position.newBySFEN(sfen)
  if (!position) throw new Error(`Invalid task position: ${where}`)
  const at = (usi) => position.board.at(Square.newByUSI(usi))
  const prompt = task.prompt.en
  if (task.kind === 'collect') {
    const type = typeOf(prompt, COLLECT)
    if (type !== undefined) {
      counts.collectPieces++
      if (at(task.piece)?.type !== type) errors.push({ kind: 'collect-piece', where, sfen, expected: type, actual: at(task.piece), task })
    } else unhandled.push({ where, kind: task.kind, prompt, reason: 'No explicit collect-piece statement' })
    return
  }
  let checked = false
  const movement = prompt.match(MOVES)
  if (movement) {
    const [, owner, name, edge] = movement
    const type = PIECES[name.toLowerCase()]
    const color = ownerOf(owner, side)
    const pieces = position.board.listNonEmptySquares().filter((square) => {
      const piece = position.board.at(square)
      const file = edge === 'left' ? (side === 'sente' ? 9 : 1) : side === 'sente' ? 1 : 9
      return piece.type === type && (color === null || piece.color === color) && (!edge || square.file === file)
    })
    const direction = prompt.match(/to the (right|left) along the (?:first rank|bottom row)/i)?.[1]
    const choices = pieces.map((square) => {
      const own = position.clone()
      own.setColor(position.board.at(square).color)
      const destinations = legalTargets(own, square).map(({ usi }) => usi)
      const sign = (side === 'sente' ? 1 : -1) * (direction === 'left' ? 1 : -1)
      return {
        from: square.usi,
        squares: direction ? destinations.filter((usi) => usi[1] === square.usi[1] && (Number(usi[0]) - square.file) * sign > 0) : destinations,
      }
    })
    if (choices.length === 1) {
      counts.movementTasks++
      checked = true
      if (!same(choices[0].squares, task.squares)) errors.push({ kind: 'movement-targets', where, sfen, task, choices })
    } else unhandled.push({ where, kind: task.kind, prompt, reason: 'Movement source is not unique', choices })
  }
  const parsed = requestsOf(prompt, side)
  const requests = parsed.unresolved ? [] : parsed.requests
  const answer = typeOf(task.done.en, ANSWER)
  if (!requests.length && !parsed.unresolved && answer !== undefined) requests.push({ type: answer, color: null, count: null })
  if (requests.length) {
    counts.pieceTasks++
    checked = true
    const remaining = task.squares.map((usi) => ({ usi, piece: at(usi) }))
    const fits = (piece, request) => piece?.type === request.type && (request.color === null || piece.color === request.color)
    let valid =
      remaining.length > 0 &&
      new Set(task.squares).size === remaining.length &&
      (parsed.total === null || parsed.total === remaining.length) &&
      remaining.every(({ piece }) => requests.some((request) => fits(piece, request)))
    for (const request of requests) {
      const count = remaining.filter(({ piece }) => fits(piece, request)).length
      if (request.count !== null && count !== request.count) valid = false
    }
    if (!valid) errors.push({ kind: 'tap-piece', where, sfen, expected: requests, actual: remaining, task })
  }
  if (!checked && !movement) unhandled.push({ where, kind: task.kind, prompt, reason: 'No supported explicit statement' })
}

function visit(node, side, where) {
  counts.nodes++
  const position = Position.newBySFEN(node.sfen)
  for (const [language, text = ''] of [
    ['ja', node.comment],
    ['en', node.commentEn],
  ]) {
    const claims =
      language === 'ja'
        ? [...text.normalize('NFKC').matchAll(new RegExp(`([1-9])([一二三四五六七八九])の(${JA_NAME})`, 'g'))].map(([words, file, rank, name]) => ({
            words,
            square: file + 'abcdefghi'[RANKS.indexOf(rank)],
            type: JAPANESE[name],
          }))
        : [...text.matchAll(new RegExp(`\\b(${NAME}) (?:on|at) ([1-9][a-i])\\b`, 'gi'))].map(([words, name, square]) => ({
            words,
            square: square.toLowerCase(),
            type: PIECES[name.toLowerCase()],
          }))
    for (const claim of claims) {
      counts.occupancyClaims++
      const illustrated = node.figures?.some((figure) => figure.crop || figure.pieces)
      if (illustrated) counts.illustratedClaims++
      const actual = position.board.at(Square.newByUSI(claim.square))
      if (illustrated || actual?.type !== claim.type)
        notes.push({ kind: illustrated ? 'illustrated-piece-square' : 'piece-square', where, sfen: node.sfen, language, claim, actual, text })
    }
  }
  for (const figure of node.figures ?? []) if (figure.task) taskOf(figure.task, node.sfen, side, `${where} figure ${figure.id}`)
  for (const branch of node.branches) {
    counts.moves++
    visit(branch.child, side, `${where} ${branch.usi}`)
  }
}

const args = process.argv.slice(2)
const option = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback)
const output = option('--out', '.cache/lesson-consistency.json')
const input = option('--units-dir', 'data/lessons/units')
const only = args.filter((arg, i) => !['--out', '--units-dir'].includes(arg) && !['--out', '--units-dir'].includes(args[i - 1]))
for (const file of readdirSync(input)
  .filter((name) => name.endsWith('.json'))
  .sort()) {
  const id = file.slice(0, -5)
  if (only.length && !only.includes(id)) continue
  const source = readFileSync(`${input}/${file}`, 'utf8')
  const unit = JSON.parse(source)
  sources.push({ file, sha256: createHash('sha256').update(source).digest('hex') })
  counts.units++
  paired(unit, id)
  try {
    const courses = buildUnit(unit)
    counts.chapters += courses.length
    for (const course of courses) visit(course.root, course.userSide, course.id)
  } catch (error) {
    errors.push({ kind: 'replay', where: id, message: String(error) })
  }
}
if (!counts.units) errors.push({ kind: 'scope', message: 'No authored units selected' })
const report = {
  counts,
  errors,
  notes,
  unhandled,
  sources,
  limits:
    'Checks legal replay, question side, recognized task piece types/counts/explicit ownership, uniquely identified movement sources, and coordinate set parity. Unhandled tasks and occupancy/coordinate notes need manual review. Positional qualifiers, coordinate order, strategic quality, complete bilingual meaning, and all prose claims are not proved.',
}
mkdirSync(dirname(output), { recursive: true })
writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`)
console.log(
  JSON.stringify({
    ...counts,
    errors: errors.length,
    notes: notes.length,
    unhandled: unhandled.length,
    noteKinds: Object.fromEntries([...new Set(notes.map(({ kind }) => kind))].map((kind) => [kind, notes.filter((note) => note.kind === kind).length])),
    output,
  }),
)
process.exitCode = errors.length ? 1 : 0
