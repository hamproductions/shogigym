import { useEffect } from 'react'
import { Square } from 'tsshogi'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import { positionOf, sideColor } from '@/utils/shogi'
import { defenderMove } from './problems'
import { isWatching, type TsumeState } from './state'

const STEP = 1100

type Moves = { paused: boolean; takeBack: () => void; stepped: (cursor: number) => void }

export function useTsumeBoard(session: BoardSession, tsume: TsumeState | null, { paused, takeBack, stepped }: Moves) {
  const { mode, atEnd, cursor, toMove, userSide, game, sfens, liveSfen, play, selection, setSelection, peekFrom } = session
  const active = mode === 'tsume' ? tsume : null

  useEffect(() => {
    if (paused || active?.status !== 'playing' || !atEnd || cursor === 0 || toMove === userSide) return
    let cancelled = false
    const timer = setTimeout(async () => {
      const usi = await defenderMove(active.problem, game.moves, liveSfen, active.onBook)
      if (!cancelled) play(usi)
    }, 200)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [active, paused, atEnd, cursor, toMove, userSide, game.moves, liveSfen, play])

  const step = useLatest(stepped)
  const watching = isWatching(active, cursor) && !atEnd
  useEffect(() => {
    if (!watching) return
    const timer = setTimeout(() => step.current(cursor + 1), STEP)
    return () => clearTimeout(timer)
  }, [watching, cursor, step])

  const touched = active?.status === 'wrong' && !!(selection || peekFrom)
  const back = useLatest(() => {
    const from = selection?.from
    const start = sfens[active?.before?.ply ?? 0]
    if (from instanceof Square && positionOf(start).board.at(from)?.color !== sideColor(userSide)) setSelection(null)
    session.setPeekFrom(null)
    takeBack()
  })
  useEffect(() => {
    if (touched) back.current()
  }, [touched, back])
}
