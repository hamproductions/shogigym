import { useCallback, useEffect, useRef } from 'react'
import { applyUsi } from '@/utils/shogi'
import { mainBranch, strip } from '@/utils/book'
import { afterLanding } from '@/utils/landings'
import type { BoardSession } from './useBoardSession'

const REST_MS = 200

export function useMovePlayback(playing: boolean, ready: boolean, available: boolean, step: () => void, stop: () => void, cursor: number) {
  const lastStep = useRef<number | null>(null)
  useEffect(() => {
    if (!playing) {
      lastStep.current = null
      return
    }
    if (!ready) return
    if (!available) {
      stop()
      return
    }
    return afterLanding(
      lastStep.current === null ? 0 : Math.max(0, 1100 - (performance.now() - lastStep.current)),
      () => {
        lastStep.current = performance.now()
        step()
      },
      REST_MS,
    )
  }, [playing, ready, available, step, stop, cursor])
}

export function useAutoplay(
  { mode, preview, setPreview, cursor, setCursor, game, nodes, sfen, ai, playing, setPlaying, play, gameOver, visualMoving }: BoardSession,
  bestMove: string | undefined,
  pauseAt?: number,
) {
  const candidate = preview
    ? preview.moves[preview.step]
    : cursor < game.moves.length
      ? game.moves[cursor]
      : gameOver
        ? undefined
        : (mainBranch(nodes?.get(strip(sfen)))?.usi ?? (ai && bestMove !== 'resign' && bestMove !== 'win' ? bestMove : undefined))
  const upcoming = candidate && applyUsi(sfen, candidate) ? candidate : undefined
  const step = useCallback(() => {
    if (!upcoming) return
    if (preview) {
      setPreview({ ...preview, step: preview.step + 1 })
      if (preview.step + 1 === pauseAt) setPlaying(false)
    } else if (cursor < game.moves.length) setCursor(cursor + 1)
    else play(upcoming)
  }, [upcoming, preview, setPreview, pauseAt, setPlaying, cursor, game.moves.length, setCursor, play])
  const stop = useCallback(() => setPlaying(false), [setPlaying])
  useMovePlayback(playing, !visualMoving && (mode !== 'view' || !!preview || cursor < game.moves.length), !!upcoming, step, stop, cursor)
  return mode === 'view' ? undefined : upcoming
}
