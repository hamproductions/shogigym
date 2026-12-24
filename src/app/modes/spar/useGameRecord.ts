import { useEffect, useRef } from 'react'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { logGame } from '@/app/daily'
import type { PlayOrigin } from '@/app/modes/lesson/finish/playOut'
import type { SmallGame } from '@/app/modes/lesson/finish/smallGames'

const COUNTS_FROM = 6

type Playing = { over: boolean; origin?: PlayOrigin; small?: SmallGame }

export function useGameRecord({ mode, game }: BoardSession, { over, origin, small }: Playing) {
  const inPlay = useRef('')
  useEffect(() => {
    if (mode !== 'spar' || !origin) return
    if (!over) inPlay.current = origin.sfen
    else if (inPlay.current === origin.sfen && (small || game.moves.length >= COUNTS_FROM)) logGame(game.moves.join(' '))
  }, [mode, origin, small, over, game.moves])
}
