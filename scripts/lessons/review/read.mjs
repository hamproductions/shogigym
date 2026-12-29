import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { apply, attackers, inCheck, isMate, letter, parse, squareOf, usiOf, START } from './rules.mjs'
import { picture } from './show.mjs'
import { courses, nodes } from './collect.mjs'

const side = (turn) => (turn > 0 ? '▲' : '△')
const list = (position, square, by) =>
  attackers(position, square, by)
    .map((from) => letter(position.cells[from]) + usiOf(from))
    .join(',') || 'none'

function told(position, usi) {
  const to = squareOf(usi.slice(2, 4))
  const drop = usi[1] === '*'
  const taken = position.cells[to]
  const next = apply(position, usi)
  const name = drop ? `${usi[0]}*${usi.slice(2)}` : `${letter(position.cells[squareOf(usi)])}${usi}`
  const facts = [taken && `takes ${letter(taken)}`, isMate(next) ? 'MATE' : inCheck(next) && 'check'].filter(Boolean).join(', ')
  return [next, `${side(position.turn)}${name}${facts ? ` (${facts})` : ''}`]
}
function after(position, usi) {
  const to = squareOf(usi.slice(2, 4))
  const mover = -position.turn
  return `on ${usiOf(to)}: attacked by ${list(position, to, -mover)}; guarded by ${list(position, to, mover)}`
}
const say = (text) => `J: ${text.ja}\nE: ${text.en}`

function step(position, { moves = [], ask, asks, text, task, kind }, label, out) {
  const names = []
  const questions = { ...(ask ? { 0: ask } : {}), ...asks }
  for (const [i, usi] of moves.entries()) {
    if (questions[i]) out.push(`  ask before ${usi}: J: ${questions[i].ja} | E: ${questions[i].en}`)
    const [next, name] = told(position, usi)
    names.push(name)
    position = next
  }
  if (moves.length) out.push(`${label}${kind ? ` ${kind}` : ''} ${names.join(' ')} [${after(position, moves.at(-1))}]`)
  else out.push(label)
  if (text) out.push(say(text))
  if (task) {
    out.push(
      `  task ${task.kind} ${task.piece ?? ''} → ${task.squares.join(' ')}${task.best ? ` best ${task.best}` : ''}: J: ${task.prompt.ja} | E: ${task.prompt.en}`,
    )
    out.push(`  done: J: ${task.done.ja} | E: ${task.done.en}`)
    for (const [square, miss] of Object.entries(task.misses ?? {})) out.push(`  wrong tap ${square}: J: ${miss.ja} | E: ${miss.en}`)
  }
  return position
}

export function unitText(id) {
  const unit = JSON.parse(readFileSync(`data/lessons/units/${id}.json`, 'utf8'))
  const out = [`# UNIT ${id} | ${unit.title.ja} | ${unit.title.en} | ${unit.path.join(' > ')}`, say(unit.intro)]
  if (unit.check) out.push(`check question: ${say(unit.check.question)}\nanswer: ${say(unit.check.answer)}`)
  unit.chapters.forEach((chapter, c) => {
    out.push(`\n## ${id} chapter ${c + 1} | ${chapter.title.ja} | ${chapter.title.en} | learner: ${chapter.side}`)
    let position = parse(chapter.start === 'startpos' ? START : chapter.start)
    if (chapter.start !== 'startpos') out.push(picture(position))
    else out.push('(standard starting position)')
    const reached = []
    chapter.steps.forEach((entry, i) => {
      position = step(position, entry, `s${i + 1}`, out)
      reached.push(position)
      if (entry.moves?.length > 3) out.push(picture(position))
    })
    if (!(chapter.steps.at(-1).moves?.length > 3) && chapter.steps.some(({ moves }) => moves?.length)) out.push('end of the main line:', picture(position))
    chapter.variations?.forEach((variation, v) => {
      let at = step(reached[variation.from], { ...variation, kind: variation.kind ?? 'deviation' }, `v${v + 1} (after s${variation.from + 1})`, out)
      variation.steps?.forEach((entry, i) => (at = step(at, entry, `v${v + 1}.${i + 1}`, out)))
    })
  })
  return out.join('\n')
}

export function courseText(course) {
  const out = [`# COURSE ${course.id} | ${course.title} | ${course.titleEn} | learner: ${course.userSide}`, `goal: ${course.goalFormation}`]
  for (const idea of course.ideas ?? []) out.push(`idea: J: ${idea.ja} | E: ${idea.en}`)
  for (const { node, path, parent, edge } of nodes(course)) {
    const position = parse(node.sfen)
    if (edge) {
      const [, name] = told(parse(parent.sfen), edge.usi)
      const first = parent.branches[0] !== edge
      if (first) out.push(`-- branch after ${path.length - 1} moves (${path.slice(-4, -1).join(' ')}):`, picture(parse(parent.sfen)))
      if (edge.ask) out.push(`  ask: J: ${edge.ask} | E: ${edge.askEn}`)
      out.push(`${path.length}. ${edge.kind === 'main' ? '' : `${edge.kind} `}${edge.slip ? 'slip ' : ''}${name}`)
      for (const key of ['note', 'punishNote']) if (edge[key]) out.push(`  ${key} J: ${edge[key]}\n  E: ${edge[`${key}En`]}`)
    }
    if (node.comment) out.push(`  * J: ${node.comment}\n  E: ${node.commentEn}`)
    if (!node.branches?.length) out.push('end of this line:', picture(position))
  }
  return out.join('\n')
}

if (process.argv[1]?.endsWith('read.mjs')) {
  const [, , kind, folder, limit, ...ids] = process.argv
  mkdirSync(folder, { recursive: true })
  const texts =
    kind === 'units'
      ? ids.map((id) => [id, unitText(id)])
      : courses()
          .filter(({ id }) => !ids.length || ids.includes(id))
          .map((course) => [course.id, courseText(course)])
  const packets = [[]]
  let size = 0
  for (const entry of texts) {
    if (size && size + entry[1].length > Number(limit)) {
      packets.push([])
      size = 0
    }
    packets.at(-1).push(entry)
    size += entry[1].length
  }
  packets.forEach((packet, i) => {
    writeFileSync(`${folder}/${kind}-${String(i + 1).padStart(2, '0')}.txt`, packet.map(([, text]) => text).join('\n\n'))
    console.log(
      i + 1,
      packet.reduce((sum, [, text]) => sum + text.length, 0),
      packet.map(([id]) => id).join(' '),
    )
  })
}
