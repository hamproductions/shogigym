import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'
import { BOOK_SHARDS, bookSlot } from '../src/utils/bookShards.ts'
import { DERIVED, derive } from '../src/utils/derivedCourses.ts'
import { lessonLeadIn } from '../src/utils/lessonLeadIn.ts'
import { isLessonAnswer } from '../src/utils/lessonMoves.ts'
import { positionHash } from '../src/utils/positionHash.ts'

type IndexBranch = {
  usi: string
  kind: string
  slip?: boolean
  note?: string
  noteEn?: string
  punishNote?: string
  punishNoteEn?: string
  child?: IndexNode | null
}
type IndexNode = { sfen: string; figures?: unknown[]; branches: IndexBranch[] }

type IndexCourse = {
  id: string
  root: IndexNode & { id: string }
  source?: string
  goalFormation?: string
  ideas?: unknown
  mySide: string
  userSide?: string
  opponentStrategy: string
}

type IndexLesson = { id: string; intro: unknown; references?: unknown; check?: unknown; source?: string; courses: IndexCourse[] }
type BookLine = { branches: { usi: string; child?: BookLine | null }[] }
type BookEntry = [string, { sfen: string; branches: (Omit<IndexBranch, 'child'> & { child?: BookLine | null })[] }, boolean]

const FOLLOWED_PLIES = 5
const SHARD = 'virtual:book-shard-'
const root = fileURLToPath(new URL('..', import.meta.url))
const lessonDir = `${root}src/data/lessons`
const josekiDirs = [
  { dir: `${root}vendor/shiryu-joseki/src/data/joseki`, key: '../../vendor/shiryu-joseki/src/data/joseki/' },
  { dir: `${root}src/data/joseki`, key: '../data/joseki/' },
]

const jsonFiles = (dir: string) => readdirSync(dir).filter((file) => file.endsWith('.json'))
const parsed = (value: unknown) => `JSON.parse(${JSON.stringify(JSON.stringify(value))})`

export const compactJoseki = (): Plugin => ({
  name: 'compact-joseki',
  enforce: 'pre',
  load(id) {
    if (!/joseki[\\/][^?]+\.json\?raw$/.test(id)) return
    return `export default ${JSON.stringify(JSON.stringify(JSON.parse(readFileSync(id.slice(0, -4), 'utf8'))))}`
  },
})

function trainableOf(root: IndexNode, leadIn = 0) {
  const trainable: Record<'sente' | 'gote', string[]> = { sente: [], gote: [] }
  const walk = (node: IndexNode, depth = 0) => {
    if (depth >= leadIn && node.branches.some(isLessonAnswer))
      trainable[node.sfen.split(' ')[1] === 'b' ? 'sente' : 'gote'].push(positionHash(node.sfen))
    for (const branch of node.branches) if (branch.child) walk(branch.child, depth + 1)
  }
  walk(root)
  return trainable
}

function indexCourse({ root, source: _source, goalFormation: _goal, ideas: _ideas, ...course }: IndexCourse, file: string, withLine = true) {
  const mainLine: string[] = []
  for (let node: IndexNode | null | undefined = withLine ? root : null; node;) {
    const next: IndexBranch | undefined = node.branches.find((b) => b.kind === 'main') ?? node.branches.find((b) => b.kind !== 'deviation')
    if (!next) break
    mainLine.push(next.usi)
    node = next.child
  }
  return {
    ...course,
    userSide: course.userSide ?? undefined,
    root: { id: root.id, sfen: root.sfen, branches: [] },
    mainLine: withLine ? mainLine : undefined,
    file,
  }
}

const bookLine = (node: IndexNode, plies: number): BookLine => ({
  branches: node.branches.map(({ usi, child }) => ({
    usi,
    child: child && (plies > 0 && node.branches.length === 1 ? bookLine(child, plies - 1) : { branches: [] }),
  })),
})

const bookNode = ({ sfen, branches }: IndexNode): BookEntry[1] => ({
  sfen,
  branches: branches.map(({ usi, kind, slip, note, noteEn, punishNote, punishNoteEn, child }) => ({
    usi,
    kind,
    slip,
    note,
    noteEn,
    punishNote,
    punishNoteEn,
    child: child && bookLine(child, FOLLOWED_PLIES),
  })),
})

