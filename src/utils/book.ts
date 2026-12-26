import i18n from '@/utils/i18n'
import { bookLookup } from './kifu'
import { strategiesAt } from './catalog'
import { COURSE_SIDES, LEGACY_AI_STRATEGY } from '@/data/courseSides'
import { FAMILIES, STRATEGIES } from '@/data/strategies'
import {
  COURSES,
  SETUPS,
  courseById,
  type Course,
  type JosekiMove,
  type JosekiNode,
  courseLoaded,
  loadedBookNodes,
  loadBookFor,
  sideToMove,
  walkNodes,
} from './model'
import type { Side } from './shogi'
import { openingMoves } from './openingBook'
import { localizeSquares } from './notation'
import { positionHash } from './positionHash'
import { getCard, positionKey } from './srs'
import lessonNotesEn from '@/data/lesson-notes-en.json'
import { savedRecord } from '@/utils/saved'
import { saveText } from '@/utils/saving'

export type CourseNodes = Map<string, JosekiNode>
export type BookMove = { usi: string; note?: string; kind: string }
export type BookHit = { branch: JosekiMove; course: Course }

export const strip = (sfen: string) => sfen.split(' ').slice(0, 3).join(' ')

export const mainBranch = (node: JosekiNode | null | undefined) =>
  node?.branches.find((b) => b.kind === 'main' && b.child) ?? node?.branches.find((b) => b.kind !== 'deviation' && b.child)

export const goodBranches = (node: JosekiNode | null | undefined) => node?.branches.filter((b) => b.kind !== 'deviation' && b.child) ?? []

const recommended = (branch: Pick<JosekiMove, 'kind' | 'slip'>) => branch.kind !== 'deviation' && !branch.slip

const REPLIES_KEY = 'joseki-practice:quiz-replies:v1'
const UNSEEN_WEIGHT = 4
const FAILED_WEIGHT = 2

const replyKey = (node: JosekiNode, usi: string) => `${positionHash(node.sfen)}:${usi}`

function seenReplies(): Record<string, Record<string, number>> {
  return savedRecord(REPLIES_KEY)
}

function failedAfter(course: Course, reply: JosekiMove) {
  let failed = false
  if (reply.child)
    walkNodes(reply.child, (node) => {
      failed ||= sideToMove(node) === course.userSide && getCard(positionKey(node.sfen))?.lastCorrect === false
    })
  return failed
}

export const timesSeen = (course: Course, node: JosekiNode, usi: string) => seenReplies()[course.id]?.[replyKey(node, usi)] ?? 0

export function replyWeight(course: Course, node: JosekiNode, reply: JosekiMove) {
  const times = timesSeen(course, node, reply.usi)
  return (times ? 1 / times : UNSEEN_WEIGHT) + (failedAfter(course, reply) ? FAILED_WEIGHT : 0)
}

export function quizReply(course: Course, node: JosekiNode | undefined, random = Math.random): JosekiMove | undefined {
  const replies = goodBranches(node)
  if (!node || replies.length < 2) return mainBranch(node)
  const weights = replies.map((reply) => replyWeight(course, node, reply))
  let at = random() * weights.reduce((sum, weight) => sum + weight, 0)
  return replies.find((_, i) => (at -= weights[i]) <= 0) ?? replies[0]
}

export function rememberReply(course: Course, node: JosekiNode | undefined, usi: string) {
  if (!node || goodBranches(node).length < 2) return
  const all = seenReplies()
  const key = replyKey(node, usi)
  const seen = all[course.id] ?? {}
  saveText(REPLIES_KEY, JSON.stringify({ ...all, [course.id]: { ...seen, [key]: (seen[key] ?? 0) + 1 } }))
}

export function lineOf(course: Course, moves: readonly string[]) {
  const opening = !setupOf(course)?.path
  const steps: { node: JosekiNode; usi: string }[] = []
  let node = course.root
  let followed = true
  for (;;) {
    const at = steps.length
    const answered: JosekiMove | undefined =
      followed && (opening || sideToMove(node) !== course.userSide) ? goodBranches(node).find((branch) => branch.usi === moves[at]) : undefined
    const next: JosekiMove | undefined = answered ?? mainBranch(node)
    if (!next?.child) return { steps, end: node }
    followed &&= next.usi === moves[at]
    steps.push({ node, usi: next.usi })
    node = next.child
  }
}

