import { tesujiStats } from '@/app/tesujiDrills'
import { cardKey, record } from '@/utils/srs'
import { allTricks, itemsOf, type Trick } from './firstTricks'

const KEY = 'joseki-practice:tactics:v1'
const TOP_LEVEL = 4
const WINDOW = 10
const RIGHT_TO_CLIMB = 8
const WRONG_TO_DROP = 6
const KNOWS_TACTICS = 20
const SOLVED_TO_OWN = 3

export type Tactics = { clean: string[]; seen: string[]; owned: string[]; level?: number; recent: boolean[]; finished?: boolean }

export function tactics(): Tactics {
  const empty: Tactics = { clean: [], seen: [], owned: [], recent: [] }
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return empty
  }
}

function save(next: Tactics) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch (error) {
    console.warn('tactics progress not persisted', error)
  }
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

export function drillLevel() {
  const { level } = tactics()
  if (level) return level
  const solved = tesujiStats().solved.length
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

/** Where tactics start for this learner: the first tricks until they are owned, the mix for everyone who already solves tactics. */
export function suggestedFilter() {
  const { finished, seen } = tactics()
  return finished || (!seen.length && tesujiStats().solved.length >= KNOWS_TACTICS) ? 'all' : 'first'
}
