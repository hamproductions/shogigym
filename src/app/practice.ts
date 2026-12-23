import i18n from '@/utils/i18n'
import { setupOf } from '@/utils/book'
import { lessonLeadIn } from '@/utils/lessonLeadIn'
import { analyze, engineSupported } from '@/utils/engine'
import {
  COURSES,
  SETUPS,
  courseLoaded,
  loadCatalog,
  loadCourse,
  loadTrainable,
  loadedCourses,
  trainableHashes,
  findPath,
  sideToMove,
  walkNodes,
  type Course,
  type JosekiNode,
} from '@/utils/model'
import { REVIEW_LIMIT } from '@/app/daily'
import { positionHash } from '@/utils/positionHash'
import { getSettings } from '@/appearance/settings'
import { cardKey, cardStore, getCard, isDifficult, isDue, isLearned, positionKey, record } from '@/utils/srs'
import { loadMistakes, type Mistake } from '@/utils/mistakes'
import { alsoMates, applyUsi, colorSide, hasLegalMove, positionOf, type Side } from '@/utils/shogi'
import { loadSheetReview, sheetReviews, type SheetReviewItem } from '@/features/sheets/recallReview'

export type Problem = { id: string; mate: number; sfen: string; pv: string[] }

const mateInOne = (base: Problem[]): Problem[] =>
  base
    .filter((p) => p.mate === 3 && p.pv.length >= 3)
    .flatMap((p) => {
      const after = applyUsi(applyUsi(p.sfen, p.pv[0]) ?? '', p.pv[1])
      return after ? [{ id: `${p.id}-m1`, mate: 1, sfen: after, pv: [p.pv[2]] }] : []
    })

let problems: Problem[] = []
let problemsLoad: Promise<Problem[]> | null = null

export function loadProblems() {
  if (!problemsLoad) {
    problemsLoad = import('@/data/tsume.json').then((module) => {
      const base = module.default as Problem[]
      problems = [...mateInOne(base), ...base]
      return problems
    })
    problemsLoad.catch(() => (problemsLoad = null))
  }
  return problemsLoad
}

export const problemById = (id: string) => problems.find((p) => p.id === id)

const STATS_KEY = 'joseki-practice:tsume:v1'
export type TsumeStats = { solved: string[]; failed: string[] }

export function loadTsumeStats(): TsumeStats {
  try {
    return { solved: [], failed: [], ...JSON.parse(localStorage.getItem(STATS_KEY) ?? '{}') }
  } catch {
    return { solved: [], failed: [] }
  }
}

export function markTsume(id: string, key: 'solved' | 'failed') {
  const stats = loadTsumeStats()
  const next = { ...stats, [key]: [...new Set([...stats[key], id])] }
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(next))
  } catch (error) {
    console.warn('tsume stats not persisted', error)
  }
  return next
}

const HISTORY_KEY = 'joseki-practice:tsume-history:v1'
const HISTORY_LIMIT = 500
export const TSUME_SESSION_START = Date.now()

export type TsumeResult = 'solved' | 'failed' | 'shown'
export type TsumeAttempt = { id: string; mate: number; result: TsumeResult; ms: number; at: number }

export function loadTsumeHistory(): TsumeAttempt[] {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]')
  } catch {
    return []
  }
}

export function recordTsumeAttempt(attempt: TsumeAttempt) {
  const next = [attempt, ...loadTsumeHistory()].slice(0, HISTORY_LIMIT)
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next))
  } catch (error) {
    console.warn('tsume history not persisted', error)
  }
  return next
}

const tsumeKey = (id: string) => cardKey('tsume', id)

export function scheduleTsume(id: string, solved: boolean) {
  if (!solved || getCard(tsumeKey(id))) record(tsumeKey(id), solved)
}

