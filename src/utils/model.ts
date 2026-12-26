import { useEffect, useSyncExternalStore } from 'react'
import { buildCatalog, mirroredRoot, type LessonEntry, type Setup } from './catalog'
import type { Side } from './shogi'
import type { Text } from '@/data/strategies'
import type { LessonFigure } from './curriculum'
import { localizeEnglish } from './notation'
import { bookSlot, holdsMark } from './bookShards'
import { DERIVED, derive } from './derivedCourses'

export type { Setup } from './catalog'

export type MoveKind = 'main' | 'alt' | 'deviation'

export type MoveDemo = { title: string; usi: string[]; text: string }

export type JosekiMove = {
  usi: string
  kind: MoveKind
  slip?: boolean
  note?: string
  noteEn?: string
  ask?: string
  askEn?: string
  aim?: string
  openEnded?: boolean
  demos?: MoveDemo[]
  punishNote?: string
  punishNoteEn?: string
  child: JosekiNode | null
}

export type JosekiNode = {
  id: string
  sfen: string
  comment?: string
  commentEn?: string
  figures?: LessonFigure[]
  branches: JosekiMove[]
}

export type BookLine = { branches: { usi: string; child: BookLine | null }[] }

export type BookNode = Pick<JosekiNode, 'sfen'> & { branches: (Omit<JosekiMove, 'child'> & { child: BookLine | null })[] }

export type RawCourse = {
  id: string
  title: string
  titleEn?: string
  myStrategy: string
  opponentStrategy: string
  mySide: Side
  userSide?: Side
  source?: string
  goalFormation?: string
  goalLabel?: string
  goalSfen?: string
  ideas?: Text[]
  root: JosekiNode
  mainLine?: string[]
  file?: string
  derivedFrom?: string
}

export type Course = RawCourse & {
  userSide: Side
  notesFromOpponentView: boolean
  noEngine?: boolean
  quizTargets?: boolean
  quizPrompt?: Text
  series?: { topicId: string; ids: string[]; random?: boolean }
  setupId: string
  baseId: string
  main: string | null
  vs: string | null
  mirrored: boolean
}

const files = {
  ...import.meta.glob<string>('../data/joseki/*.json', { query: '?raw', import: 'default' }),
  ...import.meta.glob<string>('../data/lessons/*.json', { query: '?raw', import: 'default' }),
}

let JOSEKI: RawCourse[] = []

export const COURSES: Course[] = []

export const SETUPS: Setup[] = []

const placeOf = new Map<string, number>()

export const courseById = (id: string): Course | undefined => COURSES[placeOf.get(id) ?? -1]

const fileOfBase = new Map<string, string>()
const pendingFiles = new Set<string>()
const fileLoads = new Map<string, Promise<void>>()
const courseListeners = new Set<() => void>()
let courseVersion = 0

export const loadedCourses = () => courseVersion

const indexFetch = typeof window === 'undefined' ? null : import('virtual:course-index')
indexFetch?.catch(() => undefined)
let catalogLoad: Promise<void> | null = null

const lessonSetup = (id: string) => SETUPS.find((setup) => setup.id === `lesson-${id}`)

export function loadCatalog() {
  if (!catalogLoad) {
    catalogLoad = (indexFetch ?? import('virtual:course-index')).then(({ default: index }) => {
      JOSEKI = index.joseki.map((raw) => localizeEnglish(raw))
      const lessons = index.lessons
        .map((lesson) => ({ ...localizeEnglish(lesson), intro: { ja: '', en: '' }, references: [] }))
        .sort((a, b) => a.order - b.order)
      const catalog = buildCatalog(JOSEKI, lessons)
      COURSES.push(...catalog.courses)
      COURSES.forEach((course, place) => placeOf.set(course.id, place))
      SETUPS.push(...catalog.setups.map((setup) => (setup.path ? setup : localizeEnglish(setup))))
      for (const raw of JOSEKI) fileOfBase.set(raw.id, raw.file!)
      for (const lesson of lessons) for (const course of lesson.courses) fileOfBase.set(course.id, course.file!)
      fileOfBase.forEach((file) => pendingFiles.add(file))
      changed()
    })
    catalogLoad.catch(() => (catalogLoad = null))
  }
  return catalogLoad
}

export const catalogLoaded = () => SETUPS.length > 0

let introsLoad: Promise<void> | null = null

function loadIntros() {
  introsLoad ??= Promise.all([import('virtual:lesson-intros'), loadCatalog()]).then(
    ([{ default: intros }]) => {
      for (const [id, texts] of Object.entries(localizeEnglish(intros))) Object.assign(lessonSetup(id) ?? {}, texts)
      changed()
    },
    (error) => {
      introsLoad = null
      console.warn('lesson introductions not loaded', error)
    },
  )
  return introsLoad
}

const changed = () => {
  courseVersion++
  courseListeners.forEach((listener) => listener())
}

let trainable: Record<string, Record<Side, string[]>> | null = null
let trainableLoad: Promise<void> | null = null

export function loadTrainable() {
  trainableLoad ??= import('virtual:course-trainable').then(
    (module) => {
      trainable = module.default
      changed()
    },
    (error) => {
      trainableLoad = null
      console.warn('progress index not loaded', error)
    },
  )
  return trainableLoad
}

export function trainableHashes(course: Course) {
  if (!trainable) void loadTrainable()
  return trainable?.[course.baseId]?.[course.userSide]
}

const fileOf = (course: Pick<Course, 'id'> & Partial<Pick<Course, 'baseId'>>) => fileOfBase.get(course.baseId ?? course.id) ?? fileOfBase.get(course.id)

export const courseLoaded = (course: Pick<Course, 'id'> & Partial<Pick<Course, 'baseId'>>) => !pendingFiles.has(fileOf(course) ?? '')

