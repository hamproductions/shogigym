import type { Label } from '@/utils/analysis'
import { isBad } from '@/utils/mistake'
import { applyUsi, colorSide, positionOf, type Side } from '@/utils/shogi'
import { cachedReview } from '@/app/memory'
import type { Game } from '@/app/types'

export function gameSummary({ start, moves }: Game, userSide: Side) {
  let at = start
  let own = 0
  let reviewed = 0
  let bad = 0
  let firstBad: { ply: number; sfen: string; usi: string; label: Label } | null = null
  for (let i = 0; i < moves.length; i++) {
    const yours = colorSide(positionOf(at).color) === userSide
    const label = yours ? cachedReview(at, moves[i])?.label : undefined
    if (yours) own++
    if (label) reviewed++
    if (label && isBad(label)) {
      bad++
      firstBad ??= { ply: i + 1, sfen: at, usi: moves[i], label }
    }
    at = applyUsi(at, moves[i]) ?? at
  }
  return { moves: moves.length, own, reviewed, bad, firstBad }
}

export type GameSummary = ReturnType<typeof gameSummary>