export async function pickProblem(length: number | 'all', exclude?: string, withEasier = false): Promise<Problem> {
  const stats = loadTsumeStats()
  const others = (await loadProblems()).filter((p) => p.id !== exclude)
  const pool = others.filter((p) => length === 'all' || p.mate === length)
  const again = (withEasier ? others.filter((p) => length === 'all' || p.mate <= length) : pool).find((p) => isDue(tsumeKey(p.id)))
  if (again) return again
  const solved = new Set(stats.solved)
  const unsolved = pool.filter((p) => !solved.has(p.id) && !getCard(tsumeKey(p.id)))
  const from = unsolved.length ? unsolved : pool
  return from[Math.floor(Math.random() * from.length)]
}

export const attackerOf = (problem: Problem): Side => colorSide(positionOf(problem.sfen).color)

export type TsumeVerdict = { kind: 'continue'; offBook: boolean } | { kind: 'solved' } | { kind: 'wrong'; reason: string; refute: boolean; reply?: string }

async function escapeOf(sfen: string) {
  if (!engineSupported()) return undefined
  const result = await analyze(`position sfen ${sfen}`, { multipv: 1, movetime: 400 })
  return result.bestmove && !['resign', 'win'].includes(result.bestmove) ? result.bestmove : undefined
}

export async function judgeTsumeMove(problem: Problem, line: string[], sfen: string, usi: string, onBook: boolean): Promise<TsumeVerdict> {
  const next = applyUsi(sfen, usi)
  if (!next) return { kind: 'wrong', reason: i18n.t('tsume.reasonIllegal'), refute: false }
  const after = positionOf(next)
  if (!after.checked) return { kind: 'wrong', reason: i18n.t('tsume.reasonNoCheck'), refute: false, reply: await escapeOf(next) }
  if (!hasLegalMove(after)) return { kind: 'solved' }
  if (onBook && usi === problem.pv[line.length]) return { kind: 'continue', offBook: false }
  if (!engineSupported()) return { kind: 'wrong', reason: i18n.t('tsume.reasonOffLine'), refute: false }
  const movesLeft = Math.ceil((problem.mate - line.length) / 2)
  const result = await analyze(`position sfen ${next}`, { multipv: 1, movetime: 800 })
  const score = result.candidates[0]?.score
  const plies = score && 'mate' in score && score.mate < 0 ? -score.mate : null
  if (plies !== null && Math.ceil(plies / 2) <= movesLeft - 1) return { kind: 'continue', offBook: true }
  const reply = result.bestmove && !['resign', 'win'].includes(result.bestmove) ? result.bestmove : undefined
  return {
    kind: 'wrong',
    reason: movesLeft - 1 > 0 ? i18n.t('tsume.reasonHolds', { count: movesLeft - 1 }) : i18n.t('tsume.reasonHoldsNow'),
    refute: true,
    reply,
  }
}

export async function defenderMove(problem: Problem, line: string[], sfen: string, onBook: boolean): Promise<string | null> {
  if (onBook && problem.pv[line.length]) return problem.pv[line.length]
  if (!engineSupported()) return null
  const result = await analyze(`position sfen ${sfen}`, { multipv: 1, movetime: 600, purpose: 'playing' })
  return result.bestmove && !['resign', 'win'].includes(result.bestmove) ? result.bestmove : null
}

export const mistakeKey = (id: string) => `mistake#${id}`

export type ReviewItem =
  | { kind: 'position'; key: string; course: Course; node: JosekiNode; moves: string[]; accept: string[] }
  | { kind: 'mistake'; key: string; mistake: Mistake }
  | SheetReviewItem

export type ReviewQueue = 'today' | 'due' | 'new' | 'difficult' | 'mistakes'

type Spot = { key: string; course: Course; node: JosekiNode; depth: number; alts: { course: Course; node: JosekiNode; depth: number }[] }
const positionsCache = new Map<string, Spot[]>()

export const coursesForMain = (main: string) => {
  const ids = new Set(SETUPS.filter((s) => s.technique || s.main === main).flatMap((s) => s.courseIds))
  return COURSES.filter((c) => ids.has(c.id))
}

export const isLesson = (course: Pick<Course, 'setupId'>) => course.setupId.startsWith('lesson-')

const cardHashes = (keep: (key: string) => boolean = () => true) =>
  new Set(Object.keys(cardStore()).flatMap((key) => (key.startsWith('pos#') && keep(key) ? [positionHash(key.slice(4))] : [])))

