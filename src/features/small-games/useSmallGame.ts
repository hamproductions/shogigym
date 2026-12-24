import { useEffect, useMemo } from 'react'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { PlayOrigin } from '@/app/modes/lesson/finish/playOut'
import { hasOwnRules, smallGameAt } from '@/app/modes/lesson/finish/smallGames'
import { campMarks } from './camp'
import { takenBy, winnerOf } from './outcome'

export function useSmallGame({ mode, game, sfens, sfen, userSide, setSourceMarks }: BoardSession, origin?: PlayOrigin) {
  const small = origin && origin.goal !== 'first' && game.start === origin.sfen ? smallGameAt(origin.sfen) : undefined
  const racing = small?.kind === 'race'
  const ownRules = !!small && hasOwnRules(small.picture.sfen)
  const taken = useMemo(() => (small?.take ? takenBy(game.moves, sfens, small.take) : { yours: [], theirs: [] }), [small, game.moves, sfens])
  const winner = useMemo(() => (small ? winnerOf(small, game.moves, sfens, taken, userSide) : null), [small, game.moves, sfens, taken, userSide])
  const shining = mode === 'spar' && racing && !winner
  useEffect(() => {
    if (!shining) return
    const marks = campMarks(sfen, userSide)
    setSourceMarks(marks)
    return () => setSourceMarks((current) => (current === marks ? null : current))
  }, [shining, sfen, userSide, setSourceMarks])
  return { small, ownRules, winner, taken }
}
