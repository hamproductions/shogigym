import { readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'

type Text = { ja: string; en: string }
type Node = { sfen: string; branches: { usi: string; note?: string; noteEn?: string; child?: Node }[] }
type Course = { id: string; title: string; titleEn?: string; root?: Node }
type Drill = { id: string; sfen: string; answer: string; from: Text; note?: Text }

const FILE = 'src/data/tesuji-drills.json'
const OLD: Text = { ja: '定跡に出てくる形', en: 'A position from an opening' }
const keyOf = (sfen: string, usi: string) => `${sfen.split(' ').slice(0, 3).join(' ')}|${usi}`
const read = <T>(file: string) => JSON.parse(readFileSync(file, 'utf8')) as T

const places = new Map<string, { from: Text; note?: Text }>()
const add = (course: Course, node: Node) => {
  for (const { usi, note, noteEn, child } of node.branches) {
    const key = keyOf(node.sfen, usi)
    const text = note && noteEn ? { ja: note, en: noteEn } : undefined
    if (!places.has(key) || (text && !places.get(key)!.note)) places.set(key, { from: { ja: course.title, en: course.titleEn ?? course.title }, note: text })
    if (child) add(course, child)
  }
}
for (const dir of ['src/data/joseki', 'src/data/lessons'])
  for (const name of readdirSync(dir).filter((file) => file.endsWith('.json'))) {
    const file = read<Course & { courses?: Course[] }>(`${dir}/${name}`)
    for (const course of file.courses ?? [file]) if (course.root) add(course, course.root)
  }

const drills = read<Drill[]>(FILE)
let fresh = 0
let gone = 0
for (const drill of drills) {
  const tsume = /^Tsume in (\d+), no\. (.+)$/.exec(drill.from.en)
  if (tsume) drill.from.en = `Checkmate puzzle, mate in ${tsume[1]}, no. ${tsume[2]}`
  if (!drill.id.startsWith('book-')) continue
  const place = places.get(keyOf(drill.sfen, drill.answer))
  if (!place) {
    gone++
    drill.from = OLD
    continue
  }
  if (JSON.stringify([drill.from, drill.note]) !== JSON.stringify([place.from, place.note])) fresh++
  drill.from = place.from
  if (place.note) drill.note = place.note
  else delete drill.note
}
if (!process.argv.includes('--write')) console.log('dry run, add --write')
else {
  writeFileSync(`${FILE}.tmp`, JSON.stringify(drills))
  renameSync(`${FILE}.tmp`, FILE)
}
console.log(`${fresh} texts brought up to date, ${gone} positions no longer in a course`)