const reviewCourses = () => {
  const taught = new Set(Object.values(cardStore()).flatMap((card) => card.course ?? []))
  const main = new Set(coursesForMain(getSettings().mainStrategy))
  return [...main, ...COURSES.filter((course) => !main.has(course) && (isLesson(course) || taught.has(course.id)))]
}

export async function loadReview() {
  await Promise.all([loadCatalog(), loadTrainable()])
  const carded = cardHashes()
  const needed = reviewCourses().filter((course) => !isLesson(course) || trainableHashes(course)?.some((hash) => carded.has(hash)))
  await Promise.all([...needed.map(loadCourse), loadSheetReview()])
}

const dueBy = (now: number) => (card: { due: number }) => card.due <= now

const SHEETS_TODAY = 3

export async function countDue(now = Date.now()) {
  const due = cardHashes((key) => isDue(key, now))
  await Promise.all([loadCatalog(), due.size && loadTrainable(), loadSheetReview(dueBy(now))])
  const reachable = new Set(due.size ? reviewCourses().flatMap((course) => trainableHashes(course) ?? []) : [])
  return [...due].filter((hash) => reachable.has(hash)).length + dueMistakes(now).length + sheetReviews(dueBy(now)).length
}

const dueMistakes = (now: number) => loadMistakes().filter((m) => (getCard(mistakeKey(m.id))?.due ?? 0) <= now)

function trainablePositions() {
  const main = getSettings().mainStrategy
  const key = `${main}:${loadedCourses()}:${Object.keys(cardStore()).length}`
  const cached = positionsCache.get(key)
  if (cached) return cached
  const seen = new Map<string, Spot>()
  for (const course of reviewCourses()) {
    if (!courseLoaded(course)) continue
    const leadIn = setupOf(course)?.path ? lessonLeadIn(course.root).length : 0
    walkNodes(course.root, (node, path) => {
      if (path.length < leadIn) return
      if (sideToMove(node) !== course.userSide || !node.branches.some((b) => b.kind !== 'deviation')) return
      const key = positionKey(node.sfen)
      const hit = seen.get(key)
      if (hit) hit.alts.push({ course, node, depth: path.length })
      else seen.set(key, { key, course, node, depth: path.length, alts: [{ course, node, depth: path.length }] })
    })
  }
  const spots = [...seen.values()]
  positionsCache.set(key, spots)
  return spots
}

let learnedHashes: { store: ReturnType<typeof cardStore>; hashes: Set<string> } | null = null

function learnedPositions() {
  const store = cardStore()
  if (learnedHashes?.store !== store)
    learnedHashes = {
      store,
      hashes: new Set(Object.values(store).flatMap((card) => (card.key.startsWith('pos#') && isLearned(card) ? [positionHash(card.key.slice(4))] : []))),
    }
  return learnedHashes.hashes
}

export function courseProgress(course: Course) {
  const hashes = courseLoaded(course) ? undefined : trainableHashes(course)
  if (hashes) {
    const learned = learnedPositions()
    return { total: hashes.length, learned: hashes.filter((hash) => learned.has(hash)).length }
  }
  let total = 0
  let learned = 0
  const leadIn = setupOf(course)?.path ? lessonLeadIn(course.root).length : 0
  walkNodes(course.root, (node, path) => {
    if (path.length < leadIn) return
    if (sideToMove(node) !== course.userSide || !node.branches.some((b) => b.kind !== 'deviation')) return
    total++
    if (isLearned(getCard(positionKey(node.sfen)))) learned++
  })
  return { total, learned }
}

