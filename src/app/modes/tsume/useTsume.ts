import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import type { Mistakes } from '@/app/hooks/useMistake'
import type { Load } from '@/app/hooks/useModeSwitch'
import { logPractice } from '@/app/daily'
import { mateToday } from '@/app/path'
import type { Level, Tab } from '@/app/types'
import { playSound } from '@/appearance/settings'
import { afterLanding } from '@/utils/landings'
import { within } from '@/utils/within'
import { exitHint, tsumeMarks } from './boardMarks'
import { hintsLeft, hintStep } from './hints'
import { foundToday, placesOf, ROUND } from './round'
import { groupOf, isFinished, MATE_GROUPS } from './firstMates'
import {
  attackerMove,
  attackerOf,
  dueMates,
  foundMates,
  judgeTsumeMove,
  loadProblems,
  loadTsumeHistory,
  markFoundNow,
  markTsume,
  missedBefore,
  pickProblem,
  problemById,
  recordTsumeAttempt,
  scheduleTsume,
  skipMate,
  type Problem,
  type TsumeResult,
  type TsumeSource,
} from './problems'
import { beforeMiss, isDone, isWatching, newState, type TsumeLength, type TsumeState } from './state'
import { useAwayTime } from './useAwayTime'
import { useTsumeBoard } from './useTsumeBoard'
import { useTsumeKeys } from './useTsumeKeys'
import { tellMissing } from '@/utils/missing'
import { messageOf } from './words'

export type { TsumeLength, TsumeState } from './state'

const PATIENCE = 12000

type Deps = { mistakes: Mistakes; load: Load; setTab: (tab: Tab) => void; level: Level }
export type TsumeTask = { text: string; action?: string; run?: () => void; quiet?: boolean }

