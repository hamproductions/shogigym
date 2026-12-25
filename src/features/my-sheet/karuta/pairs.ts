import type { SheetBoard, SheetEntry } from '@/features/sheets/types'

export type Pair = SheetEntry & { cover: SheetBoard }
export type Ask = { pair: Pair; lines: Pair[] }

export const FEWEST = 4
const ROUND = 6
const LINES = 3
const MIXED_FROM = 3

/** Their first picture does not show what the line says. */
const NO_PICTURE = new Set([
  'my-turn',
  'read-a-move',
  'finish-the-game',
  'piece-moves',
  'chess-differences',
  'not-allowed',
  'three-moves',
  'ahead-or-behind',
  'proverbs',
])

/** Sheets whose pictures or lines fit each other never meet in one question. */
const ALIKE = [
  ['knight-tricks', 'forks', 'silver-tricks', 'bishop-tricks', 'rook-tricks'],
  ['gold-tricks', 'mate-with-gold', 'mate-shapes', 'mate-near-castles', 'break-mino'],
  ['save-my-piece', 'is-it-mate', 'piece-values', 'their-threat', 'trade-or-not'],
  ['who-is-faster', 'pawn-tricks', 'promoted-pieces'],
  ['first-ten-moves', 'reading-the-board'],
  ['mino', 'high-mino', 'gold-mino', 'left-mino', 'right-anaguma', 'pocket-shikenbisha', 'castle-chooser'],
  ['anaguma', 'right-anaguma'],
]

const fitBoth = (a: Pair, b: Pair) => ALIKE.some((group) => group.includes(a.id) && group.includes(b.id))

export const pairsOf = (entries: SheetEntry[], opened: Record<string, number>) =>
  entries.filter((entry): entry is Pair => entry.id in opened && !!entry.cover && !NO_PICTURE.has(entry.id))

function shuffled<T>(list: T[]) {
  const mixed = [...list]
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[mixed[i], mixed[j]] = [mixed[j], mixed[i]]
  }
  return mixed
}

/** The other lines come from far away at first, later from the same part of the shelf. */
function linesFor(pair: Pair, at: number, mine: Pair[], all: Pair[]) {
  const near = ({ group }: Pair) => Number((group === pair.group) !== at >= MIXED_FROM)
  const others = (pool: Pair[]) => shuffled(pool.filter((other) => other.id !== pair.id && !fitBoth(pair, other))).sort((a, b) => near(a) - near(b))
  const picked = [...new Set([...others(mine), ...others(all)])].slice(0, LINES - 1)
  return shuffled([pair, ...picked])
}

export function newRound(entries: SheetEntry[], opened: Record<string, number>): Ask[] {
  const mine = pairsOf(entries, opened)
  const all = pairsOf(entries, Object.fromEntries(entries.map(({ id }) => [id, 1])))
  return shuffled(mine)
    .slice(0, ROUND)
    .map((pair, at) => ({ pair, lines: linesFor(pair, at, mine, all) }))
}
