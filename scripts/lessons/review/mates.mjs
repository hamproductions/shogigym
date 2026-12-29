import { apply, faults, forcesMate, isMate, matingMoves, parse, whyIllegal } from './rules.mjs'
import { puzzles } from './collect.mjs'

const { tsume, drills } = puzzles()
const say = (kind, id, detail) => console.log(`${kind} | ${id} | ${detail}`)
const [from = 0, to = Infinity] = process.argv.slice(2).map(Number)

for (const { id, mate, sfen, pv } of tsume.slice(from, to)) {
  const start = parse(sfen)
  for (const fault of faults(start)) say('impossible position', id, fault)
  const memo = new Map()
  if (forcesMate(start, mate - 2, memo)) say('shorter mate', id, `mate in ${mate - 2}: ${matingMoves(start, mate - 2, memo).join(' ')} in ${sfen}`)
  if (pv.length !== mate) say('line length', id, `${pv.length} moves for mate in ${mate}`)
  let position = start
  for (const [ply, usi] of pv.entries()) {
    const reason = whyIllegal(position, usi)
    if (reason) {
      say('illegal move', id, `${usi}: ${reason}`)
      break
    }
    if (ply % 2 === 0) {
      const solutions = matingMoves(position, mate - ply, memo)
      if (!solutions.includes(usi)) say('answer does not mate', id, `move ${ply + 1} ${usi} in ${sfen}`)
      else if (ply === 0 && solutions.length > 1) say('several solutions', id, solutions.join(' '))
      const drill = drills.find((entry) => entry.id === `tsume-${id}-${ply}`)
      if (drill) {
        const missing = solutions.filter((other) => other !== drill.answer && !(drill.also ?? []).includes(other))
        if (!solutions.includes(drill.answer)) say('drill answer does not mate', drill.id, drill.answer)
        if (missing.length) say('drill turns down another mate', drill.id, `${missing.join(' ')} besides ${drill.answer}`)
      }
    }
    position = apply(position, usi)
  }
  if (!isMate(position)) say('line does not end in mate', id, pv.join(' '))
}
console.log(`done ${from} to ${Math.min(to, tsume.length)}`)
