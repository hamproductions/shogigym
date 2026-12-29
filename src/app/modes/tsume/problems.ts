import { analyze, engineSupported } from '@/utils/engine'
import { applyUsi, colorSide, hasLegalMove, positionOf, type Side } from '@/utils/shogi'
import { cardKey, cardStore, getCard, isDue, isDueCard, record } from '@/utils/srs'
import { easiestEscape, escapeKind, type Escape } from './escape'
import { FIRST_MATES, nextFirstMate, nextInGroup } from './firstMates'
import { savedList } from '@/utils/saved'
import { within } from '@/utils/within'
import { saveText } from '@/utils/saving'
import { HISTORY_LIMIT } from './historyLimit'

export type Problem = { id: string; mate: number; sfen: string; pv: string[]; group?: string; pieces?: number }

const boardPieces = (sfen: string) => sfen.split(' ')[0].replace(/[^A-Za-z]/g, '').length

const lastMoveOf = ({ id, sfen, pv }: Problem): Problem => {
  let start: string | undefined
  return {
    id: `${id}-m1`,
    mate: 1,
    pv: [pv[2]],
    pieces: boardPieces(sfen),
    get sfen() {
      return (start ??= pv.slice(0, 2).reduce((at, usi) => applyUsi(at, usi)!, sfen))
    },
  }
}

const mateInOne = (base: Problem[]): Problem[] => base.filter((p) => p.mate === 3 && p.pv.length >= 3).map(lastMoveOf)

let problems: Problem[] = []
let problemsLoad: Promise<Problem[]> | null = null

export function loadProblems() {
  if (!problemsLoad) {
    problemsLoad = import('@/data/tsume.json').then((module) => {
      const base = module.default as Problem[]
      problems = [...FIRST_MATES, ...mateInOne(base), ...base]
      return problems
    })
    problemsLoad.catch(() => (problemsLoad = null))
  }
  return problemsLoad
}

export const problemById = (id: string) => problems.find((p) => p.id === id)

const STATS_KEY = 'joseki-practice:tsume:v1'
export type TsumeStats = { solved: string[]; failed: string[]; found: string[] }

export function loadTsumeStats(): TsumeStats {
  const empty: TsumeStats = { solved: [], failed: [], found: [] }
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(STATS_KEY) ?? '{}') }
  } catch {
    return empty
  }
}

export function markTsume(id: string, key: keyof TsumeStats) {
  const stats = loadTsumeStats()
  const next = { ...stats, [key]: [...new Set([...stats[key], id])] }
  saveText(STATS_KEY, JSON.stringify(next))
  return next
}

export function foundMates() {
  const { solved, found } = loadTsumeStats()
  return new Set([...solved, ...found])
}

const HISTORY_KEY = 'joseki-practice:tsume-history:v1'

export type TsumeResult = 'solved' | 'failed' | 'shown'
export type TsumeAttempt = { id: string; mate: number; result: TsumeResult; ms: number; at: number; found?: boolean }

export const wasFound = ({ result, found }: TsumeAttempt) => result === 'solved' || !!found

export function loadTsumeHistory(): TsumeAttempt[] {
  return savedList(HISTORY_KEY)
}

export function recordTsumeAttempt(attempt: TsumeAttempt) {
  const next = [attempt, ...loadTsumeHistory()].slice(0, HISTORY_LIMIT)
  saveText(HISTORY_KEY, JSON.stringify(next))
  return next
}

export function markFoundNow(id: string) {
  const history = loadTsumeHistory()
  const latest = history.findIndex((attempt) => attempt.id === id)
  const next = history.map((attempt, index) => (index === latest ? { ...attempt, found: true } : attempt))
  saveText(HISTORY_KEY, JSON.stringify(next))
  return next
}

const tsumeKey = (id: string) => cardKey('tsume', id)

export const missedBefore = (id: string) => !!getCard(tsumeKey(id))

export function scheduleTsume(id: string, solved: boolean) {
  if (!solved || missedBefore(id)) record(tsumeKey(id), solved)
}

export const dueMates = (except?: string) =>
  Object.values(cardStore()).filter((card) => card.key.startsWith(tsumeKey('')) && card.key !== tsumeKey(except ?? '') && isDueCard(card)).length

const skipped = new Set<string>()

export const skipMate = (id: string) => skipped.add(id)

