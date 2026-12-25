import type { Text } from '@/data/strategies'
import type { SheetBoard } from '@/features/sheets/types'
import { loadSeats } from '@/features/switch-seats/seats'

export type TrickItem = { id: string; sfen: string; answer: string; also?: string[]; marks?: string[]; gain: Text }
export type TrickPicture = Omit<TrickItem, 'id'> & { crop: NonNullable<SheetBoard['crop']> }
export type Trick = {
  id: string
  tesuji?: string
  name: Text
  ask: Text
  short: Text
  idea: Text
  /** One line for the card that is collected. */
  keep: Text
  /** Asks for the squares to tap before the first two moves. */
  aim?: Text
  picture: TrickPicture
  tiny: TrickItem[]
  full: TrickItem[]
}

/** One enemy piece can be taken with the first move of `line`; the rest of the line is the swap that follows. */
export type SwapItem = { id: string; sfen: string; take: boolean; line: string[] }
/** A small board on which the trick called `trick` does not work; `answer` is the move that looks like it. */
export type QuietItem = { id: string; trick: string; sfen: string; answer: string }

let tricks: Trick[] = []
let swaps: SwapItem[] = []
let quiet: QuietItem[] = []
let tricksLoad: Promise<Trick[]> | null = null

export function loadTricks() {
  if (!tricksLoad) {
    const seats = loadSeats().catch((error) => console.warn('switched seats not loaded', error))
    tricksLoad = Promise.all([import('@/data/tesuji-first.json'), import('@/data/tesuji-take.json'), import('@/data/tesuji-quiet.json'), seats]).then(
      ([first, take, still]) => {
        swaps = take.default
        quiet = still.default
        return (tricks = first.default as unknown as Trick[])
      },
    )
    tricksLoad.catch(() => (tricksLoad = null))
  }
  return tricksLoad
}

export const allTricks = () => tricks
export const allSwaps = () => swaps
export const allQuiet = () => quiet

export const itemsOf = (trick: Trick) => [...trick.tiny, ...trick.full]
