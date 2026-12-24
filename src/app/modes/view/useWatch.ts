import { useCallback, useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { InitialPositionSFEN } from 'tsshogi'
import { analyze, engineSupported, useEngineStatus } from '@/utils/engine'
import { applyUsi, colorSide, enginePositionIssue, otherSide } from '@/utils/shogi'
import { STRENGTH, useSettings, type AiStrength } from '@/appearance/settings'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Load } from '@/app/hooks/useModeSwitch'
import type { Game } from '@/app/types'
import { openingMove } from '@/features/opponents/openingMove'
import { aiStrategyId, resolveAiStrategy } from '@/utils/book'
import { afterLanding } from '@/utils/landings'
import { chooseOpponentMove } from '@/utils/opponentMove'
import { repetitionOf } from '@/utils/repetition'

export function useWatch(session: BoardSession, load: Load, reviewReady: boolean, tossing: boolean) {
  const { t } = useTranslation()
  const settings = useSettings()
  const { epoch } = useEngineStatus()
  const { mode, game, sfen, position, gameOver, atEnd, preview, playing, play, ai, setPlaying } = session
  const [bots, setBots] = useState<[AiStrength, AiStrength]>([settings.opponent, settings.opponent])
  const [strategies, setStrategies] = useState<[string, string]>([aiStrategyId(settings.aiStrategy), aiStrategyId(settings.aiStrategy)])
  const [activeStrategies, setActiveStrategies] = useState<[string, string]>(['', ''])
  const [started, setStarted] = useState(false)
  useEffect(() => {
    if (mode === 'view' && game.moves.length === 0) setStarted(false)
  }, [mode, game])
  const [firstBot, setFirstBot] = useState<'sente' | 'gote'>('sente')
  const strength = bots[session.toMove === firstBot ? 0 : 1]
  const strategy = activeStrategies[session.toMove === firstBot ? 0 : 1]
  const start = useCallback(
    (side: 'sente' | 'gote') => {
      setFirstBot(side)
      setActiveStrategies([resolveAiStrategy(strategies[0], side), resolveAiStrategy(strategies[1], otherSide(side))])
      setStarted(true)
      setPlaying(true)
    },
    [setPlaying, strategies],
  )
  const [state, setState] = useState<{ game: Game; ending?: string; error?: string; winner?: 'sente' | 'gote' } | null>(null)
  useEffect(() => {
    if (mode === 'view') setState((current) => (current?.error ? { ...current, error: undefined } : current))
  }, [mode, epoch])
  const repetition = useMemo(() => {
    if (mode !== 'view') return null
    const repeated = repetitionOf(game.start, game.moves)
    if (!repeated) return null
    return repeated.checkedBy ? t('watch.perpetualCheck', { side: t(`common.${otherSide(repeated.checkedBy)}`) }) : t('watch.repetition')
  }, [mode, game, t])
  const ending = state?.game === game ? state.ending : undefined
  const error = state?.game === game ? state.error : undefined
  const result = repetition ?? ending ?? (gameOver ? t('app.checkmateWon', { winner: t(`common.${otherSide(colorSide(position.color))}`) }) : null)
  const canPlay = started && !tossing && (!atEnd || !result)
  const running = mode === 'view' && playing && canPlay && !error && (!atEnd || !!preview || ai)

  useEffect(() => {
    if (mode === 'view' && result && atEnd && !preview) setPlaying(false)
  }, [mode, result, atEnd, preview, setPlaying])

  useEffect(() => {
    if (!running || !atEnd || preview || session.visualMoving || (game.moves.length > 0 && !reviewReady)) return
    let cancelled = false
    let stop: (() => void) | undefined
    const level = STRENGTH[strength]
    const command = `position sfen ${game.start}${game.moves.length ? ` moves ${game.moves.join(' ')}` : ''}`
    const analysis = (async () => {
      const planned = strategy
        ? await openingMove({
            strategy,
            sfen,
            history: game.moves,
            bookPlies: level.bookPlies,
            planned: game.start === InitialPositionSFEN.STANDARD,
            evaluate: (at, movetime) => analyze(`position sfen ${at}`, { multipv: 1, movetime, purpose: 'playing' }),
          })
        : undefined
      if (cancelled) return { bestmove: '', candidates: [] }
      return planned
        ? { bestmove: planned.usi, candidates: [] }
        : analyze(command, { multipv: level.pickFrom, movetime: level.movetime, book: !!strategy, purpose: 'playing' })
    })()
    analysis
      .then((analysis) => {
        if (cancelled) return
        if (analysis.bestmove === 'resign' || analysis.bestmove === 'win') {
          const winner = analysis.bestmove === 'win' ? session.toMove : otherSide(session.toMove)
          setState({ game, winner, ending: t(analysis.bestmove === 'win' ? 'watch.declaration' : 'watch.resigned', { side: t(`common.${winner}`) }) })
          return
        }
        const usi = analysis.candidates.length
          ? chooseOpponentMove({ sfen, strength, maxLoss: level.maxLoss, analysis, history: game.moves })
          : analysis.bestmove
        if (!usi || !applyUsi(sfen, usi)) throw new Error(t('watch.invalidMove'))
        stop = afterLanding(900, () => {
          if (!cancelled) play(usi)
        })
      })
      .catch((cause: unknown) => {
        if (cancelled) return
        console.warn('watched game stopped', cause)
        const wrongMove = t('watch.invalidMove')
        setState({ game, error: cause instanceof Error && cause.message === wrongMove ? wrongMove : t('robust.engine.failed') })
      })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [running, atEnd, preview, reviewReady, game, sfen, strength, strategy, epoch, play, session.toMove, session.visualMoving, t])

  const toggle = () => {
    if (!canPlay) return
    if (error) setState((current) => (current ? { ...current, error: undefined } : null))
    session.setPlaying(error ? true : !playing)
  }

  return {
    running,
    canPlay,
    started,
    result,
    winner: state?.game === game ? state.winner : undefined,
    won: !!result && result !== t('watch.repetition'),
    toggle,
    bots,
    strategies,
    setStrategy: (index: number, value: string) =>
      setStrategies((current) => current.map((strategy, i) => (i === index ? value : strategy)) as [string, string]),
    setBot: (index: number, value: AiStrength) => setBots((current) => current.map((bot, i) => (i === index ? value : bot)) as [AiStrength, AiStrength]),
    start,
    side: (index: number) => (started ? (index === 0 ? firstBot : otherSide(firstBot)) : null),
    name: (index: number) => t(index === 0 ? 'watch.kamite' : 'watch.shimote'),
    bot: (side: 'sente' | 'gote') => t(side === firstBot ? 'watch.kamite' : 'watch.shimote'),
    restart: () => {
      setState(null)
      load(game.start, 'sente', 'view', null)
    },
    title: t('watch.title'),
    instruction: () =>
      !ai
        ? t(!engineSupported() ? 'robust.engine.unsupported' : `engine.positionUnavailable.${enginePositionIssue(sfen) ?? 'invalid'}`)
        : (error ?? result ?? (tossing ? t('watch.tossing') : running ? t('watch.playing') : t('watch.paused'))),
  }
}

export type Watch = ReturnType<typeof useWatch>
