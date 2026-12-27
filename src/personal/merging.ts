import type { DayLog, StepKind } from '@/app/daily'
import { HISTORY_LIMIT } from '@/app/modes/tsume/historyLimit'
import type { Tree } from '@/app/tree'
import { merge, stableJson } from '@/personal-sync/merge'
import { LADDER } from '@/utils/reviewTimes'

type Entry = Record<string, unknown>
type Timed = Entry & { id: string; at: number }
type Daily = { days: Record<string, DayLog>; seen: { day: string; keys: string[] } }

const record = (item: unknown): item is Entry => !!item && typeof item === 'object' && !Array.isArray(item)
const timed = (item: unknown): item is Timed => record(item) && typeof item.id === 'string' && typeof item.at === 'number'
const strings = (item: unknown): item is string[] => Array.isArray(item) && item.every((s) => typeof s === 'string')

function reviewed(card: Entry) {
  if (typeof card.reviewedAt === 'number') return card.reviewedAt
  if (typeof card.due !== 'number' || typeof card.level !== 'number') return -Infinity
  return card.due - (LADDER[card.level - 1] ?? 0)
}

export function mergeReviews(_: unknown, mine: unknown, theirs: unknown) {
  if (!record(mine)) return theirs
  if (!record(theirs)) return mine
  const a = reviewed(mine)
  const b = reviewed(theirs)
  const lastPossible = (card: Entry, time: number) => (typeof card.reviewedAt !== 'number' && typeof card.due === 'number' ? card.due - LADDER[0] : time)
  if (a <= lastPossible(theirs, b) && b <= lastPossible(mine, a) && mine.reviews !== theirs.reviews) {
    return Number(theirs.reviews) > Number(mine.reviews) ? theirs : mine
  }
  return b > a ? theirs : mine
}

function seenOn(item: unknown): item is Daily['seen'] {
  return record(item) && typeof item.day === 'string' && strings(item.keys)
}

function joinSeen(_: unknown, mine: unknown, theirs: unknown) {
  if (!seenOn(mine)) return theirs
  if (!seenOn(theirs)) return mine
  if (mine.day !== theirs.day) return mine.day > theirs.day ? mine : theirs
  return { day: mine.day, keys: [...new Set([...mine.keys, ...theirs.keys])] }
}

function keepIdea(_: unknown, mine: unknown, theirs: unknown) {
  return record(theirs) && theirs.kept && !(record(mine) && mine.kept) ? theirs : mine
}

export function mergeDays(base: unknown, mine: unknown, theirs: unknown) {
  const { value } = merge(base, mine, theirs, 'mine', ([name, , field]) => {
    if (name === 'seen') return joinSeen
    if (field === 'idea') return keepIdea
    if (field === 'done' || field === 'games') return 'max'
  })
  if (!record(value) || !record(value.days) || !seenOn(value.seen)) return value
  const { days, seen } = value as Daily
  if (!seen.keys.length || !days[seen.day]) return value
  const log = days[seen.day]
  const done = { ...log.done }
  const count = (kind: string) => seen.keys.filter((id) => id.startsWith(`${kind}#`)).length
  for (const kind of Object.keys(done) as StepKind[]) done[kind] = Math.max(done[kind] ?? 0, count(kind))
  const games = Math.max(log.games ?? 0, count('game'))
  return { days: { ...days, [seen.day]: { ...log, done, ...(games && { games }) } }, seen }
}

export function earlier(_: unknown, mine: unknown, theirs: unknown) {
  return typeof theirs === 'string' && (typeof mine !== 'string' || theirs < mine) ? theirs : mine
}

export function bestWin(_: unknown, mine: unknown, theirs: unknown) {
  if (!record(mine) || typeof mine.moves !== 'number') return theirs
  if (!record(theirs) || typeof theirs.moves !== 'number') return mine
  if (mine.moves === theirs.moves) return String(mine.date) < String(theirs.date) ? mine : theirs
  return mine.moves < theirs.moves ? mine : theirs
}

