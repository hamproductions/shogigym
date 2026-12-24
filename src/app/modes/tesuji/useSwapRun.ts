import { useEffect } from 'react'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import { afterLanding } from '@/utils/landings'
import type { TesujiState } from './state'

const FIRST_MS = 200
const NEXT_MS = 950
const REST_MS = 200

/** Plays the captures on one square, one after the other, then reports the end. */
export function useSwapRun({ mode, game, atEnd, play }: BoardSession, drill: TesujiState | null, finished: () => void) {
  const line = drill?.item.line
  const played = game.moves.length
  const running = mode === 'tesuji' && drill?.status === 'running' && game.start === drill.item.sfen && atEnd
  const step = useLatest(() => {
    const usi = line?.[played]
    if (usi) play(usi)
    else finished()
  })
  useEffect(() => {
    if (!running) return
    return afterLanding(played ? NEXT_MS : FIRST_MS, () => step.current(), REST_MS)
  }, [running, played, step])
}
