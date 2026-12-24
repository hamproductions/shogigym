import { Square } from 'tsshogi'
import type { SourceMarks } from '@/app/hooks/useBoardSession'
import type { Sign, SignId } from './signs'

const RED = 0xd2402a
const GOLD = 0xf0b429
const BLUE = 0x4aa3d9
const ARROW = '#d2402a'
const LOOK: Record<SignId, { color: number; opacity: number }> = {
  check: { color: RED, opacity: 0.45 },
  mate: { color: GOLD, opacity: 0.8 },
  danger: { color: RED, opacity: 0.45 },
  free: { color: GOLD, opacity: 0.8 },
  sleep: { color: BLUE, opacity: 0.6 },
}

export const signMarks = (sfen: string, { id, found, arrows }: Sign): SourceMarks => ({
  at: sfen.split(' ')[0],
  arrows: arrows.map((usi) => ({ usi, color: ARROW })),
  heat: found.flatMap((usi) => {
    const square = Square.newByUSI(usi)
    return square ? [{ square, ...LOOK[id] }] : []
  }),
})