function buildBook(courses: IndexCourse[]) {
  const shards = Array.from({ length: BOOK_SHARDS }, (): BookEntry[] => [])
  const marks = shards.map(() => new Set<string>())
  for (const course of courses) {
    const walk = (node: IndexNode, book = true) => {
      const { shard, mark } = bookSlot(node.sfen)
      shards[shard].push([course.id, bookNode(node), book])
      marks[shard].add(mark)
      for (const branch of node.branches) if (branch.child) walk(branch.child, book && branch.kind !== 'deviation')
    }
    walk(course.root)
  }
  return { shards, marks: marks.map((held) => [...held].sort().join('')) }
}

export function courseIndex(): Plugin {
  let book: ReturnType<typeof buildBook> | null = null
  const joseki = (watch: (file: string) => void) => {
    const entries = josekiDirs.flatMap(({ dir, key }) =>
      jsonFiles(dir).map((file) => {
        watch(`${dir}/${file}`)
        return { raw: JSON.parse(readFileSync(`${dir}/${file}`, 'utf8')) as IndexCourse, file: key + file }
      }),
    )
    const raws = [...new Map(entries.map((entry) => [entry.raw.id, entry])).values()]
    return [
      ...raws,
      ...DERIVED.map((spec) => {
        const base = raws.find(({ raw }) => raw.id === spec.from)!
        return { raw: derive(base.raw as never, spec) as never as IndexCourse, file: base.file, derivedFrom: spec.from }
      }),
    ]
  }
  const lessons = (watch: (file: string) => void) =>
    jsonFiles(lessonDir).map((file) => {
      watch(`${lessonDir}/${file}`)
      return { file, lesson: JSON.parse(readFileSync(`${lessonDir}/${file}`, 'utf8')) as IndexLesson }
    })
  const bookOf = (watch: (file: string) => void) => (book ??= buildBook(joseki(watch).map(({ raw }) => raw)))
  const modules: Record<string, (watch: (file: string) => void) => string> = {
    'virtual:course-index': (watch) => {
      const index = {
        joseki: joseki(watch).map(({ raw, file, ...rest }) => ({ ...indexCourse(raw, file), ...rest })),
        lessons: lessons(watch).map(({ file, lesson: { check: _check, source: _source, intro: _intro, references: _references, courses, ...lesson } }) => ({
          ...lesson,
          courses: courses.map((course) => indexCourse(course, `../data/lessons/${file}`, false)),
        })),
      }
      return `export default ${parsed(index)}`
    },
    'virtual:lesson-intros': (watch) =>
      `export default ${parsed(Object.fromEntries(lessons(watch).map(({ lesson: { id, intro, references } }) => [id, { intro, references }])))}`,
    'virtual:course-trainable': (watch) => {
      const courses = [...joseki(watch).map(({ raw }) => raw), ...lessons(watch).flatMap(({ lesson }) => lesson.courses)]
      const entries = courses.map(({ id, root }) => [id, trainableOf(root, id.startsWith('lesson-') ? lessonLeadIn(root).length : 0)])
      return `export default ${parsed(Object.fromEntries(entries))}`
    },
    'virtual:opening-book': (watch) => {
      const { marks } = bookOf(watch)
      const shards = marks.map((_, index) => `() => import(${JSON.stringify(SHARD + index)}).then((module) => module.default)`)
      return `export const marks = ${JSON.stringify(marks)}\nexport const shards = [${shards.join(',')}]`
    },
  }
  return {
    name: 'course-index',
    watchChange() {
      book = null
    },
    resolveId: (source) => (Object.hasOwn(modules, source) || source.startsWith(SHARD) ? `\0${source}` : undefined),
    load(id) {
      const source = id.startsWith('\0') ? id.slice(1) : ''
      const watch = (file: string) => this.addWatchFile(file)
      if (source.startsWith(SHARD)) return `export default ${parsed(bookOf(watch).shards[Number(source.slice(SHARD.length))])}`
      return modules[source]?.(watch)
    },
  }
}