export function reviewCounts(now = Date.now()) {
  const all = trainablePositions()
  const sheets = sheetReviews()
  return {
    due: all.filter((i) => (getCard(i.key)?.due ?? Infinity) <= now).length + sheetReviews(dueBy(now)).length,
    new: all.filter((i) => !getCard(i.key) && !i.alts.every((alt) => isLesson(alt.course))).length,
    difficult:
      all.filter((i) => {
        const c = getCard(i.key)
        return c && isDifficult(c)
      }).length + sheetReviews(isDifficult).length,
    mistakes: dueMistakes(now).length,
    started: all.filter((i) => getCard(i.key)).length + loadMistakes().filter((m) => getCard(mistakeKey(m.id))).length + sheets.length,
    nextDue: Math.min(
      ...[...all, ...sheets].map((i) => getCard(i.key)?.due ?? Infinity),
      ...loadMistakes().map((m) => getCard(mistakeKey(m.id))?.due ?? Infinity),
    ),
  }
}

const rightMoves = (node: JosekiNode) => node.branches.filter((b) => b.kind !== 'deviation').map((b) => b.usi)

export function buildQueue(queue: ReviewQueue, now = Date.now()): ReviewItem[] {
  if (queue === 'today') {
    const mistakes = buildQueue('mistakes', now)
    const due = buildQueue('due', now)
    const sheets = due.filter((item) => item.kind === 'sheet')
    const positions = due.filter((item) => item.kind !== 'sheet')
    return [...mistakes.slice(0, 3), ...sheets.slice(0, SHEETS_TODAY), ...positions, ...sheets.slice(SHEETS_TODAY), ...mistakes.slice(3)].slice(0, REVIEW_LIMIT)
  }
  if (queue === 'mistakes') return dueMistakes(now).map((mistake) => ({ kind: 'mistake', key: mistakeKey(mistake.id), mistake }))
  const all = trainablePositions()
  const pick =
    queue === 'due'
      ? all.filter((i) => (getCard(i.key)?.due ?? Infinity) <= now)
      : queue === 'new'
        ? (() => {
            const opened = openedCourses()
            const rank = (id: string) => (opened.includes(id) ? opened.indexOf(id) : opened.length)
            return all
              .filter((i) => !getCard(i.key) && !i.alts.every((alt) => isLesson(alt.course)))
              .map((i) => ({ ...i, ...i.alts.reduce((best, a) => (rank(a.course.id) < rank(best.course.id) ? a : best), i.alts[0]) }))
              .sort((a, b) => rank(a.course.id) - rank(b.course.id) || a.course.id.localeCompare(b.course.id) || a.depth - b.depth)
              .slice(0, 10)
          })()
        : all.filter((i) => {
            const c = getCard(i.key)
            return c && isDifficult(c)
          })
  const positions = pick.map((i): ReviewItem => {
    const taught = i.alts.find((alt) => alt.course.id === getCard(i.key)?.course)
    const { course, node } = taught ?? i
    return {
      kind: 'position',
      key: i.key,
      course,
      node,
      moves: (findPath(course.root, node.id) ?? []).map((b) => b.usi),
      accept: [...new Set([node, ...(taught ? [] : i.alts.map((alt) => alt.node))].flatMap(rightMoves))],
    }
  })
  return queue === 'new' ? positions : [...positions, ...sheetReviews(queue === 'due' ? dueBy(now) : isDifficult)]
}

export const expectedMoves = (item: ReviewItem): string[] =>
  item.kind === 'mistake' ? [item.mistake.best] : item.kind === 'sheet' ? [item.card.board.answer] : item.accept

const reviewedSfen = (item: ReviewItem) => (item.kind === 'mistake' ? item.mistake.sfen : item.kind === 'sheet' ? item.card.board.sfen : item.node.sfen)

export const isExpected = (item: ReviewItem, usi: string) => expectedMoves(item).includes(usi) || alsoMates(reviewedSfen(item), expectedMoves(item), usi)

const OPENED_KEY = 'joseki-practice:opened:v1'

export function openedCourses(): string[] {
  try {
    return JSON.parse(localStorage.getItem(OPENED_KEY) ?? '[]')
  } catch {
    return []
  }
}

export function markOpened(id: string) {
  try {
    localStorage.setItem(OPENED_KEY, JSON.stringify([id, ...openedCourses().filter((x) => x !== id)].slice(0, 20)))
  } catch (error) {
    console.warn('opened lessons not persisted', error)
  }
}