const nodesCache = new Map<string, CourseNodes>()

const localizeEnglishText = (text: string | null | undefined) => (text == null ? undefined : localizeSquares(text))

export const lessonText = (text: string | null | undefined, en: string | null | undefined, lang: string, course: Pick<Course, 'baseId'>) =>
  lang === 'ja'
    ? (text ?? undefined)
    : localizeEnglishText(en ?? (text && (lessonNotesEn as Record<string, Record<string, string>>)[course.baseId]?.[text]) ?? text)

const lessonNode = (node: JosekiNode, course: Course, lang: string): JosekiNode => ({
  ...node,
  comment: lessonText(node.comment, node.commentEn, lang, course),
  branches: node.branches.map((branch) => ({
    ...branch,
    note: lessonText(branch.note, branch.noteEn, lang, course),
    aim: lessonText(branch.aim, undefined, lang, course),
    punishNote: lessonText(branch.punishNote, branch.punishNoteEn, lang, course),
  })),
})

export function courseNodeAt(course: Course, moves: readonly string[], sfen: string, lang = 'ja'): JosekiNode | undefined {
  let node: JosekiNode | null | undefined = course.root
  for (const usi of moves) node = node?.branches.find((branch) => branch.usi === usi)?.child
  return node && strip(node.sfen) === strip(sfen) ? lessonNode(node, course, lang) : courseNodes(course, lang).get(strip(sfen))
}

export function courseNodes(course: Course, lang = 'ja'): CourseNodes {
  const key = `${course.id}:${lang}:${courseLoaded(course)}`
  const cached = nodesCache.get(key)
  if (cached) return cached
  const map: CourseNodes = new Map()
  const walk = (node: JosekiNode) => {
    if (!map.has(strip(node.sfen))) map.set(strip(node.sfen), lessonNode(node, course, lang))
    node.branches.forEach((b) => b.child && walk(b.child))
  }
  walk(course.root)
  nodesCache.set(key, map)
  return map
}

export const aiStrategyId = (id: string) => LEGACY_AI_STRATEGY[id] ?? id

export const strategyCourses = (strategyId: string, side: Side) => {
  const id = aiStrategyId(strategyId)
  const seen = new Set<string>()
  return COURSES.filter((c) => strategiesAt(c.baseId, side).includes(id) && !seen.has(c.baseId) && !!seen.add(c.baseId))
}

export const hasStrategyCourses = (strategyId: string, side: Side) => {
  const id = aiStrategyId(strategyId)
  return Object.keys(COURSE_SIDES).some((baseId) => strategiesAt(baseId, side).includes(id))
}

export function resolveAiStrategy(id: string, side: Side) {
  if (id !== 'random') return aiStrategyId(id)
  const options = STRATEGIES.filter((strategy) => FAMILIES[strategy.family] && hasStrategyCourses(strategy.id, side))
  return options[Math.floor(Math.random() * options.length)]?.id ?? ''
}

function strategyNodes(strategyId: string, side: Side, sfen: string) {
  const indexed = loadedBookNodes(sfen)
  return strategyCourses(strategyId, side).flatMap((course) => {
    const node = courseLoaded(course) ? courseNodes(course).get(strip(sfen)) : indexed.find((hit) => hit.baseId === course.baseId)?.node
    return node ? [lessonNode(node, course, i18n.language)] : []
  })
}

export function strategyMove(strategyId: string, side: Side, sfen: string) {
  const options = strategyNodes(strategyId, side, sfen).flatMap((node) => {
    const pick = mainBranch({ ...node, branches: node.branches.filter(recommended) })
    return pick ? [pick] : []
  })
  return options[Math.floor(Math.random() * options.length)]
}

