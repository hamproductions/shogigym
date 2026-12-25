import { tesujiStats } from '@/app/tesujiDrills'
import { cardKey, record } from '@/utils/srs'
import { allSwaps, allTricks, itemsOf, type Trick } from './firstTricks'
import { saveText } from '@/utils/saving'

const KEY = 'joseki-practice:tactics:v1'
const TOP_LEVEL = 4
const WINDOW = 10
const RIGHT_TO_CLIMB = 8
const WRONG_TO_DROP = 6
const KNOWS_TACTICS = 20
const SOLVED_TO_OWN = 3
const SWAPS_AFTER = 'free-piece'
const FIRST_SWAPS = 6
export const TRICKS_FOR_ROUND = 5

export type Tactics = { clean: string[]; seen: string[]; owned: string[]; level?: number; recent: boolean[]; finished?: boolean; bestRound?: number }

export function tactics(): Tactics {
  const empty: Tactics = { clean: [], seen: [], owned: [], recent: [] }
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return empty
  }
}

function save(next: Tactics) {
  saveText(KEY, JSON.stringify(next))
}

const add = (list: string[], id: string) => (list.includes(id) ? list : [...list, id])

export const ownsTrick = (id: string) => tactics().owned.includes(id)

export function ownsKind(tesuji: string, solvedOfKind: number) {
  const trick = allTricks().find((entry) => entry.tesuji === tesuji)
  return (!!trick && ownsTrick(trick.id)) || solvedOfKind >= SOLVED_TO_OWN
}

export const markSeen = (id: string) => {
  const now = tactics()
  save({ ...now, seen: add(now.seen, id) })
}

/** Notes a position of a trick solved without help. True when that was the last one missing and the trick is now owned. */
export function markClean(trick: Trick, id: string) {
  const now = tactics()
  const clean = add(now.clean, id)
  const earned = !now.owned.includes(trick.id) && itemsOf(trick).every((item) => clean.includes(item.id))
  const owned = earned ? [...now.owned, trick.id] : now.owned
  save({ ...now, clean, owned, finished: allTricks().every((entry) => owned.includes(entry.id)) })
  if (earned) for (const item of [trick.tiny.at(-1), trick.full.at(-1)]) if (item) record(cardKey('tesuji', item.id), true)
  return earned
}

export function markSolved(id: string) {
  const now = tactics()
  save({ ...now, clean: add(now.clean, id) })
}

/** The first questions about captures belong to the path, right after the trick about free pieces. */
export function swapsOnPath() {
  const { owned, clean } = tactics()
  const first = allSwaps().slice(0, FIRST_SWAPS)
  return owned.includes(SWAPS_AFTER) && first.some(({ id }) => !clean.includes(id)) ? first : []
}

/** Solved mixed problems; the small boards, the captures and the mistakes from lessons do not show that somebody knows tactics. */
const solvedMixed = () => tesujiStats().solved.filter((id) => !/^(first|take|switch)-/.test(id)).length

const knowsTactics = () => solvedMixed() >= KNOWS_TACTICS

export const swapsOpen = () => tactics().owned.includes(SWAPS_AFTER) || knowsTactics()

export const roundOpen = () => tactics().owned.length >= TRICKS_FOR_ROUND || knowsTactics()

export function noteRound(right: number) {
  const now = tactics()
  save({ ...now, bestRound: Math.max(now.bestRound ?? 0, right) })
}

export function drillLevel() {
  const { level } = tactics()
  if (level) return level
  const solved = solvedMixed()
  return solved >= 60 ? 3 : solved >= KNOWS_TACTICS ? 2 : 1
}

export function noteDrill(ok: boolean) {
  const now = tactics()
  const recent = [...now.recent, ok].slice(-WINDOW)
  const right = recent.filter(Boolean).length
  const step = recent.length === WINDOW && right >= RIGHT_TO_CLIMB ? 1 : recent.length - right >= WRONG_TO_DROP ? -1 : 0
  const level = Math.min(TOP_LEVEL, Math.max(1, drillLevel() + step))
  save({ ...now, level, recent: step ? [] : recent })
}

/** Where tactics start for this learner: the first tricks until they are owned, then their mix; the full mix for everyone who already solves tactics. */
export function suggestedFilter() {
  const { finished, seen } = tactics()
  if (finished) return 'mine'
  return !seen.length && knowsTactics() ? 'all' : 'first'
}
