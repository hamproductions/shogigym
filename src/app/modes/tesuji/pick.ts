import { inTesujiFilter, loadTesujiDrills, pickFrom, tesujiDue, tesujiStats, type TesujiDrill } from '@/app/tesujiDrills'
import { itemsOf, loadTricks, type Trick, type TrickItem } from './firstTricks'
import { drillLevel, ownsKind, tactics } from './progress'

export type Step = 'picture' | 'tiny' | 'full'
export type Place = { trick: Trick; step: Step; at: number; total: number; again?: boolean }
export type TesujiItem = Pick<TesujiDrill, 'id' | 'sfen' | 'answer'> & Partial<TesujiDrill> & Partial<TrickItem>
export type Picked = { item: TesujiItem; place?: Place; guided: boolean }

const TRICK = 'trick:'
export const trickFilter = (id: string) => `${TRICK}${id}`
export const trickOf = (filter: string) => (filter.startsWith(TRICK) ? filter.slice(TRICK.length) : null)

const pictureId = (trick: Trick) => `first-${trick.id}-picture`

function placed(trick: Trick, item: TrickItem, again = false): Picked {
  const step = trick.tiny.includes(item) ? 'tiny' : 'full'
  const row = trick[step]
  return { item, place: { trick, step, at: row.indexOf(item) + 1, total: row.length, again }, guided: !tactics().owned.includes(trick.id) }
}

const picture = (trick: Trick): Picked => ({
  item: { ...trick.picture, id: pictureId(trick) },
  place: { trick, step: 'picture', at: 0, total: trick.tiny.length },
  guided: true,
})

const after = (items: TrickItem[], exclude?: string) => {
  const start = items.findIndex((item) => item.id === exclude) + 1
  return [...items.slice(start), ...items.slice(0, start)]
}

function pickInTrick(trick: Trick, exclude: string | undefined, showPicture: boolean): Picked | undefined {
  const { clean, owned } = tactics()
  const items = itemsOf(trick)
  const last = items.findIndex((item) => item.id === exclude)
  if (last < 0 && exclude !== pictureId(trick) && showPicture) return picture(trick)
  const open = (row: TrickItem[]) => after(row, exclude).find((item) => !clean.includes(item.id))
  const next = owned.includes(trick.id) ? items[last + 1] : (open(trick.tiny) ?? open(trick.full))
  return next && placed(trick, next)
}

function pickOnPath(tricks: Trick[], exclude?: string): Picked | undefined {
  const { owned, seen } = tactics()
  for (const trick of tricks.filter((entry) => owned.includes(entry.id))) {
    const due = itemsOf(trick).find((item) => item.id !== exclude && tesujiDue(item.id))
    if (due) return placed(trick, due, true)
  }
  const current = tricks.find((trick) => !owned.includes(trick.id))
  return current && pickInTrick(current, exclude, !seen.includes(current.id))
}

async function pickMixed(filter: string, tricks: Trick[], exclude?: string): Promise<Picked | undefined> {
  const { owned } = tactics()
  const mine = tricks.filter((trick) => owned.includes(trick.id))
  const drills = await loadTesujiDrills()
  const wanted =
    filter === 'mine' ? drills.filter((drill) => mine.some((trick) => trick.tesuji === drill.tesuji)) : drills.filter((drill) => inTesujiFilter(drill, filter))
  const boards = mine
    .filter((trick) => filter === 'all' || filter === 'mine' || (trick.tesuji && inTesujiFilter({ tesuji: trick.tesuji }, filter)))
    .flatMap((trick) => trick.full.filter((item) => !drills.some((drill) => drill.id === item.id)).map((item) => ({ ...item, trick })))
  const item = pickFrom<TesujiItem & { trick?: Trick }>([...wanted, ...boards], drillLevel(), exclude)
  if (!item) return undefined
  if (item.trick) return { item, place: { trick: item.trick, step: 'full', at: 0, total: 0, again: true }, guided: false }
  const solved = new Set(tesujiStats().solved)
  return { item, guided: !ownsKind(item.tesuji!, drills.filter((drill) => drill.tesuji === item.tesuji && solved.has(drill.id)).length) }
}

export async function pickTactic(filter: string, exclude?: string): Promise<(Picked & { filter: string }) | undefined> {
  const tricks = await loadTricks()
  const wanted = tricks.find((trick) => trick.id === trickOf(filter))
  const inTrick = wanted && pickInTrick(wanted, exclude, true)
  if (inTrick) return { ...inTrick, filter }
  if (filter === 'first' || wanted) {
    const onPath = pickOnPath(tricks, exclude)
    if (onPath) return { ...onPath, filter: 'first' }
  }
  const rest = filter === 'first' || wanted ? 'all' : filter
  const mixed = await pickMixed(rest, tricks, exclude)
  return mixed && { ...mixed, filter: rest }
}
