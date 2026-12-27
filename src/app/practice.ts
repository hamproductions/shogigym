import { setupOf } from '@/utils/book'
import { lessonLeadIn } from '@/utils/lessonLeadIn'
import { isLessonAnswer, walkQuestions } from '@/utils/lessonMoves'
import { COURSES, SETUPS, courseLoaded, loadCatalog, loadCourses, loadTrainable, loadedCourses, findPath, type Course, type JosekiNode } from '@/utils/model'
import { REVIEW_LIMIT, dayLog } from '@/app/daily'
import { winsNow, type MistakeItem, type MoveSource, type ReviewItem, type ReviewQueue } from '@/app/modes/drill/cards'
import { comeback, loadComeback } from '@/app/modes/drill/comeback'
import { pieceRound } from '@/app/modes/drill/pieces'
import { questionHashes, questionKey, savedHashes } from '@/app/modes/drill/positionCards'
import { loadQuestions } from '@/app/modes/drill/questions'
import { recaptureFromGame } from '@/app/modes/drill/recapture'
import { countTaps, dueTaps, loadTaps, tapCards } from '@/app/modes/drill/taps'
import { mixCards } from '@/app/modes/drill/today'
import { getSettings } from '@/appearance/settings'
import { cardStore, dueAt, FIRST_POSITION, getCard, isDifficult, isDue, isDueCard, isLearned, type Card } from '@/utils/srs'
import { loadMistakes } from '@/utils/mistakes'
import { alsoMates } from '@/utils/shogi'
import { loadSheetReview, sheetReviews } from '@/features/sheets/recallReview'
import { loadChecks } from '@/features/is-it-mate/positions'
import { checkCards, checkKey, countChecks, dueChecks } from '@/features/is-it-mate/progress'
import { branchCards, branchItem, dueBranches, loadBranches } from '@/features/which-one/rounds'
import { savedList } from '@/utils/saved'
import { saveText } from '@/utils/saving'

export * from '@/app/modes/tsume/problems'
export type { ReviewItem, ReviewQueue } from '@/app/modes/drill/cards'

export const mistakeKey = (id: string) => `mistake#${id}`

type Spot = { key: string; course: Course; node: JosekiNode; depth: number; alts: { course: Course; node: JosekiNode; depth: number }[] }
let positionsCache: { key: string; spots: Spot[] } | null = null

export const coursesForMain = (main: string) => {
  const ids = new Set(SETUPS.filter((s) => s.technique || s.main === main).flatMap((s) => s.courseIds))
  return COURSES.filter((c) => ids.has(c.id))
}

export const isLesson = (course: Pick<Course, 'setupId'>) => course.setupId.startsWith('lesson-')

const cardHashes = (keep: (key: string) => boolean = () => true) =>
  new Set(Object.keys(cardStore()).flatMap((key) => (key !== FIRST_POSITION && keep(key) ? savedHashes(key) : [])))

const reviewCourses = () => {
  const taught = new Set(Object.values(cardStore()).flatMap((card) => card.course ?? []))
  const main = new Set(coursesForMain(getSettings().mainStrategy))
  return [...main, ...COURSES.filter((course) => !main.has(course) && (isLesson(course) || taught.has(course.id)))]
}

export async function loadReview(queue: ReviewQueue = 'due') {
  await loadCatalog()
  if (queue === 'pieces') return loadTaps(Date.now(), true)
  await loadTrainable()
  const carded = cardHashes()
  const needed = reviewCourses().filter((course) => !isLesson(course) || questionHashes(course)?.some((hash) => carded.has(hash)))
  await Promise.all([loadCourses(needed), loadSheetReview(), loadTaps(), loadComeback(), loadQuestions(), loadChecks(), loadBranches()])
}

const dueBy = (now: number) => (card: Pick<Card, 'level' | 'due'>) => isDueCard(card, now)

export async function countDue(now = Date.now()) {
  const due = cardHashes((key) => isDue(key, now))
  await Promise.all([loadCatalog(), due.size && loadTrainable(), loadSheetReview(dueBy(now)), loadBranches(now), countChecks(now) && loadChecks()])
  await loadComeback(now)
  const reachable = new Set(due.size ? reviewCourses().flatMap((course) => questionHashes(course) ?? []) : [])
  const positions = [...due].filter((hash) => reachable.has(hash)).length
  return (
    positions +
    dueMistakes(now).length +
    sheetReviews(dueBy(now)).length +
    countTaps(now) +
    countChecks(now) +
    dueBranches(now).length +
    (comeback(now) ? 1 : 0)
  )
}