export function mergeLosses(base: unknown, mine: unknown, theirs: unknown) {
  const { value } = merge(base, mine, theirs, 'mine', () => 'set')
  return strings(value) ? value.slice(-2) : value
}

export function mergeHistory(_: unknown, mine: unknown, theirs: unknown) {
  if (!Array.isArray(mine)) return theirs
  if (!Array.isArray(theirs)) return mine
  const attempts = new Map<string, Timed>()
  for (const attempt of [...mine, ...theirs]) {
    if (!timed(attempt)) return mine
    const key = `${attempt.id}#${attempt.at}`
    if (!attempts.has(key) || attempt.found) attempts.set(key, attempt)
  }
  return [...attempts.values()].sort((a, b) => b.at - a.at).slice(0, HISTORY_LIMIT)
}

const latest = (_: unknown, mine: unknown, theirs: unknown) => (timed(theirs) && (!timed(mine) || theirs.at > mine.at) ? theirs : mine)

export function newest(base: unknown, mine: unknown, theirs: unknown) {
  const { value } = merge(base, mine, theirs, 'mine', (path) => (path.length === 1 ? latest : undefined))
  if (!Array.isArray(value) || !value.every(timed)) return value
  return [...value].sort((a, b) => b.at - a.at)
}

type Identified = Entry & { id: string }
const identified = (item: unknown): item is Identified => record(item) && typeof item.id === 'string'

const isTree = (item: unknown): item is Tree => record(item) && typeof item.usi === 'string' && Array.isArray(item.children) && item.children.every(isTree)
const order = (tree?: Tree) => tree?.children.map(({ usi }) => usi).join(' ')
const branch = (tree: Tree | undefined, usi: string) => tree?.children.find((child) => child.usi === usi)

/** Both devices keep the variations they added. The first one is the main line, so the order of the device that changed it counts. */
function joinTrees(base: Tree | undefined, mine: Tree, theirs: Tree): Tree {
  const [first, second] = base && order(mine) === order(base) ? [theirs, mine] : [mine, theirs]
  const children = [...new Set([...first.children, ...second.children].map(({ usi }) => usi))].flatMap((usi) => {
    const [before, here, there] = [branch(base, usi), branch(mine, usi), branch(theirs, usi)]
    if (here && there) return [joinTrees(before, here, there)]
    const only = (here ?? there)!
    return before && stableJson(before) === stableJson(only) ? [] : [only]
  })
  return { ...mine, children }
}

function mergeTrees(base: unknown, mine: unknown, theirs: unknown) {
  if (!isTree(mine)) return theirs
  if (!isTree(theirs)) return mine
  return joinTrees(isTree(base) ? base : undefined, mine, theirs)
}

export function byDate(base: unknown, mine: unknown, theirs: unknown) {
  const { value } = merge(base, mine, theirs, 'mine', (path) => (path.length === 2 && path[1] === 'tree' ? mergeTrees : undefined))
  if (!Array.isArray(value) || !value.every(identified)) return value
  return [...value].sort((a, b) => Number(b.savedAt ?? 0) - Number(a.savedAt ?? 0))
}

export function mergeNotes(base: unknown, mine: unknown, theirs: unknown) {
  const { value } = merge(base, mine, theirs, 'mine', (path) => (path.length === 1 ? latest : undefined))
  if (!Array.isArray(value) || !value.every(identified)) return value
  const previous = new Set(Array.isArray(base) ? base.filter(identified).map(({ id }) => id) : [])
  const rank = new Map<string, number>()
  for (const notes of [mine, theirs]) {
    if (Array.isArray(notes)) notes.filter(identified).forEach(({ id }, i) => rank.set(id, Math.min(i, rank.get(id) ?? Infinity)))
  }
  return [...value].sort(
    (a, b) => Number(previous.has(a.id)) - Number(previous.has(b.id)) || Number(b.at ?? 0) - Number(a.at ?? 0) || (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0),
  )
}
