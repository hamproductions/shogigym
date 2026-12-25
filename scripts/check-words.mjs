import { readFileSync, readdirSync } from 'node:fs'

const LIST = 'docs/words.md'
const UNITS = 'data/lessons/units'
const PLACES = [
  UNITS,
  'data/plans',
  'data/sheets',
  'data/tesuji-first',
  'scripts/courses',
  'src/locales',
  'src/locales/parts',
  'src/data/strategies.ts',
  'src/data/matchups.ts',
  'src/data/tutorials.ts',
  'src/data/curriculum.ts',
  'src/data/opponents.ts',
  'src/data/formation-names-en.json',
  'src/data/tesuji-drills.json',
  'src/utils/derivedCourses.ts',
  'src/app',
  'src/features',
]
const JAPANESE = /[ぁ-んァ-ヶ一-龠]/
const LITERAL = /\n|(['"`])((?:\\.|(?!\1)[^\\\n])*)\1(\s*:)?/g
const NOT_SHOWN = /(?:source|goalFormation|goalLabel|url|"title"|"id"|"tesuji"|"name"):\s*$/
const ID = /^([a-z0-9]+([-_./:][a-z0-9]+)*|[a-z]+(\.[A-Za-z0-9]+)+)$/
const PIECE_FACES = ['src/app/pieces.tsx', 'src/app/modes/lesson/figureMarks.ts', 'src/features/taikyoku/catalog.json']
const LETS_DO = /(?:(?<!覚え)よ|(?<!覚えてお)[おこごそぞとどのぼもろ])う(?=[。？！])/

const cellsOf = (row) =>
  row
    .slice(1, -1)
    .split('|')
    .map((cell) => cell.trim())

const rows = readFileSync(LIST, 'utf8')
  .split('\n')
  .filter((row) => row.startsWith('|') && !/^\| *(-|Japanese|Write)/.test(row))
  .map(cellsOf)

const words = rows.filter((row) => row.length === 5).map(([ja, reading, en, plain, not]) => ({ ja, reading, en, plain, not }))

const banned = [...words, ...rows.filter((row) => row.length === 2).map(([say, not]) => ({ ja: say, en: say, not }))].flatMap(({ ja, en, not }) =>
  not
    .split(/, */)
    .filter(Boolean)
    .map((form) => {
      const japanese = JAPANESE.test(form)
      const start = form.replace(/^[a-z]/, (letter) => `[${letter}${letter.toUpperCase()}]`)
      return { say: japanese ? ja : en, form: new RegExp(japanese ? form : `(?<![A-Za-z])${start}(?![a-z])`, 'g') }
    }),
)

function textsOf(source) {
  const texts = []
  let line = 1
  for (const { 0: literal, 2: text, 3: key, index } of source.matchAll(LITERAL)) {
    if (literal === '\n') line++
    else if (text && !key && !ID.test(text) && !NOT_SHOWN.test(source.slice(Math.max(0, index - 40), index))) texts.push({ line, text })
  }
  return texts
}

const filesIn = (place) =>
  /\.\w+$/.test(place)
    ? [place]
    : readdirSync(place, { recursive: /^src\/(app|features)$/.test(place) })
        .filter((name) => /\.(json|mjs|tsx?)$/.test(name))
        .map((name) => `${place}/${name}`)

const files = PLACES.flatMap(filesIn).filter((file) => !PIECE_FACES.includes(file))
const found = words.flatMap(({ ja, reading, en, plain }) => {
  if (!reading || !en || !plain) return [`${LIST}  ${ja}: a cell is empty`]
  return plain.split(' ').length > 12 ? [`${LIST}  ${ja}: more than 12 words`] : []
})

for (const file of files)
  for (const { line, text } of textsOf(readFileSync(file, 'utf8')))
    for (const { form, say } of banned)
      for (const { 0: hit, index } of text.matchAll(form))
        found.push(`${file}:${line}  "${hit}", say "${say}": ${text.slice(Math.max(0, index - 30), index + hit.length + 30)}`)

for (const file of filesIn(UNITS))
  JSON.parse(readFileSync(file, 'utf8')).chapters.forEach((chapter, i) => {
    const text = JSON.stringify(chapter)
    const at = text.search(LETS_DO)
    if (at >= 0 && text.includes('てください'))
      found.push(`${file} chapter ${i + 1}  asks with 〜よう and 〜てください: ${text.slice(Math.max(0, at - 20), at + 3)}`)
  })

if (process.argv.includes('--readings')) {
  const lessons = filesIn(UNITS)
    .map((file) => readFileSync(file, 'utf8'))
    .join('\n')
  const silent = words.filter(({ ja, reading }) => ja !== reading && /[一-龠]/.test(ja) && lessons.includes(ja) && !lessons.includes(`${ja}（${reading}`))
  console.log(`No reading in any lesson: ${silent.map(({ ja }) => ja).join(' ') || 'none'}`)
}

for (const line of found) console.log(line)
console.log(found.length ? `${found.length} to look at` : `ok: ${words.length} words, ${files.length} files`)
process.exit(found.length ? 1 : 0)
