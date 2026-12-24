import { useEffect, useState } from 'react'
import { cachedReview, rememberReview } from '@/app/memory'
import { reviewMove } from '@/utils/analysis'
import { isBookMove } from '@/utils/book'
import { engineSupported } from '@/utils/engine'
import { playerMoves, type GameLike } from '@/utils/learning'
import type { Side } from '@/utils/shogi'

export type Progress = { done: number; total: number }

/** Rates the moves of one side that nobody has rated yet. */
export function useRatings(game: GameLike, side: Side, enabled = true) {
  const [progress, setProgress] = useState<Progress | null>(null)
  const moves = game.moves.join(' ')
  useEffect(() => {
    const todo = playerMoves({ start: game.start, moves: moves ? moves.split(' ') : [] }, side).filter((m) => !cachedReview(m.sfen, m.usi))
    if (!enabled || !todo.length || !engineSupported()) return
    let cancelled = false
    void (async () => {
      for (let i = 0; i < todo.length && !cancelled; i++) {
        setProgress({ done: i, total: todo.length })
        const { sfen, usi } = todo[i]
        try {
          rememberReview(sfen, usi, await reviewMove(sfen, usi, { movetime: 400, inBook: await isBookMove(sfen, usi) }))
        } catch {
          break
        }
      }
      if (!cancelled) setProgress(null)
    })()
    return () => {
      cancelled = true
    }
  }, [game.start, moves, side, enabled])
  return progress
}