export type TsumeSource = 'length' | 'easier' | 'due' | 'again'

const fewestPieces = (pool: Problem[]) => {
  const size = (p: Problem) => p.pieces ?? boardPieces(p.sfen)
  return pool.reduce((least, p) => (size(p) < size(least) ? p : least))
}

export async function pickProblem(length: number | 'all', exclude?: string, source: TsumeSource = 'length'): Promise<Problem> {
  const all = await loadProblems()
  const place = all.findIndex((p) => p.id === exclude)
  const others = all.filter((p) => p.id !== exclude)
  const repeated = source === 'again' && exclude ? nextInGroup(exclude) : undefined
  if (repeated) return repeated
  const returns = (p: Problem) => source === 'due' || length === 'all' || (source === 'length' ? p.mate === length : p.mate <= length)
  const due = others.filter((p) => returns(p) && isDue(tsumeKey(p.id)))
  const again = source === 'due' ? (due.find((p) => all.indexOf(p) > place) ?? due[0]) : due.find((p) => !skipped.has(p.id))
  if (again) return again
  const first = length === 1 ? nextFirstMate(foundMates(), exclude) : undefined
  if (first) return first
  const pool = others.filter((p) => length === 'all' || p.mate === length)
  const solved = new Set(loadTsumeStats().solved)
  const unsolved = pool.filter((p) => !p.group && !skipped.has(p.id) && !solved.has(p.id) && !missedBefore(p.id))
  if (length !== 'all' && unsolved.length) return fewestPieces(unsolved)
  const from = unsolved.length ? unsolved : pool
  return from[Math.floor(Math.random() * from.length)]
}

export const attackerOf = (problem: Problem): Side => colorSide(positionOf(problem.sfen).color)

export type Miss = Escape | 'illegal' | 'noCheck'
export type TsumeVerdict = { kind: 'continue'; offBook: boolean } | { kind: 'solved' } | { kind: 'wrong'; miss: Miss; reply?: string }

const LONG_LINE = 3
const DEFENDER_PATIENCE = 8000

const played = (move: string | undefined) => (move && !['resign', 'win'].includes(move) ? move : undefined)

/** Nothing when the engine cannot tell: it is missing, or it was stopped because the page closes. */
export async function judgeTsumeMove(problem: Problem, line: string[], sfen: string, usi: string, onBook: boolean): Promise<TsumeVerdict | undefined> {
  const next = applyUsi(sfen, usi)
  if (!next) return { kind: 'wrong', miss: 'illegal' }
  const after = positionOf(next)
  if (!after.checked) return { kind: 'wrong', miss: 'noCheck' }
  if (!hasLegalMove(after)) return { kind: 'solved' }
  if (onBook && usi === problem.pv[line.length]) return { kind: 'continue', offBook: false }
  const stillToPlay = Math.ceil((problem.mate - line.length) / 2) - 1
  if (stillToPlay <= 0) return { kind: 'wrong', ...easiestEscape(next) }
  if (!engineSupported()) return undefined
  const result = await analyze(`position sfen ${next}`, { multipv: 1, movetime: stillToPlay >= LONG_LINE ? 2000 : 800 })
  if (!result.bestmove) return undefined
  const score = result.candidates[0]?.score
  const plies = score && 'mate' in score && score.mate < 0 ? -score.mate : null
  if (plies !== null && Math.ceil(plies / 2) <= stillToPlay) return { kind: 'continue', offBook: true }
  const reply = played(result.bestmove)
  return { kind: 'wrong', ...(reply ? { miss: escapeKind(next, reply), reply } : easiestEscape(next)) }
}

export async function defenderMove(problem: Problem, line: string[], sfen: string, onBook: boolean): Promise<string> {
  if (onBook && problem.pv[line.length]) return problem.pv[line.length]
  const result = engineSupported()
    ? await within(DEFENDER_PATIENCE, analyze(`position sfen ${sfen}`, { multipv: 1, movetime: 600, purpose: 'playing' }))
    : undefined
  return played(result?.bestmove) ?? easiestEscape(sfen).reply
}

export async function attackerMove(problem: Problem, line: string[], sfen: string, onBook: boolean): Promise<string | undefined> {
  if (onBook) return problem.pv[line.length]
  if (!engineSupported()) return undefined
  return played((await analyze(`position sfen ${sfen}`, { multipv: 1, movetime: 600 })).bestmove)
}
