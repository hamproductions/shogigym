import { useSyncExternalStore } from 'react'
import { provenTesuji } from '@/utils/coach/ideas'
import type { MoveReview } from '@/utils/analysis'
import { isWeak } from '@/utils/mistake'
import { mistakeId, type Mistake } from '@/utils/mistakes'
import { sharedStore } from '@/utils/sharedStore'

/** A known trick that the learner played in a real game. `trick` is its Japanese name, the key of the trick everywhere. */
export type AlbumMove = { id: string; sfen: string; usi: string; trick: string; ply: number; at: number }

const LIMIT = 50
const AGAIN = 'good:'

const usable = ({ moves }: Record<string, unknown>) => ({
  moves: Array.isArray(moves) ? (moves as AlbumMove[]).filter((move) => !!move?.sfen && !!move.usi && !!move.trick) : [],
})

const store = sharedStore('joseki-practice:good-moves:v1', usable)

export const goodMoves = () => store.get().moves

export const useGoodMoves = () => useSyncExternalStore(store.subscribe, goodMoves, goodMoves)

export function keepGoodMove(sfen: string, usi: string, ply: number, review: MoveReview, at = Date.now()) {
  const trick = isWeak(review.label) ? null : provenTesuji(sfen, usi)
  if (!trick) return
  const id = AGAIN + mistakeId({ sfen, played: usi })
  store.change((now) => {
    if (now.moves.some((move) => move.id === id)) return now
    return { moves: [{ id, sfen, usi, trick: trick.ja, ply, at }, ...now.moves].slice(0, LIMIT) }
  })
}

/** The good moves as review cards: the board asks for the same move again. */
export const goodMoveCards = (): Mistake[] =>
  goodMoves().map(({ id, sfen, usi, trick, ply }) => ({
    id,
    sfen,
    played: '',
    best: usi,
    bestPv: [usi],
    label: 'best',
    reasons: [],
    game: '',
    ply,
    trick,
  }))
