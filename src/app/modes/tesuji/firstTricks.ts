import type { Text } from '@/data/strategies'
import type { SheetBoard } from '@/features/sheets/types'

export type TrickItem = { id: string; sfen: string; answer: string; also?: string[]; marks?: string[]; gain: Text }
export type TrickPicture = Omit<TrickItem, 'id'> & { crop: NonNullable<SheetBoard['crop']> }
export type Trick = {
  id: string
  tesuji?: string
  name: Text
  ask: Text
  short: Text
  idea: Text
  picture: TrickPicture
  tiny: TrickItem[]
  full: TrickItem[]
}

let tricks: Trick[] = []
let tricksLoad: Promise<Trick[]> | null = null

export function loadTricks() {
  if (!tricksLoad) {
    tricksLoad = import('@/data/tesuji-first.json').then((module) => (tricks = module.default as unknown as Trick[]))
    tricksLoad.catch(() => (tricksLoad = null))
  }
  return tricksLoad
}

export const allTricks = () => tricks

export const itemsOf = (trick: Trick) => [...trick.tiny, ...trick.full]
