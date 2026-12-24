import type { SheetBoard } from '@/features/sheets/types'
import type { Side } from '@/utils/shogi'
import { choicePicture, type Picture } from './picture'

const greenOnly = ({ theirs: _theirs, bad: _bad, ...board }: SheetBoard): SheetBoard => board

/** A position with one good move as the green arrow. */
export function movePicture(sfen: string, usi: string, side: Side): Picture {
  const picture = choicePicture(sfen, usi, usi, side)
  return { ...picture, theirs: [], small: greenOnly(picture.small), whole: greenOnly(picture.whole) }
}
