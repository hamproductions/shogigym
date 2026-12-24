import { Color, Square, type Position } from 'tsshogi'
import { solveCollect } from '../../src/app/modes/lesson/tasks/collect'
import type { CollectTask, LessonTask, TapTask } from '../../src/utils/curriculum'
import { legalTargets, positionOf } from '../../src/utils/shogi'
import type { Figure, Node, Step } from './unit'

const LIMIT = { ja: 45, en: 110 }
const MANY_TAPS = 12
const FIELDS = { tap: ['kind', 'prompt', 'squares', 'done', 'misses'], collect: ['kind', 'prompt', 'piece', 'squares', 'best', 'done'] }
const SQUARE = /^[1-9][a-i]$/

function checkText(text: unknown, lang: 'ja' | 'en', what: string, errors: string[]) {
  if (typeof text !== 'string' || !text.trim()) errors.push(`${what} is missing`)
  else if ([...text].length > LIMIT[lang]) errors.push(`${what} has ${[...text].length} characters, the limit is ${LIMIT[lang]}`)
  else if (text.includes('\n')) errors.push(`${what} must be one line`)
}

function checkMisses({ misses = {}, squares }: TapTask, where: string, errors: string[]) {
  for (const [usi, text] of Object.entries(misses)) {
    const what = `${where}: task.misses.${usi}`
    if (!SQUARE.test(usi)) errors.push(`${what}: write squares as "5e" (file 1-9, rank a-i)`)
    if (squares.includes(usi)) errors.push(`${what} is one of the answers`)
    for (const lang of ['ja', 'en'] as const) checkText(text?.[lang], lang, `${what}.${lang}`, errors)
  }
}

const markSquares = ({ marks }: Pick<Step, 'marks'>) => [
  ...(marks?.boxes ?? []),
  ...(marks?.dashed ?? []),
  ...(marks?.ghosts ?? []),
  ...(marks?.arrows ?? []).map((usi) => usi.slice(2, 4)),
]

function checkShape(task: LessonTask, where: string, errors: string[]) {
  const fields = FIELDS[task.kind]
  if (!fields) return errors.push(`${where}: task.kind must be "tap" or "collect", not "${String(task.kind)}"`)
  for (const key of Object.keys(task))
    if (!fields.includes(key)) errors.push(`${where}: unknown field task.${key} (a ${task.kind} task has ${fields.join(', ')})`)
  for (const field of ['prompt', 'done'] as const)
    for (const lang of ['ja', 'en'] as const) checkText(task[field]?.[lang], lang, `${where}: task.${field}.${lang}`, errors)
  if (!Array.isArray(task.squares) || !task.squares.length) return errors.push(`${where}: task.squares needs at least one square`)
  const wrong = task.squares.filter((usi) => !SQUARE.test(usi))
  if (wrong.length) errors.push(`${where}: task.squares has ${wrong.map((usi) => `"${usi}"`).join(', ')}; write squares as "5e" (file 1-9, rank a-i)`)
  const twice = task.squares.filter((usi, i) => task.squares.indexOf(usi) !== i)
  if (twice.length) errors.push(`${where}: task.squares lists ${twice.join(', ')} twice`)
  if (task.kind === 'tap') return checkMisses(task, where, errors)
  if (!SQUARE.test(task.piece ?? '')) errors.push(`${where}: task.piece must be the square of the piece to move, like "5e"`)
  if (!Number.isInteger(task.best) || task.best < 1) errors.push(`${where}: task.best must be a whole number of moves, 1 or more`)
}

export function checkTaskStep(step: Step, where: string, errors: string[], notes: string[]) {
  const { task } = step
  if (!task) return
  if (step.moves?.length) errors.push(`${where}: a step with a task cannot have moves; put the moves in the step before it`)
  if (step.ask || step.asks) errors.push(`${where}: a step has either a task or a question (ask), not both`)
  if (step.illustration) errors.push(`${where}: an illustration covers the board, so a step with a task cannot have one`)
  checkShape(task, where, errors)
  const shown = Array.isArray(task.squares) ? markSquares(step).filter((usi) => task.squares.includes(usi)) : []
  if (shown.length)
    notes.push(`${where}: marks point at ${[...new Set(shown)].join(', ')}, which the learner has to find; the app hides these marks until the task is done`)
}

