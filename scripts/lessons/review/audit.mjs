import { START, apply, faults, inCheck, isMate, legalMoves, matingMoves, parse, whyIllegal, write } from './rules.mjs'
import { boards, courses, lessons, nodes, planSources, plans, puzzles, sheets } from './collect.mjs'

const findings = []
const counts = {}
const count = (name, by = 1) => (counts[name] = (counts[name] ?? 0) + by)
const report = (kind, where, detail) => findings.push({ kind, where, detail })
const same = (sfen) => sfen.trim().split(/\s+/).slice(0, 3).join(' ')

function play(sfen, moves, where) {
  let position = parse(sfen)
  for (const [i, usi] of moves.entries()) {
    const reason = whyIllegal(position, usi)
    if (reason) {
      report('illegal move', where, `${i + 1}. ${usi}: ${reason} in ${write(position)}`)
      return null
    }
    count('moves')
    position = apply(position, usi)
  }
  return position
}

function tree(course, kind) {
  const learner = course.userSide === 'gote' ? -1 : 1
  for (const { node, path } of nodes(course)) {
    count(`${kind} positions`)
    const position = parse(node.sfen)
    const where = `${course.id} ${path.join(' ') || 'start'}`
    if (write(position) !== same(node.sfen)) report('position text', where, node.sfen)
    for (const fault of faults(position)) report('impossible position', where, `${fault}: ${node.sfen}`)
    const seen = new Set()
    for (const branch of node.branches ?? []) {
      count(`${kind} moves`)
      if (seen.has(branch.usi)) report('same move twice', where, branch.usi)
      seen.add(branch.usi)
      const reason = whyIllegal(position, branch.usi)
      if (reason) report('illegal move', where, `${branch.usi}: ${reason} in ${node.sfen}`)
      else if (write(apply(position, branch.usi)) !== same(branch.child.sfen)) report('wrong position after a move', where, branch.usi)
      if (branch.ask && position.turn !== learner) report('question on the other side’s move', where, branch.usi)
    }
    if (isMate(position) && node.branches?.length) report('goes on after mate', where, node.sfen)
  }
  if (course.goalSfen) {
    const reached = [...nodes(course)].some(({ node }) => same(node.sfen) === same(course.goalSfen))
    if (!reached) report('goal position is not on any line', course.id, course.goalSfen)
  }
}

for (const course of lessons()) tree(course, 'lesson')
for (const course of courses()) tree(course, 'course')

const starts = new Map([...lessons(), ...courses()].map(({ id, root }) => [id, root.sfen]))
const planned = new Map(planSources().flatMap(({ id, branches }) => branches.map((branch, i) => [`${id}.branches[${i}]`, branch.at?.course])))
for (const page of [...plans(), ...sheets()])
  for (const board of boards(page, page.id)) {
    count('plan and sheet boards')
    const position = parse(board.sfen)
    for (const fault of faults(position)) report('impossible position', board.where, `${fault}: ${board.sfen}`)
    for (const usi of [board.answer, ...(board.also ?? [])].filter((usi) => typeof usi === 'string')) {
      const reason = whyIllegal(position, usi)
      if (reason) report('illegal answer', board.where, `${usi}: ${reason} in ${board.sfen}`)
    }
    if (board.run) {
      const end = play(board.run.start, board.run.moves, `${board.where}.run`)
      const reason = end && board.run.answer && whyIllegal(end, board.run.answer)
      if (reason) report('illegal answer', `${board.where}.run`, `${board.run.answer}: ${reason}`)
    }
    if (board.lead) {
      const end = play(starts.get(planned.get(board.where)) ?? START, board.lead, `${board.where}.lead`)
      if (end && write(end) !== same(board.sfen)) report('lead ends elsewhere', board.where, write(end))
    }
  }

const { drills, tricks, quiet, take, first, isItMate, seats } = puzzles()

for (const { id: group, puzzles: set } of first)
  for (const { id, sfen, answer } of set) {
    count('first mates')
    const position = parse(sfen)
    for (const fault of faults(position)) report('impossible position', id, fault)
    const solutions = matingMoves(position, 1)
    if (!solutions.includes(answer)) report('answer does not mate', id, `${group}: ${answer} in ${sfen}`)
    if (solutions.length > 1) report('several solutions', id, solutions.join(' '))
  }

for (const { id, sfen, answer, also = [] } of drills) {
  count('drills')
  const position = parse(sfen)
  for (const fault of faults(position)) report('impossible position', id, fault)
  for (const usi of [answer, ...also]) {
    const reason = whyIllegal(position, usi)
    if (reason) report('illegal answer', id, `${usi}: ${reason} in ${sfen}`)
  }
}

for (const { id, sfen, answer } of [...tricks.flatMap(({ picture, tiny = [], full = [] }) => [picture, ...tiny, ...full]), ...quiet]) {
  count('first tactics')
  const position = parse(sfen)
  for (const fault of faults(position)) report('impossible position', id ?? sfen, fault)
  const reason = answer && whyIllegal(position, answer)
  if (reason) report('illegal answer', id ?? sfen, `${answer}: ${reason}`)
}
for (const { id, sfen, line } of [...take, ...seats]) {
  count('exchange and seat boards')
  for (const fault of faults(parse(sfen))) report('impossible position', id, fault)
  play(sfen, line, id)
}
for (const { id, sfen } of isItMate) {
  count('is-it-mate boards')
  const position = parse(sfen)
  for (const fault of faults(position)) report('impossible position', id, fault)
  if (!inCheck(position)) report('not a check', id, sfen)
  count(isMate(position) ? 'is-it-mate: mate' : `is-it-mate: ${Math.min(3, legalMoves(position).length)}${legalMoves(position).length > 2 ? '+' : ''} ways out`)
}
for (const kind of [...new Set(findings.map((finding) => finding.kind))]) {
  const group = findings.filter((finding) => finding.kind === kind)
  console.log(`\n${kind}: ${group.length}`)
  for (const { where, detail } of group.slice(0, process.argv.includes('--all') ? undefined : 12)) console.log(`  ${where}: ${detail}`)
}
console.log(`\n${JSON.stringify(counts, null, 1)}`)
