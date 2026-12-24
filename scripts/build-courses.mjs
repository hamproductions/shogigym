import { copyFileSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { InitialPositionSFEN, Position, parseMoves } from 'tsshogi'

const SPEC_DIR = 'scripts/courses'
const OUT_DIR = 'src/data/joseki'
const VENDOR_DIR = 'vendor/shiryu-joseki'

function parseSegment(position, segment, lastMove) {
  const text = segment.moves.trim()
  const usiTokens = text.split(/\s+/)
  if (usiTokens.every((t) => /^([1-9][a-i]|[PLNSGBR]\*)[1-9][a-i]\+?$/.test(t))) {
    const p = position.clone()
    return usiTokens.map((usi) => {
      const move = p.createMoveByUSI(usi)
      if (!move || !p.doMove(move)) throw new Error(`illegal ${usi} in "${text}"`)
      return move
    })
  }
  const [moves, error] = parseMoves(position, text, lastMove)
  if (error) throw new Error(`${error.message} in "${text}"`)
  return moves
}

function buildSegment(position, segment, lastMove, idPrefix) {
  const moves = parseSegment(position, segment, lastMove)
  const p = position.clone()
  const head = { branches: [] }
  const slips = segment.slip === true ? [0] : (segment.slip ?? [])
  let node = head
  moves.forEach((move, i) => {
    const notes = segment.notes ?? {}
    const branch = { usi: move.usi, kind: i === 0 ? (segment.kind ?? 'main') : 'main' }
    if (slips.includes(i)) branch.slip = true
    if (notes[i]) branch.note = notes[i]
    if (segment.notesEn?.[i]) branch.noteEn = segment.notesEn[i]
    if (segment.asks?.[i]) branch.ask = segment.asks[i]
    if (segment.asksEn?.[i]) branch.askEn = segment.asksEn[i]
    if (i === 0 && segment.punishNote) branch.punishNote = segment.punishNote
    if (i === 0 && segment.punishNoteEn) branch.punishNoteEn = segment.punishNoteEn
    if (i === 0 && segment.aim) branch.aim = segment.aim
    p.doMove(move)
    branch.child = { id: `${idPrefix}_${i}`, sfen: p.sfen, branches: [] }
    node.branches.push(branch)
    node = branch.child
  })
  if (segment.comment) node.comment = segment.comment
  if (segment.commentEn) node.commentEn = segment.commentEn
  ;(segment.branches ?? []).forEach((child, i) => {
    const sub = buildSegment(p, child, moves.at(-1), `${idPrefix}b${i}`)
    mergeInto(node, sub.head.branches)
  })
  return { head, last: node }
}

const RANK = { main: 0, alt: 1, deviation: 2 }

function mergeInto(node, branches) {
  for (const branch of branches) {
    const existing = node.branches.find((b) => b.usi === branch.usi)
    if (!existing) {
      node.branches.push(branch)
      continue
    }
    if (RANK[branch.kind] < RANK[existing.kind]) existing.kind = branch.kind
    for (const key of ['note', 'noteEn', 'aim', 'punishNote', 'punishNoteEn', 'ask', 'askEn']) if (!existing[key] && branch[key]) existing[key] = branch[key]
    if (branch.child) {
      if (!existing.child.comment && branch.child.comment) existing.child.comment = branch.child.comment
      if (!existing.child.commentEn && branch.child.commentEn) existing.child.commentEn = branch.child.commentEn
      mergeInto(existing.child, branch.child.branches)
    }
  }
}

const vendorArg = process.argv.indexOf('--vendor')
if (vendorArg > 0) {
  const [checkout, commit] = process.argv.slice(vendorArg + 1, vendorArg + 3)
  if (!checkout || !/^[0-9a-f]{40}$/.test(commit ?? '')) throw new Error('usage: --vendor <shiryu checkout> <40-char commit>')
  const from = `${checkout}/src/data/joseki`
  const to = `${VENDOR_DIR}/src/data/joseki`
  rmSync(to, { recursive: true, force: true })
  mkdirSync(to, { recursive: true })
  for (const file of readdirSync(from).filter((f) => f.endsWith('.json') && !f.startsWith('_'))) copyFileSync(`${from}/${file}`, `${to}/${file}`)
  for (const file of ['LICENSE', 'DESIGN.md']) copyFileSync(`${checkout}/${file}`, `${VENDOR_DIR}/${file}`)
  writeFileSync(`${VENDOR_DIR}/SOURCE_COMMIT`, commit + '\n')
  console.log(`vendored ${readdirSync(to).length} courses from ${commit}`)
}

function checkQuestions(node, side, id) {
  for (const branch of node.branches) {
    if (branch.ask || branch.askEn) {
      if (!branch.ask || !branch.askEn) throw new Error(`${id}: question needs ja and en at ${branch.usi}`)
      if (branch.kind !== 'main') throw new Error(`${id}: question on a ${branch.kind} move ${branch.usi}`)
      if ((node.sfen.split(' ')[1] === 'b' ? 'sente' : 'gote') !== side) throw new Error(`${id}: question on the opponent's move ${branch.usi}`)
    }
    checkQuestions(branch.child, side, id)
  }
}

function checkIdeas(ideas, id) {
  if (!Array.isArray(ideas) || ideas.length < 2 || ideas.length > 4) throw new Error(`${id}: needs 2 to 4 ideas`)
  for (const idea of ideas) if (!idea.ja?.trim() || !idea.en?.trim()) throw new Error(`${id}: every idea needs ja and en`)
}

mkdirSync(OUT_DIR, { recursive: true })
const onlyArg = process.argv.indexOf('--only')
const selected = onlyArg > 0 ? new Set((process.argv[onlyArg + 1] ?? '').split(',').filter(Boolean)) : null
const specs = readdirSync(SPEC_DIR).filter((file) => file.endsWith('.mjs'))
if (selected && (!selected.size || [...selected].some((id) => !specs.includes(`${id}.mjs`))))
  throw new Error('--only requires existing course spec names separated by commas')
for (const file of specs.filter((file) => !selected || selected.has(file.slice(0, -4)))) {
  const { default: spec } = await import(pathToFileURL(`${SPEC_DIR}/${file}`).href)
  const start = Position.newBySFEN(spec.startSfen ?? InitialPositionSFEN.STANDARD)
  if (!start) throw new Error(`${spec.id}: invalid startSfen`)
  const { head } = buildSegment(start, spec.line, undefined, 'n')
  checkQuestions({ sfen: start.sfen, branches: head.branches }, spec.userSide ?? spec.mySide, spec.id)
  if (spec.ideas) checkIdeas(spec.ideas, spec.id)
  const meta = { ...spec }
  delete meta.line
  delete meta.startSfen
  const course = {
    ...meta,
    root: { id: 'n0', sfen: start.sfen, comment: spec.rootComment, ...(spec.rootCommentEn ? { commentEn: spec.rootCommentEn } : {}), branches: head.branches },
  }
  delete course.rootComment
  delete course.rootCommentEn
  writeFileSync(`${OUT_DIR}/${spec.id}.json`, JSON.stringify(course, null, 1) + '\n')
  console.log(`built ${spec.id}`)
}