const dueMistakes = (now: number, saved = loadMistakes()) => saved.filter((m) => !getCard(mistakeKey(m.id)) || isDue(mistakeKey(m.id), now))

function nextTime(key: string) {
  const card = getCard(key)
  return card ? dueAt(card) : Infinity
}

export function earlyMistakes() {
  return loadMistakes()
    .sort((a, b) => nextTime(mistakeKey(a.id)) - nextTime(mistakeKey(b.id)))
    .slice(0, 3)
}

function trainablePositions() {
  const main = getSettings().mainStrategy
  const key = `${main}:${loadedCourses()}:${Object.keys(cardStore()).length}`
  if (positionsCache?.key === key) return positionsCache.spots
  const seen = new Map<string, Spot>()
  for (const course of reviewCourses()) {
    if (!courseLoaded(course)) continue
    const leadIn = setupOf(course)?.path ? lessonLeadIn(course.root).length : 0
    walkQuestions(course.root, course.userSide, leadIn, (node, depth) => {
      const key = questionKey(node.sfen, course)
      if (key === FIRST_POSITION) return
      const hit = seen.get(key)
      if (hit) hit.alts.push({ course, node, depth })
      else seen.set(key, { key, course, node, depth, alts: [{ course, node, depth }] })
    })
  }
  const spots = [...seen.values()]
  positionsCache = { key, spots }
  return spots
}

let learnedHashes: { store: ReturnType<typeof cardStore>; hashes: Set<string> } | null = null

function learnedPositions() {
  const store = cardStore()
  if (learnedHashes?.store !== store)
    learnedHashes = {
      store,
      hashes: new Set(Object.values(store).flatMap((card) => (isLearned(card) ? savedHashes(card.key) : []))),
    }
  return learnedHashes.hashes
}

export function courseProgress(course: Course) {
  if (!courseLoaded(course)) {
    const hashes = questionHashes(course) ?? []
    const learned = learnedPositions()
    return { total: hashes.length, learned: hashes.filter((hash) => learned.has(hash)).length }
  }
  let total = 0
  let learned = 0
  const leadIn = setupOf(course)?.path ? lessonLeadIn(course.root).length : 0
  walkQuestions(course.root, course.userSide, leadIn, (node) => {
    total++
    if (isLearned(getCard(questionKey(node.sfen, course)))) learned++
  })
  return { total, learned }
}

export function reviewCounts(now = Date.now()) {
  const all = trainablePositions()
  const sheets = sheetReviews()
  const others = [...tapCards(), ...checkCards(), ...branchCards()]
  const saved = loadMistakes()
  const nextMistake = Math.min(...saved.map((m) => nextTime(mistakeKey(m.id))))
  return {
    now,
    due: all.filter((i) => isDue(i.key, now)).length + sheetReviews(dueBy(now)).length + countTaps(now) + countChecks(now) + dueBranches(now).length,
    new: all.filter((i) => !getCard(i.key) && !i.alts.every((alt) => isLesson(alt.course))).length,
    difficult:
      all.filter((i) => {
        const c = getCard(i.key)
        return c && isDifficult(c)
      }).length + sheetReviews(isDifficult).length,
    mistakes: dueMistakes(now, saved).length,
    savedMistakes: saved.length,
    nextMistake,
    started: all.filter((i) => getCard(i.key)).length + saved.filter((m) => getCard(mistakeKey(m.id))).length + sheets.length + others.length,
    nextDue: Math.min(...[...all, ...sheets, ...others].map((i) => nextTime(i.key)), nextMistake),
  }
}

const rightMoves = (node: JosekiNode) => node.branches.filter(isLessonAnswer).map((b) => b.usi)

function cardsLeftToday() {
  const { goals, done } = dayLog()
  const left = (goals?.review ?? REVIEW_LIMIT) - (done.review ?? 0)
  return left > 0 ? left : REVIEW_LIMIT
}

const checkItems = (now: number): ReviewItem[] => dueChecks(now).map((check) => ({ ...check, kind: 'check', key: checkKey(check.id) }))

