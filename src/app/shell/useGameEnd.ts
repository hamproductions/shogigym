import { useEffect, useRef } from 'react'
import { otherTabAhead } from '@/app/hooks/usePersistedSession'
import { say } from '@/utils/voice'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { AppModes } from './useModes'

type GameEnd = { session: BoardSession; modes: AppModes; pendingFurigoma: boolean; watchSetup: boolean }

export function useGameEnd({ session, modes, pendingFurigoma, watchSetup }: GameEnd) {
  const { mode, game, atEnd } = session
  const { spar, watch, analyze, training, restored } = modes
  const { result } = spar
  const seenOpen = useRef(false)
  useEffect(() => {
    if (mode !== 'spar' || !restored) return
    if (!spar.origin?.fromGame && !otherTabAhead()) {
      const gameId = analyze.saveLive(spar.config.gameId, result ?? undefined, seenOpen.current)
      spar.setConfig((config) => (config.gameId === gameId ? config : { ...config, gameId }))
    }
    if (result && seenOpen.current && game.moves.length >= 20) training.gameFinished(game.moves.join(' '))
    seenOpen.current = !result
  }, [mode, restored, game.start, game.moves, result]) // eslint-disable-line react-hooks/exhaustive-deps
  const speechState = useRef({ mode, finished: !!result || !!watch.result, restored })
  useEffect(() => {
    const previous = speechState.current
    speechState.current = { mode, finished: !!result || !!watch.result, restored }
    if (!previous.restored || previous.mode !== mode || previous.finished) return
    if (!(result || (mode === 'view' && watch.won)) || (!result && !atEnd) || !game.moves.length || spar.newGameOpen || pendingFurigoma || watchSetup) return
    if (session.gameOver) return
    return say('ありがとうございました')
  }, [result, mode, watch.result, watch.won, restored, atEnd, game.moves.length, spar.newGameOpen, pendingFurigoma, watchSetup, session.gameOver])
}