export async function strategyReply(strategyId: string, side: Side, sfen: string, ply: number) {
  if (!strategyId || ply >= 48) return undefined
  await loadBookFor([sfen])
  const allowed = strategyNodes(strategyId, side, sfen).flatMap((node) => goodBranches(node).filter(recommended))
  if (!allowed.length) return undefined
  let evaluated: Awaited<ReturnType<typeof openingMoves>> = []
  try {
    evaluated = await openingMoves(sfen)
  } catch (error) {
    console.warn('opening book unavailable; using engine fallback', error)
  }
  const matching = evaluated.filter((move) => allowed.some((branch) => branch.usi === move.usi))
  if (matching.length) {
    const best = Math.max(...matching.map((move) => move.score))
    const pool = matching.filter((move) => move.score === best)
    const pick = pool[Math.floor(Math.random() * pool.length)]
    return { usi: pick.usi, note: allowed.find((branch) => branch.usi === pick.usi)?.note }
  }
  return strategyMove(strategyId, side, sfen)
}

function neutralNote(note: string | undefined, course: Course) {
  if (!note) return note
  const other = course.userSide === 'sente' ? '後手' : '先手'
  const mine = course.userSide === 'sente' ? '先手' : '後手'
  return note.replace(/相手/g, other).replace(/こちら|自分/g, mine)
}

type NotedBranch = { note?: string; noteEn?: string; punishNote?: string; punishNoteEn?: string }

export function neutralBranch<T extends NotedBranch>(branch: T, course: Course): T {
  const lang = i18n.language
  return {
    ...branch,
    note: neutralNote(lessonText(branch.note, branch.noteEn, lang, course), course),
    punishNote: neutralNote(lessonText(branch.punishNote, branch.punishNoteEn, lang, course), course),
  }
}

const lessonsFirst = (sfen: string) => [...bookLookup(sfen)].sort((a, b) => Number(a.course.notesFromOpponentView) - Number(b.course.notesFromOpponentView))

function uniqueBook(sfen: string): BookMove[] {
  const seen = new Map<string, BookMove>()
  for (const hit of lessonsFirst(sfen))
    for (const b of hit.node.branches) {
      if (!recommended(b) || !b.child) continue
      const existing = seen.get(b.usi)
      const note = neutralNote(lessonText(b.note, b.noteEn, i18n.language, hit.course), hit.course)
      if (!existing) seen.set(b.usi, { usi: b.usi, note, kind: b.kind })
      else if (!existing.note && note) existing.note = note
    }
  return [...seen.values()]
}

export function bookMovesAt(sfen: string, nodes: CourseNodes | null): BookMove[] {
  if (!nodes) return uniqueBook(sfen)
  const node = nodes.get(strip(sfen))
  return node ? goodBranches(node).map((b) => ({ usi: b.usi, note: b.note, kind: b.kind })) : []
}

export function bookForMove(prevSfen: string | null, usi: string | undefined, nodes: CourseNodes | null, course: Course | null): BookHit | null {
  if (!usi || !prevSfen) return null
  const own = nodes?.get(strip(prevSfen))?.branches.find((b) => b.usi === usi)
  if (own && course) return { branch: own, course }
  for (const hit of lessonsFirst(prevSfen)) {
    const branch = hit.node.branches.find((b) => b.usi === usi)
    if (branch) return { branch: neutralBranch(branch, hit.course), course: hit.course }
  }
  return null
}

export function bookAtPly(sfens: string[], moves: string[], ply: number): BookHit | null {
  if (ply < 1) return null
  for (const hit of lessonsFirst(sfens[ply - 1])) {
    const branch = hit.node.branches.find((b) => b.usi === moves[ply - 1])
    if (branch) return { branch: neutralBranch(branch, hit.course), course: hit.course }
  }
  return null
}

export const inBook = (sfen: string, usi: string) => bookLookup(sfen).some((h) => h.node.branches.some((b) => b.usi === usi && recommended(b)))

export const isBookMove = (sfen: string, usi: string) =>
  loadBookFor([sfen]).then(
    () => inBook(sfen, usi),
    (error) => {
      console.warn('opening book not loaded', error)
      return inBook(sfen, usi)
    },
  )

export const setupOf = (course: Course, main?: string) =>
  SETUPS.find((s) => s.id === course.setupId && (!main || s.technique || s.main === main)) ??
  SETUPS.find((s) => s.courseIds.includes(course.id) && (!main || s.technique || s.main === main)) ??
  SETUPS.find((s) => s.courseIds.includes(course.id))

export const coursesOf = (courseIds: string[]) => courseIds.flatMap((id) => courseById(id) ?? [])