function fill(raw: RawCourse, lesson = false) {
  COURSES.forEach((course, at) => {
    if (course.baseId !== raw.id) return
    COURSES[at] = lesson
      ? { ...course, ...raw, mainLine: course.mainLine, file: course.file }
      : {
          ...course,
          root: course.mirrored ? mirroredRoot(raw.root, course.userSide) : raw.root,
          source: raw.source,
          goalFormation: raw.goalFormation,
          goalLabel: raw.goalLabel,
          goalSfen: raw.goalSfen,
          ideas: raw.ideas,
        }
  })
}

function loadFile(file: string): Promise<void> {
  if (!pendingFiles.has(file)) return Promise.resolve()
  let loading = fileLoads.get(file)
  if (!loading) {
    loading = files[file]().then((text) => {
      if (file.startsWith('../data/lessons/')) {
        const lesson = localizeEnglish(JSON.parse(text) as LessonEntry)
        lesson.courses.forEach((raw) => fill(raw, true))
        const { check, intro, references = [] } = lesson
        Object.assign(lessonSetup(lesson.id) ?? {}, { check, intro, references })
      } else {
        const raw = localizeEnglish(JSON.parse(text) as RawCourse)
        fill(raw)
        for (const spec of DERIVED) if (spec.from === raw.id) fill(derive(raw, spec))
      }
      pendingFiles.delete(file)
    })
    loading.catch(() => fileLoads.delete(file))
    fileLoads.set(file, loading)
  }
  return loading
}

const filesToLoad = (courses: Course[]) => [...new Set(courses.flatMap((course) => fileOf(course) ?? []))].filter((file) => pendingFiles.has(file))

const loadFiles = (wanted: string[]) => Promise.all(wanted.map(loadFile)).finally(changed)

export async function loadCourses(courses: Course[]) {
  const wanted = filesToLoad(courses)
  if (wanted.length) await loadFiles(wanted)
}

export async function loadCourse(course: Course): Promise<Course> {
  const wanted = filesToLoad([course])
  if (wanted.length) await loadFiles(wanted)
  return courseById(course.id) ?? course
}

const bookNodes = new Map<string, { baseId: string; node: JosekiNode; book: boolean }[]>()
let bookLoad: Promise<typeof import('virtual:opening-book')> | null = null
const shardLoads = new Map<number, Promise<void>>()

const boardOf = (sfen: string) => sfen.split(' ').slice(0, 3).join(' ')

export const loadedBookNodes = (sfen: string) => bookNodes.get(boardOf(sfen)) ?? []

export async function loadBookFor(sfens: readonly string[]) {
  if (!bookLoad) {
    bookLoad = import('virtual:opening-book')
    bookLoad.catch(() => (bookLoad = null))
  }
  const [{ marks, shards }] = await Promise.all([bookLoad, loadCatalog()])
  const held = sfens.map(bookSlot).filter(({ shard, mark }) => holdsMark(marks[shard], mark))
  await Promise.all(
    [...new Set(held.map(({ shard }) => shard))].map((shard) => {
      let loading = shardLoads.get(shard)
      if (!loading) {
        loading = shards[shard]().then((entries) => {
          for (const [baseId, node, book] of localizeEnglish(entries)) {
            const key = boardOf(node.sfen)
            const hit = { baseId, node: node as JosekiNode, book }
            const hits = bookNodes.get(key)
            if (hits) hits.push(hit)
            else bookNodes.set(key, [hit])
          }
          changed()
        })
        loading.catch(() => shardLoads.delete(shard))
        shardLoads.set(shard, loading)
      }
      return loading
    }),
  )
}

export const prefetchCourses = (courses: Course[]) => void loadCourses(courses).catch((error) => console.warn('course not loaded', error))

const subscribeCourses = (listener: () => void) => {
  courseListeners.add(listener)
  return () => {
    courseListeners.delete(listener)
  }
}

export const useCourseVersion = () =>
  useSyncExternalStore(
    subscribeCourses,
    () => courseVersion,
    () => 0,
  )

export function useLoadedCourses(courses: Course[]): Course[] | null {
  useCourseVersion()
  useEffect(() => void loadIntros(), [])
  const pending = filesToLoad(courses)
  useEffect(() => {
    if (pending.length) void loadFiles(pending).catch((error) => console.warn('course not loaded', error))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending.join(' ')])
  return pending.length ? null : courses.map((course) => courseById(course.id) ?? course)
}

export const sideToMove = (node: JosekiNode): Side => (node.sfen.split(' ')[1] === 'w' ? 'gote' : 'sente')

export function findPath(root: JosekiNode, targetId: string): JosekiMove[] | null {
  for (const branch of root.branches) {
    if (!branch.child) continue
    if (branch.child.id === targetId) return [branch]
    const rest = findPath(branch.child, targetId)
    if (rest) return [branch, ...rest]
  }
  return null
}

export function walkNodes(root: JosekiNode, visit: (node: JosekiNode, path: JosekiMove[]) => void, path: JosekiMove[] = []) {
  visit(root, path)
  for (const branch of root.branches) if (branch.child) walkNodes(branch.child, visit, [...path, branch])
}

export type Verdict = 'good' | 'mistake' | 'opponent-mistake' | 'book'

export function verdictFor(course: Course, mover: Side, kind: MoveKind): Verdict {
  if (kind !== 'deviation') return mover === course.userSide ? 'good' : 'book'
  return mover === course.userSide ? 'mistake' : 'opponent-mistake'
}

export const courseTitle = (course: Pick<Course, 'title' | 'titleEn'>, lang: string) => (lang === 'ja' ? course.title : (course.titleEn ?? course.title))
