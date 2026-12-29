import { apply, inCheck, isMate, matingMoves, parse, write } from './rules.mjs'
import { courses, lessons, nodes } from './collect.mjs'

export function* questions() {
  for (const course of [...lessons(), ...courses()])
    for (const { node, path } of nodes(course)) {
      const asked = (node.branches ?? []).filter((branch) => branch.ask)
      if (asked.length)
        yield {
          id: course.id,
          unit: course.unit,
          path,
          node,
          asked: asked[0],
          accepted: node.branches.filter(({ kind }) => kind !== 'deviation').map(({ usi }) => usi),
        }
    }
}

if (process.argv[1]?.endsWith('asked.mjs')) {
  const seen = { lesson: 0, course: 0 }
  for (const { id, unit, path, node, asked, accepted } of questions()) {
    seen[unit ? 'lesson' : 'course']++
    const position = parse(node.sfen)
    const after = apply(position, asked.usi)
    const where = `${id} [${path.join(' ') || 'start'}] ${asked.usi} in ${write(position)}`
    const mates = matingMoves(position, 1)
    if (mates.length && !isMate(after)) console.log(`mate in one ${mates.join(' ')} is there, but asked is ${where} | ${asked.askEn}`)
    if (!mates.length && !inCheck(position)) {
      const three = matingMoves(position, 3)
      if (three.length && !three.includes(asked.usi)) console.log(`mate in three ${three.join(' ')} is there, but asked is ${where} | ${asked.askEn}`)
    }
    if (isMate(after) && /唯一|一つだけ|ただ一/.test(asked.ask) && mates.length > 1) console.log(`several mates ${mates.join(' ')} | ${where}`)
    void accepted
  }
  console.log(seen)
}
