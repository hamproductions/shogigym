import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
const args = process.argv.slice(2)
const since = args.includes('--since') ? args.splice(args.indexOf('--since'), 2)[1] : null
const root = fileURLToPath(new URL('../..', import.meta.url))
process.chdir(root)
let failed = 0
const main = (n) => n.branches.find((b) => b.kind === 'main') ?? n.branches.find((b) => b.kind !== 'deviation')
const line = (c) => {
  const out = []
  let n = c.root
  while (n) {
    const b = main(n)
    if (!b) break
    out.push(b.usi)
    n = b.child
  }
  return out
}
const depth = (n) => (n?.branches.length ? 1 + Math.max(...n.branches.map((b) => depth(b.child))) : 0)
for (const stem of args) {
  const { default: spec } = await import(pathToFileURL(`${root}/scripts/courses/${stem}.mjs`).href)
  const file = `src/data/joseki/${spec.id}.json`
  const now = JSON.parse(readFileSync(file, 'utf8'))
  let before = null
  try {
    if (since) before = JSON.parse(execFileSync('git', ['show', `${since}:${file}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1e8 }))
  } catch {
    before = null
  }
  const bad = [],
    warn = []
  const old = before ? line(before) : [],
    cur = line(now)
  if (before && !old.every((usi, i) => cur[i] === usi)) bad.push(`main line changed: was ${old.join(' ')}`)
  const me = (spec.userSide ?? spec.mySide) === 'gote' ? 'w' : 'b'
  let replies = 0,
    mistakes = 0,
    asks = 0,
    notes = 0,
    mine = 0
  const walk = (n, path, inError) => {
    const mover = n.sfen.split(' ')[1]
    for (const b of n.branches) {
      const at = [...path, b.usi].join(' ')
      const error = inError || b.kind === 'deviation'
      if (mover === me) {
        mine++
        if (b.kind === 'deviation') {
          if (b.punishNote && b.punishNoteEn && depth(b.child) >= 1) mistakes++
          else warn.push(`mistake without a shown punishment: ${at}`)
        } else if (!b.note || !b.noteEn) bad.push(`your move has no ja+en note: ${at}`)
        else notes++
      } else if (b.kind !== 'main' && n.branches.length > 1 && !inError) {
        if (depth(b.child) >= 3) replies++
        else warn.push(`other reply shows fewer than 3 further moves: ${at}`)
      }
      if (b.ask) asks++
      for (const [k, max] of [
        ['note', 120],
        ['noteEn', 260],
        ['ask', 90],
        ['askEn', 200],
        ['punishNote', 140],
        ['punishNoteEn', 300],
      ])
        if (b[k]?.length > max) warn.push(`${k} is ${b[k].length} characters (max ${max}): ${at}`)
      walk(b.child, [...path, b.usi], error)
    }
  }
  walk(now.root, [], false)
  const small = spec.id.startsWith('kuzushi')
  if (replies < (small ? 0 : 2)) bad.push(`only ${replies} other opponent replies with 3+ further moves (need 2)`)
  if (mistakes < 1) bad.push('no learner mistake with punishNote, punishNoteEn and the punishing move')
  if (asks < (small ? 2 : 6)) bad.push(`only ${asks} questions`)
  if (!(now.ideas?.length >= 2)) bad.push('needs 2 to 4 ideas')
  console.log(
    `${bad.length ? 'FAIL' : 'ok  '} ${stem}: main ${cur.length} moves, other replies ${replies}, shown mistakes ${mistakes}, questions ${asks}, your moves noted ${notes}/${mine}`,
  )
  for (const b of bad) console.log(`   MUST  ${b}`)
  for (const w of warn.slice(0, 12)) console.log(`   check ${w}`)
  if (bad.length) failed++
}
process.exit(failed ? 1 : 0)
