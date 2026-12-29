import { openSeats, SEATS, type Seat, type SeatPlace } from '@/features/switch-seats/seats'
import { inTesujiFilter, loadTesujiDrills, pickFrom, tesujiDue, tesujiStats, type TesujiDrill } from '@/app/tesujiDrills'
import { allSwaps, itemsOf, loadTricks, type SwapItem, type Trick, type TrickItem } from './firstTricks'
import { drillLevel, ownsKind, suggestedFilter, swapsOnPath, tactics } from './progress'
import { firstBoard, type Round } from './round'

export type Step = 'picture' | 'tiny' | 'full'
/** `again` hides which trick it is; `back` marks a board that returns because the learner missed it. */
export type Place = { trick: Trick; step: Step; at: number; total: number; again?: boolean; back?: boolean }
export type SwapPlace = { at: number; total: number; again?: boolean }
export type TesujiItem = Pick<TesujiDrill, 'id' | 'sfen' | 'answer'> &
  Partial<TesujiDrill> &
  Partial<TrickItem> &
  Partial<Pick<SwapItem, 'take' | 'line'>> &
  Partial<Pick<Seat, 'mistake' | 'unit'>>
export type Picked = { item: TesujiItem; place?: Place; swap?: SwapPlace; round?: Round; seat?: SeatPlace; guided: boolean }

export const SWAPS = 'take'
export const ROUND = 'spot'
const TRICK = 'trick:'
export const trickFilter = (id: string) => `${TRICK}${id}`
export const trickOf = (filter: string) => (filter.startsWith(TRICK) ? filter.slice(TRICK.length) : null)

const pictureId = (trick: Trick) => `first-${trick.id}-picture`

function placed(trick: Trick, item: TrickItem, again = false): Picked {
  const step = trick.tiny.includes(item) ? 'tiny' : 'full'
  const row = trick[step]
  const guided = !tactics().owned.includes(trick.id)
  const back = guided && !tactics().clean.includes(item.id) && tesujiStats().failed.includes(item.id)
  return { item, place: { trick, step, at: row.indexOf(item) + 1, total: row.length, again, back }, guided }
}

const picture = (trick: Trick): Picked => ({
  item: { ...trick.picture, id: pictureId(trick) },
  place: { trick, step: 'picture', at: 0, total: trick.tiny.length },
  guided: true,
})

const swapped = (swap: SwapItem, row: SwapItem[], again = false): Picked => ({
  item: { ...swap, answer: swap.line[0] },
  swap: { at: row.indexOf(swap) + 1, total: row.length, again },
  guided: false,
})

const seated = (seat: Seat, row: Seat[], again = false): Picked => ({
  item: seat,
  seat: { at: row.indexOf(seat) + 1, total: row.length, again },
  guided: false,
})

function after<T extends { id: string }>(items: T[], exclude?: string) {
  const start = items.findIndex((item) => item.id === exclude) + 1
  return [...items.slice(start), ...items.slice(0, start)]
}

const anyOf = <T>(items: T[]): T | undefined => items[Math.floor(Math.random() * items.length)]

/** A missed board never follows itself: one that is already solved comes first, so that the answer has to be found again. */
const between = (trick: Trick, row: TrickItem[], missed: TrickItem) => (row.length > 1 ? after(row, missed.id)[0] : trick.tiny.at(-1)!)

function pickInTrick(trick: Trick, exclude: string | undefined, showPicture: boolean): Picked | undefined {
  const { clean, owned } = tactics()
  const items = itemsOf(trick)
  const last = items.findIndex((item) => item.id === exclude)
  if (last < 0 && exclude !== pictureId(trick) && showPicture) return picture(trick)
  const open = (row: TrickItem[]) => {
    const found = after(row, exclude).find((item) => !clean.includes(item.id))
    return found && found.id === exclude ? between(trick, row, found) : found
  }
  const next = owned.includes(trick.id) ? items[last + 1] : (open(trick.tiny) ?? open(trick.full))
  return next && placed(trick, next)
}

function pickDue(tricks: Trick[], exclude?: string): Picked | undefined {
  const due = ({ id }: { id: string }) => id !== exclude && tesujiDue(id)
  for (const trick of tricks.filter(({ id }) => tactics().owned.includes(id))) {
    const item = itemsOf(trick).find(due)
    if (item) return placed(trick, item, true)
  }
  const swap = allSwaps().find(due)
  return swap && swapped(swap, allSwaps(), true)
}

function nextOf<T extends { id: string }>(row: T[], exclude?: string) {
  const { clean } = tactics()
  const others = after(row, exclude).filter(({ id }) => id !== exclude)
  return others.find(({ id }) => tesujiDue(id)) ?? others.find(({ id }) => !clean.includes(id)) ?? anyOf(others)
}

function pickSwap(row: SwapItem[], exclude?: string): Picked | undefined {
  const next = nextOf(row, exclude)
  return next && swapped(next, row)
}

function pickSeat(row: Seat[], exclude?: string): Picked | undefined {
  const next = nextOf(row, exclude)
  return next && seated(next, row)
}

