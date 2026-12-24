import type { Side } from '@/utils/shogi'
import type { useGameClock } from './useGameClock'

export type MoveKind = { book: boolean; sharp: boolean }

const between = (low: number, high: number) => low + Math.random() * (high - low)

export const quickPace = () => between(450, 900)

export function paceOn({ spec, remaining }: ReturnType<typeof useGameClock>, side: Side, { book, sharp }: MoveKind) {
  const { main, byoyomi, increment } = spec
  if (main + byoyomi === 0) return between(900, 2000)
  const left = remaining(side)
  const mainLeft = Math.max(0, left - byoyomi * 1000)
  const think = book
    ? between(1000, 3000)
    : (Math.min(mainLeft / 40, 6000) + (mainLeft > 0 ? 0 : Math.min(byoyomi * 300, 8000)) + increment * 1000) * between(0.7, 1.3) * (sharp ? 1.5 : 1)
  return Math.max(0, Math.min(think, left - 2000))
}
