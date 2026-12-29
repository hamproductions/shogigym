import { readFileSync, readdirSync } from 'node:fs'

const read = (path) => JSON.parse(readFileSync(path, 'utf8'))
const list = (folder) =>
  readdirSync(folder)
    .filter((name) => name.endsWith('.json') && name !== 'index.json')
    .map((name) => `${folder}/${name}`)

export const lessons = () =>
  list('src/data/lessons').flatMap((path) => read(path).courses.map((course) => ({ ...course, unit: path.split('/').at(-1).slice(0, -5) })))
export const courses = () => list('src/data/joseki').map(read)
export const plans = () => list('src/data/plans').map(read)
export const planSources = () => list('data/plans').map(read)
export const sheets = () => list('src/data/sheets').map(read)
export const puzzles = () => ({
  drills: read('src/data/tesuji-drills.json'),
  tricks: read('src/data/tesuji-first.json'),
  quiet: read('src/data/tesuji-quiet.json'),
  take: read('src/data/tesuji-take.json'),
  first: read('src/data/tsume-first.json'),
  tsume: read('src/data/tsume.json').map((problem) => ({ ...problem, sfen: problem.sfen.trim() })),
  isItMate: read('src/data/is-it-mate.json'),
  seats: read('src/data/switch-seats.json'),
})

export function* nodes(course) {
  const walk = function* (node, path, parent, edge) {
    yield { node, path, parent, edge }
    for (const branch of node.branches ?? []) yield* walk(branch.child, [...path, branch.usi], node, branch)
  }
  yield* walk(course.root, [], null, null)
}

export function* boards(value, where) {
  if (Array.isArray(value)) for (const [i, item] of value.entries()) yield* boards(item, `${where}[${i}]`)
  else if (value && typeof value === 'object') {
    if (typeof value.sfen === 'string') yield { ...value, where }
    for (const [key, item] of Object.entries(value)) yield* boards(item, `${where}.${key}`)
  }
}
