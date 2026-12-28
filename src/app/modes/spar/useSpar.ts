import { useEffect, useId, useMemo, useState, type MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { InitialPositionSFEN } from 'tsshogi'
import { opponentAt, rivalOf } from '@/data/opponents'
import { focusBoard } from '@/features/board-keys/BoardKeys'
import { isRivalStart } from '@/features/opponents/handicap'
import { colorSide, hasLegalMove, otherSide, positionOf, type Side } from '@/utils/shogi'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Mistakes } from '@/app/hooks/useMistake'
import type { CoachReview } from '@/app/hooks/useMoveReview'
import type { Load, Snapshot } from '@/app/hooks/useModeSwitch'
import { isBad } from '@/utils/mistake'
import { exchangeLesson, type ExchangeLesson } from '@/utils/coach/exchangeLesson'
import { sideMark } from '@/utils/notation'
import { removeBranch } from '@/app/tree'
import type { Confirm, Level, Tab } from '@/app/types'
import { TIME_CONTROLS, type SparGame } from '@/appearance/settings'
import { gameSummary } from '@/app/modes/lesson/finish/gameSummary'
import { EASIEST, smallOrigin, type PlayOrigin, type PlayOut } from '@/app/modes/lesson/finish/playOut'
import { smallGameAt, type SmallGame } from '@/app/modes/lesson/finish/smallGames'
import { useSmallGame } from '@/features/small-games/useSmallGame'
import { resolveAiStrategy } from '@/utils/book'
import { say } from '@/utils/voice'
import { configOf, gameFromSettings, unfinishedGame, type SparConfig } from './game'
import { inviteToSmallGames, sparInstruction } from './instruction'
import { lessonReturn, type LessonLinks } from './lessonReturn'
import { paceOn, quickPace, type MoveKind } from './pace'
import { nextRival } from './nextRival'
import { outcomeOf, resultOf, turnWords } from './outcome'
import { useGameRecord } from './useGameRecord'
import { useGameClock } from './useGameClock'
import { useGameReviews } from './useGameReviews'
import { repetitionOf } from '@/utils/repetition'

export type AiEnd = 'resign' | 'declare'

const REOPENED = 'reopened'

export type GamePreset = Partial<SparGame> & { rival?: string }

type SparDeps = {
  load: Load
  setTab: (tab: Tab) => void
  coach: CoachReview
  mistakes: Mistakes
  setNudge: (text: string | null) => void
  setConfirm: (confirm: Confirm) => void
  forgetReply: () => void
  openInAnalyze: (title: string) => void
  preserveAnalysis: () => boolean
  paused?: boolean
  keepSide?: boolean
  onOpenAnalyze?: () => void
  onRematch?: (side: Side, drawn: boolean, game: SparConfig) => void
  showBoard?: () => void
} & LessonLinks

