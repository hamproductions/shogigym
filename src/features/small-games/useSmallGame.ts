import { useEffect, useMemo } from 'react'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { PlayOrigin } from '@/app/modes/lesson/finish/playOut'
import { hasOwnRules, smallGameAt } from '@/app/modes/lesson/finish/smallGames'
import { campMarks } from './camp'
import { takenBy, winnerOf } from './outcome'

export function useSmallGame({ mode, game, sfens, sfen, userSide, setSourceMarks, cursor, preview, previewSfens }: BoardSession, origin?: PlayOrigin) {
  const small = origin && origin.goal !== 'first' && game.start === origin.sfen ? smallGameAt(origin.sfen) : undefined
  const racing = small?.kind === 'race'
  const ownRules = !!small && hasOwnRules(small.picture.sfen)
  const take = mode === 'analyze' ? smallGameAt(game.start)?.take : small?.take
  const final = useMemo(() => (take ? takenBy(game.moves, sfens, take) : { yours: [], theirs: [] }), [take, game.moves, sfens])
  const winner = useMemo(() => (small ? winnerOf(small, game.moves, sfens, final, userSide) : null), [small, game.moves, sfens, final, userSide])
  const taken = useMemo(() => {
    if (!take || (cursor === game.moves.length && !preview)) return final
    if (!preview || !previewSfens) return takenBy(game.moves.slice(0, cursor), sfens, take)
    const count = Math.min(preview.step, previewSfens.length - 1)
    return takenBy([...game.moves.slice(0, preview.base), ...preview.moves.slice(0, count)], [...sfens.slice(0, preview.base), ...previewSfens], take)
  }, [take, game.moves, sfens, cursor, preview, previewSfens, final])
  const shining = mode === 'spar' && racing && !winner
  useEffect(() => {
    if (!shining) return
    const marks = campMarks(sfen, userSide)
    setSourceMarks(marks)
    return () => setSourceMarks((current) => (current === marks ? null : current))
  }, [shining, sfen, userSide, setSourceMarks])
  return { small, ownRules, winner, taken, take }
}
