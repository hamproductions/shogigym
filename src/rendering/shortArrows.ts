import { Square, type ImmutablePosition } from 'tsshogi'
import type { BoardArrow } from './board3d/types'

export type ShortArrow = { from: Square; to: Square; color: string }

/** Arrows of one step onto a piece hide under the two pieces, so the renderers colour their squares as well. */
export function shortArrows(arrows: BoardArrow[], position: ImmutablePosition): ShortArrow[] {
  return arrows.flatMap(({ usi, color, dashed, label }) => {
    const from = Square.newByUSI(usi.slice(0, 2))
    const to = Square.newByUSI(usi.slice(2, 4))
    if (dashed || label || !from || !to || !position.board.at(to)) return []
    const steps = Math.max(Math.abs(from.file - to.file), Math.abs(from.rank - to.rank))
    return steps > 1 ? [] : [{ from, to, color }]
  })
}
