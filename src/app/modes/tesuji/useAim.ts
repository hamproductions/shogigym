import { useLayoutEffect } from 'react'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import type { TesujiState } from './state'

/** While the learner looks for the targets, a tap on the board names a square instead of picking up a piece. */
export function useAim({ mode, liveSfen, setTrial }: BoardSession, drill: TesujiState | null, tapped: (square: string) => void) {
  const aiming = mode === 'tesuji' && drill?.status === 'aiming' && drill.item.sfen === liveSfen
  const tap = useLatest(tapped)
  useLayoutEffect(() => {
    if (!aiming) return
    setTrial({
      base: liveSfen,
      sfens: [liveSfen],
      moves: [],
      onSquare: (square, from) => {
        if (from === undefined) tap.current(square.usi)
      },
    })
    return () => setTrial(null)
  }, [aiming, liveSfen, setTrial, tap])
}
