import { Square } from 'tsshogi'
import type { SourceMarks } from '@/app/hooks/useBoardSession'
import type { Side } from '@/utils/shogi'

const CAMP = 3
const SHINE = { color: 0xf0b429, opacity: 0.36 }

export const campMarks = (sfen: string, side: Side): SourceMarks => ({
  at: sfen.split(' ')[0],
  arrows: [],
  heat: Square.all.filter(({ rank }) => (side === 'sente' ? rank : 10 - rank) <= CAMP).map((square) => ({ square, ...SHINE })),
})