export function useSpar(
  session: BoardSession,
  {
    load,
    setTab,
    coach,
    mistakes,
    setNudge,
    setConfirm,
    forgetReply,
    openInAnalyze,
    preserveAnalysis,
    paused = false,
    keepSide = false,
    onOpenAnalyze,
    onRematch,
    slots,
    onBackToLesson,
    onResumeGame,
    lessonAfter,
    showBoard,
  }: SparDeps,
) {
  const { t, i18n } = useTranslation()
  const { mode, game, sfens, cursor, userSide, opponentMoving } = session
  const [resigned, setResigned] = useState(false)
  const [aiStopped, setAiEnded] = useState<AiEnd | null>(null)
  const resultId = useId()
  const [endHidden, setEndHidden] = useState('')
  const [newGame, setNewGame] = useState<{ preset: GamePreset } | null>(null)
  const [furigomaBanner, setFurigomaBanner] = useState<string | null>(null)
  const [config, setConfig] = useState<SparConfig>(gameFromSettings)
  const { origin } = config
  const { small, ownRules, winner, taken, take } = useSmallGame(session, origin)
  const aiEnded = small && small.kind !== 'battle' ? winner && (winner === userSide ? 'resign' : 'declare') : aiStopped
  const [coachHidden, setCoachHidden] = useState(false)
  const [drawn, setDrawn] = useState(false)
  const end = useMemo(() => positionOf(sfens[sfens.length - 1]), [sfens])
  const mated = !hasLegalMove(end)
  const repetition = useMemo(() => (mode === 'spar' ? repetitionOf(game.start, game.moves) : null), [mode, game.start, game.moves])
  const repeated: 'draw' | 'win' | 'loss' | null =
    !repetition || mated ? null : !repetition.checkedBy ? 'draw' : repetition.checkedBy === userSide ? 'loss' : 'win'
  const liveTurn = colorSide(end.color)
  const clock = useGameClock({
    enabled: mode === 'spar',
    toMove: liveTurn,
    ticking: opponentMoving ? otherSide(userSide) : liveTurn,
    moveCount: game.moves.length,
    stopped: paused || resigned || !!aiEnded || !!repeated || mated,
    userSide,
    timeControl: config.timeControl,
  })
  const over = resigned || !!aiEnded || !!clock.flagged || !!repeated || mated
  const ending = { mated, turn: liveTurn, userSide, repeated, aiEnded, resigned, flagged: clock.flagged }
  const outcome = outcomeOf(ending)
  const unjudged = ownRules || repeated === 'loss' || (!!small && !!repeated)
  const assist = !unjudged && (over ? !coachHidden : config.coach === 'live')
  const replaying = mode === 'spar' && !over && session.atEnd && !session.preview && config.replayPly === cursor + 1
  const { review, reviewAt } = coach

  useGameRecord(session, { over, origin, small })
  useEffect(() => setEndHidden(''), [game])

  const { aiStrategy, opening } = config
  useEffect(() => {
    if (mode === 'spar' && opening === undefined) setConfig((now) => ({ ...now, opening: resolveAiStrategy(aiStrategy, otherSide(userSide)) }))
  }, [mode, config, opening, aiStrategy, userSide])

  useGameReviews(session, { coach, ownRules, assist: assist && !replaying, setNudge })

  const lastUserMove = (() => {
    for (let i = game.moves.length - 1; i >= 0; i--) if (sfens[i] && colorSide(positionOf(sfens[i]).color) === userSide) return i
    return -1
  })()

  const erred =
    mode === 'spar' && assist && !over && !replaying && !!review && reviewAt > 0 && cursor >= reviewAt && reviewAt === lastUserMove + 1 && isBad(review.label)
  const live = mode === 'spar' && assist && session.ai && session.atEnd && !session.preview && !session.trial && !small && !over && !paused && !newGame
  const answered = live && erred && session.userTurn
  const exchange = useMemo(() => (answered && review ? exchangeLesson(sfens, game.moves, review) : null), [answered, sfens, game.moves, review])
  const [retry, setRetry] = useState<{ sfen: string; ply: number; lesson: ExchangeLesson } | null>(null)
  const sameTurn = retry && live && retry.sfen === session.sfen && retry.ply === cursor && !session.selection
  if (retry && !sameTurn) setRetry(null)
  if (mode === 'spar' && config.replayPly !== undefined && config.replayPly !== game.moves.length + 1) setConfig({ ...config, replayPly: undefined })

  const returnTo = (ply: number) => {
    forgetReply()
    session.setPlaying(false)
    session.setSelection(null)
    mistakes.setMistake(null)
    session.setTree((tr) => removeBranch(tr, game.moves.slice(0, ply + 1)))
    session.truncate(ply)
  }

  const reopen = (replayPly?: number) => {
    setConfig((current) => ({ ...current, gameId: undefined, begun: true, replayPly }))
    setResigned(false)
    setAiEnded(null)
    setEndHidden('')
    setCoachHidden(false)
    clock.reset()
  }

  const takeBack = () => {
    if (lastUserMove < 0) return
    session.exitPreview()
    returnTo(lastUserMove)
    if (over) reopen()
    setRetry(exchange ? { sfen: sfens[lastUserMove], ply: lastUserMove, lesson: exchange } : null)
    setNudge(exchange ? null : t('app.takeBackYourLastMove'))
  }

  const focusResult = (event: MouseEvent) => {
    if (event.detail === 0) requestAnimationFrame(() => document.getElementById(resultId)?.focus())
  }

  const seeTurn = (ply: number, event: MouseEvent) => {
    session.exitPreview()
    session.setSelection(null)
    session.setCursor(ply - 1)
    focusResult(event)
  }

  const retryFrom = (ply: number, event: MouseEvent) => {
    session.exitPreview()
    returnTo(ply - 1)
    reopen(ply)
    setTab('coach')
    setNudge(outcome === 'won' || config.coach === 'live' ? null : t('finish.game.findBetter'))
    if (event.detail === 0) requestAnimationFrame(focusBoard)
  }

  const begin = (start: string, side: Side, next: SparConfig) => {
    forgetReply()
    load(start, side, 'spar', null)
    setConfig({ ...next, begun: true, opening: undefined, gameId: undefined, replayPly: undefined })
  }

  const startNew = (side: Side, next = gameFromSettings()) => begin(InitialPositionSFEN.STANDARD, side, { ...next, origin: undefined, parked: config.parked })

  const startFrom = (from: PlayOrigin, { opponent, rival, parked }: Pick<SparConfig, 'opponent' | 'rival' | 'parked'>) => {
    begin(from.sfen, from.side, { opponent, rival, parked, timeControl: 'none', aiStrategy: from.aiStrategy ?? '', coach: 'live', origin: from })
    setTab('coach')
    say('よろしくお願いします', true)
  }

  const playOut: PlayOut = (from, opponent, rival) => {
    const usual = isRivalStart(from.sfen) || smallGameAt(from.sfen) ? opponentAt(opponent).id : undefined
    startFrom(from, { opponent, rival: rival ?? usual, parked: unfinishedGame(slots.current('spar')) })
  }

  const playSmall = (game: SmallGame) => {
    setNewGame(null)
    showBoard?.()
    playOut(smallOrigin(game, small && origin), EASIEST)
  }

  const exercise = !!small && small.kind !== 'battle'
  const replaceGame = (run: () => void) =>
    mode === 'spar' && lastUserMove >= 0 && !over && !exercise ? setConfirm({ text: t('newGame.endCurrent'), run }) : run()

  const reviewGame = () => {
    const { moves, start } = game
    const worst = gameSummary(game, userSide).worst?.ply ?? 0
    const run = () => {
      if (!preserveAnalysis()) return
      load(start, userSide, 'analyze', null)
      session.setGame({ start, moves })
      session.setCursor(worst)
      openInAnalyze(t('app.yourGameVsTheAi'))
      setTab('report')
      onOpenAnalyze?.()
    }
    run()
  }

  const pace = (move: MoveKind) => (small ? quickPace() : paceOn(clock, otherSide(userSide), move))

  const instruction = () => sparInstruction({ session, origin, small, smallWinner: winner, taken, aiEnded, resigned, flagged: clock.flagged, repeated })

  return {
    resigned,
    over,
    outcome,
    result: mode === 'spar' && game.moves.length > 0 ? resultOf(ending) : null,
    turnWords: () => (paused ? null : turnWords(session, outcome)),
    aiEnded,
    endByAi: setAiEnded,
    aiThinking: mode === 'spar' && !over && !paused && (opponentMoving || liveTurn !== userSide),
    pace,
    confirmResign: () => setConfirm({ text: t('app.resignThisGameYouCan'), run: () => setResigned(true), yes: t('app.resign2'), no: t('app.keepPlaying') }),
    flagged: clock.flagged,
    repeated,
    clockState: clock.state,
    halted: paused || resigned || !!aiEnded || !!repeated || (mode === 'spar' && !!clock.flagged),
    clockFace: clock.face,
    endHidden,
    setEndHidden,
    resultId,
    showEnd: (event: MouseEvent) => {
      session.exitPreview()
      session.setCursor(game.moves.length)
      setEndHidden(REOPENED)
      focusResult(event)
    },
    reopened: endHidden === REOPENED,
    nextRival: () => (outcome === 'won' && game.start === InitialPositionSFEN.STANDARD ? nextRival(rivalOf(config)) : undefined),
    newGameOpen: !!newGame,
    newGamePreset: newGame?.preset,
    setNewGameOpen: (open: boolean, preset: GamePreset = {}) => setNewGame(open ? { preset } : null),
    openNewGame: () => setNewGame({ preset: {} }),
    replaceGame,
    startNew,
    config,
    setConfig,
    restore: (back: Snapshot) => {
      const known = configOf(back)
      setConfig(known)
      if (back.clock) clock.restore(back.clock, known.timeControl)
      setResigned(!!back.resigned)
      setAiEnded(back.aiEnded ?? null)
    },
    assist,
    toggleCoach: () => (over ? setCoachHidden((h) => !h) : setConfig((c) => ({ ...c, coach: c.coach === 'live' ? 'after' : 'live' }))),
    lastUserMove,
    erred,
    live,
    exchange,
    replaying,
    retry: sameTurn ? retry.lesson : null,
    takeBack,
    reviewGame,
    summary: () => (mode === 'spar' && !ownRules ? gameSummary(game, userSide) : null),
    setDrawn,
    origin,
    small,
    ownRules,
    unjudged,
    rival: rivalOf(config),
    smallWinner: winner,
    taken,
    take,
    playOut,
    playSmall,
    retryFrom,
    seeTurn,
    ...lessonReturn(config, { slots, onBackToLesson, onResumeGame, lessonAfter }),
    rematch: () => {
      if (origin) return replaceGame(() => startFrom(origin, config))
      const next = drawn || keepSide ? userSide : otherSide(userSide)
      onRematch?.(next, drawn, config)
      if (next !== userSide) setNudge(t(`playing.swapped.${next}`))
    },
    title: small
      ? small.name[i18n.language === 'ja' ? 'ja' : 'en']
      : origin
        ? origin.goal === 'first' && !origin.courseId
          ? origin.title[i18n.language === 'ja' ? 'ja' : 'en']
          : t(`finish.goal.${origin.goal}`)
        : config.timeControl === 'none' || !game.moves.length
          ? t('app.vsAi', { side: sideMark(userSide) })
          : `${t('app.vsAi', { side: sideMark(userSide) })} · ${TIME_CONTROLS[config.timeControl].label}`,
    furigomaBanner,
    setFurigomaBanner,
    clearFurigomaBanner: () => setFurigomaBanner(null),
    instruction,
    phoneTask: (openPanel: () => void, level: Level) =>
      small ? { text: instruction() } : level === 'new' && !game.moves.length && !origin ? inviteToSmallGames(openPanel) : null,
    reset: () => {
      reopen()
      setFurigomaBanner(null)
      setConfig(gameFromSettings())
    },
  }
}

export type Spar = ReturnType<typeof useSpar>
