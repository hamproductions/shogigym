import { useMemo } from 'react'
import { Square } from 'tsshogi'
import { usePlanBoard } from '@/app/modes/lesson/usePlanBoard'
import type { SheetBoard } from './types'

const GOOD = { color: 0x4f8a2a, opacity: 0.45 }
const BAD = { color: 0xc4442a, opacity: 0.45, label: '✕', badge: '#c4442a' }

const tint = <Look extends object>(squares: string[] | undefined, look: Look) =>
  (squares ?? []).flatMap((usi) => {
    const square = Square.newByUSI(usi)
    return square ? [{ square, ...look }] : []
  })

/** Puts a sheet picture with all its marks on the big board while the caller is mounted. */
export function useSheetBoard(board: SheetBoard) {
  const place = useMemo(() => ({ sfen: board.sfen, side: board.flip ? ('gote' as const) : ('sente' as const) }), [board])
  const yours = useMemo(() => board.arrows ?? (board.answer ? [board.answer] : undefined), [board])
  const heat = useMemo(() => [...tint(board.dots, GOOD), ...tint(board.good, { ...GOOD, label: '○', badge: '#4f8a2a' }), ...tint(board.bad, BAD)], [board])
  usePlanBoard(place, board.theirs, yours, heat)
}