const reachOf = (position: Position, from: Square) => {
  const own = position.clone()
  own.setColor(position.board.at(from)!.color)
  return legalTargets(own, from).map(({ usi }) => usi)
}

function checkTap({ squares }: TapTask, position: Position, where: string, notes: string[]) {
  if (squares.length > MANY_TAPS) notes.push(`${where}: ${squares.length} taps is a lot for one task; ${MANY_TAPS} or fewer feels better`)
  const occupied = squares.filter((usi) => position.board.at(Square.newByUSI(usi)!))
  if (occupied.length && occupied.length < squares.length)
    notes.push(`${where}: the answers mix pieces (${occupied.join(', ')}) and empty squares; check that the prompt asks for both`)
  if (squares.length < 3) return
  const reaches = position.board.listNonEmptySquares().map((from) => ({ from, reach: reachOf(position, from) }))
  const differs = ({ reach }: { reach: string[] }) => [reach.filter((usi) => !squares.includes(usi)), squares.filter((usi) => !reach.includes(usi))]
  if (reaches.some((entry) => differs(entry).every((list) => !list.length))) return
  for (const entry of reaches) {
    const [missing, extra] = differs(entry)
    if (missing.length + extra.length > 2 || entry.reach.length < 3) continue
    notes.push(
      `${where}: the answers are almost the moves of the piece on ${entry.from.usi}${missing.length ? `, but ${missing.join(', ')} is missing` : ''}${extra.length ? `, but it cannot go to ${extra.join(', ')}` : ''}; correct this if the prompt asks where that piece can go`,
    )
  }
}

function checkCollect({ piece, squares, best }: CollectTask, position: Position, side: Color, where: string, errors: string[]) {
  const mover = position.board.at(Square.newByUSI(piece)!)
  if (!mover) return errors.push(`${where}: there is no piece on task.piece ${piece}`)
  if (mover.color !== side)
    return errors.push(`${where}: the piece on ${piece} belongs to the opponent; the learner plays ${side === Color.BLACK ? 'sente' : 'gote'}`)
  if (squares.includes(piece)) return errors.push(`${where}: the piece already stands on ${piece}; take that square out of task.squares`)
  const blocked = squares.filter((usi) => position.board.at(Square.newByUSI(usi)!)?.color === side)
  if (blocked.length) return errors.push(`${where}: the learner's own piece stands on ${blocked.join(', ')}, so ${piece} can never reach it`)
  const line = solveCollect(position.sfen, piece, squares)
  if (line === 'unreachable') return errors.push(`${where}: the piece on ${piece} cannot reach all of ${squares.join(', ')} with legal moves`)
  if (line === 'too large') return errors.push(`${where}: too many ways to search; use fewer stars or fewer opponent pieces`)
  if (line.length !== best) errors.push(`${where}: task.best is ${best}, but the fewest moves are ${line.length} (${line.join(' ')})`)
}

const sound = (task: LessonTask) => {
  const errors: string[] = []
  checkShape(task, '', errors)
  return !errors.some((error) => /task\.(kind|squares|piece)/.test(error))
}

export function checkNodeTasks(node: Node, side: 'sente' | 'gote', errors: string[], notes: string[]) {
  const figures = node.figures ?? []
  if (!figures.some((figure) => figure.task)) return
  const at = (figure: Figure) => {
    const [chapter, ...rest] = figure.id.split('-')
    return `chapter ${chapter} ${rest[0][0] === 'v' ? `variation ${rest[0].slice(1)}${rest[1] ? ` step ${rest[1]}` : ''}` : `step ${rest[0]}`}`
  }
  for (const text of [node.comment, node.commentEn])
    if (text && text.split('\n').filter(Boolean).length !== figures.length) {
      errors.push(`${figures.map(at).join(', ')}: these steps share one position with a task, so each text must be one paragraph without line breaks`)
      break
    }
  for (const figure of figures) {
    const { task } = figure
    if (!task || !sound(task.kind === 'collect' ? { ...task, line: undefined } : task)) continue
    const position = positionOf(node.sfen)
    if (task.kind === 'tap') checkTap(task, position, at(figure), notes)
    else checkCollect(task, position, side === 'sente' ? Color.BLACK : Color.WHITE, at(figure), errors)
  }
}