export function useTsume(session: BoardSession, { mistakes, load, setTab, level }: Deps) {
  const { t } = useTranslation()
  const { mode, atEnd, cursor, toMove, userSide, game, sfen, sfens, play } = session
  const [tsume, setTsume] = useState<TsumeState | null>(null)
  const [round, setRound] = useState<TsumeResult[]>([])
  const [showEscape, setShowEscape] = useState(false)
  const [history, setHistory] = useState(loadTsumeHistory)
  const [paused, setPaused] = useState(false)
  const [notJudged, setNotJudged] = useState(false)
  const attempt = useRef(0)
  const playLatest = useLatest(play)
  const modeNow = useLatest(mode)
  const on = mode === 'tsume'
  useEffect(() => {
    if (!on) attempt.current++
  }, [on])

  const finish = ({ problem, recorded, pausedAt, startedAt }: TsumeState, result: TsumeResult, comesBack = true): Partial<TsumeState> => {
    const now = Date.now()
    if (!recorded) {
      if (comesBack) scheduleTsume(problem.id, result === 'solved')
      if (comesBack && !problem.group) setRound((results) => [...results, result])
      setHistory(recordTsumeAttempt({ id: problem.id, mate: problem.mate, result, ms: (pausedAt ?? now) - startedAt, at: now }))
    }
    return { recorded: true, endedAt: now }
  }

  const begin = (problem: Problem, length: TsumeLength, source: TsumeSource = 'easier') => {
    attempt.current++
    setPaused(false)
    load(problem.sfen, attackerOf(problem), 'tsume', null)
    setNotJudged(false)
    setTsume(newState(problem, length, source, missedBefore(problem.id)))
  }

  const serve = (pick: () => Promise<Problem | undefined>, length: TsumeLength, source: TsumeSource, signal?: AbortSignal) => {
    const token = ++attempt.current
    const requested = modeNow.current
    return pick().then(
      (problem) => {
        if (!problem || signal?.aborted || token !== attempt.current || modeNow.current !== requested) return
        begin(problem, length, source)
        setTab('coach')
      },
      (error) => tellMissing('tsume problems', error),
    )
  }
  const pickFor = (length: TsumeLength, source: TsumeSource, exclude?: string, signal?: AbortSignal) =>
    serve(() => pickProblem(length, exclude, source), length, source, signal)
  const start = (length: TsumeLength, exclude?: string, withEasier = false, signal?: AbortSignal) => {
    setRound([])
    return pickFor(length, withEasier ? 'easier' : 'length', exclude, signal)
  }
  const usual = () => tsume?.length ?? mateToday(history, level)
  const openGroup = (id: string) => {
    const group = MATE_GROUPS.find((entry) => entry.id === id)
    if (!group) return
    const found = foundMates()
    const left = group.puzzles.find((puzzle) => !found.has(puzzle.id))
    begin(left ?? group.puzzles[0], 1, left ? 'easier' : 'again')
  }
  const follow = (link: string, signal?: AbortSignal) => {
    if (Number(link)) return start(Number(link))
    if (link === 'due') return pickFor(usual(), 'due', undefined, signal)
    if (MATE_GROUPS.some(({ id }) => id === link)) return openGroup(link)
    serve(() => loadProblems().then(() => problemById(link)), usual(), 'easier')
  }

  const solve = (current: TsumeState) => {
    const { problem, helped, missed, seen } = current
    const group = groupOf(problem.id)
    const had = !!group && isFinished(group, foundMates())
    const clean = !helped && !missed && !seen
    markTsume(problem.id, clean ? 'solved' : 'failed')
    if (missed && !helped && !seen) {
      markTsume(problem.id, 'found')
      setHistory(markFoundNow(problem.id))
      if (!problem.group) setRound((results) => [...results.slice(0, -1), 'solved'])
    }
    const earned = group && !had && isFinished(group, foundMates()) ? group.id : undefined
    const done = finish(current, clean ? 'solved' : 'failed')
    setTsume((prev) => prev && { ...prev, ...done, status: 'solved', earned, lastDue: current.source === 'due' && !dueMates(problem.id) })
    logPractice('tsume', problem.id)
    playSound('complete')
  }

  const judge = async (current: TsumeState, usi: string) => {
    const token = attempt.current
    setNotJudged(false)
    setTsume({ ...current, status: 'checking' })
    play(usi)
    const verdict = await within(PATIENCE, judgeTsumeMove(current.problem, game.moves.slice(0, cursor), sfen, usi, current.onBook))
    if (token !== attempt.current) return
    if (!verdict) {
      session.truncate(cursor)
      setNotJudged(true)
      return setTsume(current)
    }
    if (verdict.kind === 'solved') return solve(current)
    if (verdict.kind === 'continue')
      return setTsume(
        (prev) => prev && { ...prev, status: 'playing', hint: 0, hintUsi: undefined, onBook: current.onBook && !verdict.offBook, good: current.good + 1 },
      )
    const { miss, reply } = verdict
    markTsume(current.problem.id, 'failed')
    playSound('wrong')
    const recorded = { ...finish(current, 'failed'), endedAt: undefined }
    const before = { ply: cursor, onBook: current.onBook, good: current.good }
    setTsume((prev) => prev && { ...prev, ...recorded, status: 'wrong', missed: true, miss, reply, before })
    if (reply) afterLanding(250, () => token === attempt.current && playLatest.current(reply), 80)
  }

  const commit = (usi: string) => {
    if (!tsume || paused || tsume.status !== 'playing' || toMove !== userSide) return
    void judge(tsume, usi)
  }
  const next = () => {
    if (!tsume) return
    const { length, source, problem, recorded } = tsume
    if (!recorded) {
      skipMate(problem.id)
      if (tsume.hint || tsume.good) finish(tsume, 'shown', false)
    }
    if (round.length >= ROUND) setRound([])
    if (source === 'due' && !dueMates(problem.id)) return pickFor(mateToday(history, level), 'easier', problem.id)
    pickFor(length, source, problem.id)
  }
  const retry = () => {
    if (!tsume) return
    begin(tsume.problem, tsume.length, tsume.source)
    const { seen, helped, missed, recorded, returning } = tsume
    setTsume((prev) => prev && { ...prev, seen, helped, missed, recorded, returning })
  }
  const undoMiss = (state: TsumeState) => {
    attempt.current++
    session.truncate(state.before?.ply ?? 0)
    return beforeMiss(state)
  }
  const tryAgain = () => {
    if (tsume?.status === 'wrong') setTsume(undoMiss(tsume))
  }
  const hint = () => {
    if (!tsume || (tsume.status === 'playing' ? toMove !== userSide : tsume.status !== 'wrong')) return
    const ply = tsume.status === 'wrong' ? (tsume.before?.ply ?? 0) : game.moves.length
    const current = tsume.status === 'wrong' ? undoMiss(tsume) : tsume
    session.setCursor(ply)
    const deeper = { ...current, hint: current.hint + 1 }
    const asked = { ...deeper, helped: current.helped || hintStep(deeper) === 'arrow' }
    setTsume(asked)
    if (current.hintUsi) return
    const token = attempt.current
    void within(PATIENCE, attackerMove(current.problem, game.moves.slice(0, ply), sfens[ply], current.onBook)).then((usi = '') => {
      if (token === attempt.current) setTsume((prev) => (prev?.status === 'playing' && prev.good === asked.good ? { ...prev, hintUsi: usi } : prev))
    })
  }
  const reveal = () => {
    if (!tsume || isDone(tsume)) return
    attempt.current++
    setPaused(false)
    markTsume(tsume.problem.id, 'failed')
    logPractice('tsume', tsume.problem.id)
    mistakes.setMistake(null)
    session.setPreview(null)
    session.setSelection(null)
    session.setGame({ start: tsume.problem.sfen, moves: tsume.problem.pv })
    session.setCursor(0)
    setTsume({ ...beforeMiss(tsume), ...finish(tsume, 'shown'), status: 'shown', seen: true, playback: 0 })
  }
  const togglePause = () => {
    if (!tsume) return
    const now = Date.now()
    const rested = tsume.endedAt === undefined ? now - (tsume.pausedAt ?? now) : 0
    setTsume(paused ? { ...tsume, startedAt: tsume.startedAt + rested, pausedAt: undefined } : { ...tsume, pausedAt: now })
    setPaused(!paused)
  }

  useAwayTime(on, setTsume)
  useTsumeKeys(on, tsume, { next, retry, tryAgain, hint, reveal })
  useTsumeBoard(session, tsume, {
    paused,
    takeBack: tryAgain,
    stepped: (ply) => {
      session.setCursor(ply)
      setTsume((prev) => prev && { ...prev, playback: ply })
    },
  })

  const marks = useMemo(
    () => (on && tsume ? tsumeMarks(tsume, { sfen, sfens, cursor, atEnd, userSide }) : { arrows: [], heat: [] }),
    [on, tsume, sfen, sfens, cursor, atEnd, userSide],
  )
  const roundOver = !!tsume && !tsume.problem.group && isDone(tsume) && round.length >= ROUND
  const unsure = notJudged && tsume?.status === 'playing' && !tsume.hint
  const text = unsure
    ? t('robust.matesNotJudged')
    : tsume
      ? messageOf(tsume, { sfen, atEnd, exits: exitHint(tsume, sfen, userSide), today: roundOver ? foundToday(history) : undefined }, t)
      : ''
  const task = (): TsumeTask | null => {
    if (!tsume) return null
    if (paused) return { text: t('tsume.pausedNote'), action: t('tsume.resume'), run: togglePause }
    if (tsume.status === 'checking' || tsume.status === 'solved') return { text }
    if (tsume.status !== 'playing') return { text, action: t('tsume.tryAgain'), run: tsume.status === 'shown' ? retry : tryAgain }
    return { text, quiet: true, ...(hintsLeft(tsume) ? { action: t('tsume.hint'), run: hint } : { action: t('tsume.showSolution'), run: reveal }) }
  }
  const group = tsume?.problem.group

  return {
    tsume,
    text,
    task,
    ...marks,
    history,
    roundOver,
    places: tsume ? placesOf(tsume.problem, round, foundMates()) : [],
    paused,
    showEscape,
    setShowEscape,
    toggleEscape: () => {
      session.setPeekFrom(null)
      setShowEscape((shown) => !shown)
    },
    watching: on && isWatching(tsume, cursor),
    hidesAnswer: on && !(tsume && isDone(tsume)),
    title: tsume ? (group ? t(`mates.name.${group}`) : t('app.tsumeMateIn', { mate: tsume.problem.mate })) : null,
    instruction: () => text,
    restore: begin,
    start,
    startDefault: () => start(usual(), undefined, true),
    rest: () => {
      attempt.current++
      setTsume(null)
    },
    follow,
    openGroup,
    open: (id: string) => {
      const problem = problemById(id)
      if (problem) begin(problem, tsume?.length ?? problem.mate)
    },
    next,
    retry,
    hint,
    reveal,
    tryAgain,
    togglePause,
    resume: () => on && tsume && setTsume({ ...tsume, status: 'playing' }),
    commit,
  }
}

export type Tsume = ReturnType<typeof useTsume>