/** A missed mistake from a lesson comes back first in the tactics of the day, and otherwise only among its own kind. */
function pickDueSeat(): Picked | undefined {
  const row = openSeats()
  const seat = row.find(({ id }) => tesujiDue(id))
  return seat && seated(seat, row, true)
}

function pickOnPath(tricks: Trick[], exclude?: string): Picked | undefined {
  const { owned, seen } = tactics()
  const swaps = swapsOnPath()
  if (swaps.length) return pickSwap(swaps, exclude)
  const current = tricks.find((trick) => !owned.includes(trick.id))
  return current && pickInTrick(current, exclude, !seen.includes(current.id))
}

type Mixed = TesujiItem & { trick?: Trick }

const FITS = 2
const RARE = 3

/** A problem that is due comes first. Otherwise the kind is drawn first and the problem second, so that a trick with few problems comes as often as one with many. */
function pickByKind(items: Mixed[], kindOf: (item: Mixed) => string, exclude?: string) {
  const due = items.find(({ id }) => id !== exclude && tesujiDue(id))
  if (due) return due
  const level = drillLevel()
  const last = items.find((item) => item.id === exclude)
  const kinds = new Map<string, Mixed[]>()
  for (const item of items) kinds.set(kindOf(item), [...(kinds.get(kindOf(item)) ?? []), item])
  if (last && kinds.size > 1) kinds.delete(kindOf(last))
  const rare = [...kinds.values()].filter((group) => group.length < RARE)
  const groups = [...[...kinds.values()].filter((group) => !rare.includes(group)), ...(rare.length ? [rare.flat()] : [])]
  const fitting = groups.filter((group) => group.some((item) => !item.level || item.level - level < FITS))
  return pickFrom(anyOf(fitting.length ? fitting : groups) ?? [], level, exclude)
}

async function pickMixed(filter: string, tricks: Trick[], exclude?: string): Promise<Picked | undefined> {
  const { owned } = tactics()
  const drills = await loadTesujiDrills()
  const mine = tricks.filter((trick) => owned.includes(trick.id))
  const known = (tesuji: string) => mine.some((trick) => trick.tesuji === tesuji)
  const wanted = drills.filter((drill) => (filter === 'mine' ? known(drill.tesuji) : inTesujiFilter(drill, filter)))
  const boards = mine
    .filter((trick) => filter === 'mine' || filter === 'all' || (trick.tesuji && inTesujiFilter({ tesuji: trick.tesuji }, filter)))
    .flatMap((trick) => (filter === 'mine' ? itemsOf(trick) : trick.full).map((item) => ({ ...item, trick })))
    .filter((item) => !drills.some((drill) => drill.id === item.id))
  const kindOf = ({ trick, tesuji }: Mixed) => trick?.id ?? tricks.find((entry) => entry.tesuji === tesuji)?.id ?? tesuji!
  const item = pickByKind([...wanted, ...boards], kindOf, exclude)
  if (!item) return undefined
  if (item.trick)
    return {
      item,
      place: { trick: item.trick, step: item.trick.full.some(({ id }) => id === item.id) ? 'full' : 'tiny', at: 0, total: 0, again: true },
      guided: false,
    }
  const solved = new Set(tesujiStats().solved)
  return { item, guided: filter !== 'mine' && !ownsKind(item.tesuji!, drills.filter((drill) => drill.tesuji === item.tesuji && solved.has(drill.id)).length) }
}

export type Choice = Picked & { filter: string }

export async function pickToday(): Promise<Choice | undefined> {
  await loadTricks()
  const seat = pickDueSeat()
  return seat ? { ...seat, filter: suggestedFilter() } : pickTactic(suggestedFilter())
}

export async function pickTactic(filter: string, exclude?: string, exactKind = false): Promise<Choice | undefined> {
  const tricks = await loadTricks()
  if (filter === ROUND) return { ...firstBoard(tricks), filter }
  if (filter === SWAPS) {
    const swap = pickSwap(allSwaps(), exclude)
    return swap && { ...swap, filter }
  }
  if (filter === SEATS) {
    const seat = pickSeat(openSeats(), exclude)
    return seat ? { ...seat, filter } : pickTactic(suggestedFilter())
  }
  const { owned } = tactics()
  const wanted = tricks.find((trick) => trick.id === trickOf(filter) || (!exactKind && trick.tesuji === filter && !owned.includes(trick.id)))
  const inTrick = wanted && pickInTrick(wanted, exclude, true)
  if (inTrick) return { ...inTrick, filter: trickFilter(wanted.id) }
  const onPath = filter === 'first' || !!wanted
  const due = (onPath || filter === 'mine' || filter === 'all') && pickDue(tricks, exclude)
  if (due) return { ...due, filter: onPath ? 'first' : filter }
  const next = onPath && pickOnPath(tricks, exclude)
  if (next) return { ...next, filter: 'first' }
  const rest = onPath ? 'mine' : filter
  const mixed = await pickMixed(rest, tricks, exclude)
  return mixed && { ...mixed, filter: rest }
}