function newPositions(all: Spot[]): Spot[] {
  const opened = openedCourses()
  const rank = (id: string) => (opened.includes(id) ? opened.indexOf(id) : opened.length)
  return all
    .filter((i) => !getCard(i.key) && !i.alts.every((alt) => isLesson(alt.course)))
    .map((i) => ({ ...i, ...i.alts.reduce((best, a) => (rank(a.course.id) < rank(best.course.id) ? a : best), i.alts[0]) }))
    .sort((a, b) => rank(a.course.id) - rank(b.course.id) || a.course.id.localeCompare(b.course.id) || a.depth - b.depth)
    .slice(0, 10)
}

function positionItem(spot: Spot): ReviewItem {
  const saved = getCard(spot.key)?.course
  const taught = spot.alts.filter((alt) => alt.course.id === saved)
  const { course, node } = taught[0] ?? spot
  const mistakes = new Set(node.branches.filter((branch) => branch.slip).map((branch) => branch.usi))
  const sources = new Map<string, MoveSource>()
  for (const source of taught.length ? taught : [spot, ...spot.alts]) {
    for (const usi of rightMoves(source.node)) if (!mistakes.has(usi) && !sources.has(usi)) sources.set(usi, { course: source.course, node: source.node })
  }
  return {
    kind: 'position',
    key: spot.key,
    course,
    node,
    moves: (findPath(course.root, node.id) ?? []).map((b) => b.usi),
    accept: [...sources.keys()],
    sources,
  }
}

function dueCards(now: number): ReviewItem[] {
  const positions = trainablePositions().filter(({ key }) => isDue(key, now))
  return [...positions.map(positionItem), ...sheetReviews(dueBy(now)), ...dueTaps(now), ...checkItems(now), ...dueBranches(now).map(branchItem)]
}

function difficultCards(): ReviewItem[] {
  const positions = trainablePositions().filter(({ key }) => {
    const card = getCard(key)
    return card && isDifficult(card)
  })
  return [...positions.map(positionItem), ...sheetReviews(isDifficult)]
}

const mistakeCards = (now: number): MistakeItem[] => dueMistakes(now).map((mistake) => ({ kind: 'mistake', key: mistakeKey(mistake.id), mistake }))

export const captureDue = (now: number) => recaptureFromGame(mistakeCards(now))?.capture

function todaysCards(now: number): ReviewItem[] {
  const win = comeback(now)
  const mistakes = mistakeCards(now)
  const limit = cardsLeftToday() - (win ? 1 : 0)
  const first = limit > 0 ? recaptureFromGame(mistakes) : undefined
  const mixed = mixCards([...mistakes, ...dueCards(now)], limit, first)
  return win ? [win, ...mixed] : mixed
}

const QUEUES: Record<ReviewQueue, (now: number) => ReviewItem[]> = {
  today: todaysCards,
  due: (now) => mixCards(dueCards(now), REVIEW_LIMIT),
  new: () => newPositions(trainablePositions()).map(positionItem),
  difficult: difficultCards,
  mistakes: mistakeCards,
  pieces: pieceRound,
  chart: () => [],
}

export const buildQueue = (queue: ReviewQueue, now = Date.now()) => QUEUES[queue](now)

export function expectedMoves(item: ReviewItem): string[] {
  if (item.kind === 'tap' || item.kind === 'check') return []
  if (item.kind === 'branch') return [item.branch.run.answer]
  if (item.kind === 'mistake') return [item.mistake.best]
  return item.kind === 'sheet' ? [item.card.board.answer, ...(item.card.board.also ?? [])] : item.accept
}

export function reviewedSfen(item: ReviewItem) {
  if (item.kind === 'tap' || item.kind === 'check' || item.kind === 'branch') return item.sfen
  if (item.kind === 'mistake') return item.mistake.sfen
  return item.kind === 'sheet' ? item.card.board.sfen : item.node.sfen
}

export function isExpected(item: ReviewItem, usi: string) {
  const expected = expectedMoves(item)
  if (expected.includes(usi)) return true
  if (item.kind === 'mistake' && !item.mistake.trick) return winsNow(item.mistake.sfen, usi)
  return alsoMates(reviewedSfen(item), expected, usi)
}

const OPENED_KEY = 'joseki-practice:opened:v1'

export function openedCourses(): string[] {
  return savedList(OPENED_KEY)
}

export function markOpened(id: string) {
  saveText(OPENED_KEY, JSON.stringify([id, ...openedCourses().filter((x) => x !== id)].slice(0, 20)))
}
