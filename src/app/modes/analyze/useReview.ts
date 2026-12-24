import { useEffect, useMemo, useState } from 'react'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import { useReviewVersion } from '@/app/memory'
import { EASIEST, type PlayOut } from '@/app/modes/lesson/finish/playOut'
import { judge } from '@/app/modes/lesson/finish/judgement'
import { mistakeKey } from '@/app/practice'
import type { Game } from '@/app/types'
import { keepGameCard } from '@/features/notebook/gameCardStore'
import type { BoardArrow } from '@/rendering/Board3D'
import { reviewMove } from '@/utils/analysis'
import { practiceItems, type Moment } from '@/utils/coach/moments'
import { problemOf } from '@/utils/coach/problem'
import { keepMistakes } from '@/utils/mistakes'
import { getCard, record } from '@/utils/srs'
import { findAgain, findMoments, GOOD_MOVE, type Found, type ReviewPlace } from './reviewPlace'
import { useReviewLine } from './useReviewLine'

const PLAYED = '#c4442a'
const BETTER = '#2f8f4e'
const GOOD_ENOUGH = 0.04
const LINE = 5
const YOUR_GAME = { ja: 'あなたの対局', en: 'your game' }

type Phase = 'ask' | 'checking' | 'wrong' | 'right' | 'shown'
type Attempt = { usi: string; reason?: string }
type State = Found & { key: string; index: number; phase: Phase; attempt?: Attempt; hint: boolean; missed: boolean; nudged?: boolean }
type Options = { reviewed: Game; active: boolean; mine: boolean; playOut: PlayOut }

/** A moment solved at once waits a little longer than one that was missed, which is due straight away. */
function remember(target: Moment, right: boolean) {
  const [{ id }] = keepMistakes(practiceItems([target]))
  const key = mistakeKey(id)
  if (right !== !!getCard(key)) record(key, right)
}

export function useReview(session: BoardSession, { reviewed, active, mine, playOut }: Options) {
  const { mode, userSide, preview } = session
  const line = useReviewLine(session, reviewed)
  const { game } = line
  const key = `${game.start}|${game.moves.join(' ')}|${userSide}`
  const [state, setState] = useState<State | null>(null)
  const [waiting, setWaiting] = useState<ReviewPlace | null>(null)
  const version = useReviewVersion()
  const current = mode === 'analyze' && active && state?.key === key ? state : null
  const moment = current?.moments[current.index]
  const good = current?.index === GOOD_MOVE ? current.good : null
  const lesson = current && current.index >= current.moments.length ? current.lesson : null
  const latest = useLatest(current)
  const place = useMemo<ReviewPlace | undefined>(() => {
    if (!current) return waiting?.key === key ? waiting : undefined
    return { key, index: current.index, plies: current.moments.map(({ ply }) => ply), good: current.good?.ply }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, current?.index, current?.moments, current?.good, waiting])
  const open = !!moment && (current!.phase === 'ask' || current!.phase === 'wrong' || current!.phase === 'checking')
  const shown = good ?? moment ?? lesson
  const atShown = !!shown && !preview && line.ply === shown.ply - 1

  const goTo = (found: Found, index: number) => {
    const { moments } = found
    const next = index === GOOD_MOVE ? found.good : (moments[index] ?? found.lesson)
    setWaiting(null)
    session.exitPreview()
    session.setSelection(null)
    session.setPeekFrom(null)
    if (next) line.show(next.ply - 1)
    if (index >= moments.length && found.lesson && mine) {
      const { sfen, usi, review, rule } = found.lesson
      keepGameCard({ sfen, played: usi, best: review.best.move, rule })
    }
    setState({ ...found, key, index, phase: 'ask', hint: false, missed: false })
  }

  const settle = (phase: Phase, target: Moment, attempt?: Attempt) => {
    const now = latest.current
    if (!now || now.moments[now.index] !== target) return
    const right = phase === 'right'
    if (mine && !now.missed) remember(target, right)
    setState({ ...now, phase, attempt, missed: now.missed || !right })
    if (phase === 'wrong') return
    const moves = attempt && attempt.usi !== target.review.best.move ? [attempt.usi] : target.review.best.pv.slice(0, LINE)
    line.show(target.ply - 1)
    session.setPreview({ base: target.ply - 1, moves, step: 1, title: '' })
  }

  const check = async (target: Moment, usi: string) => {
    if (usi === target.usi) return settle('wrong', target, { usi })
    if (usi === target.review.best.move) return settle('right', target, { usi })
    setState((now) => now && { ...now, phase: 'checking', attempt: { usi } })
    const waits = () => latest.current?.phase === 'checking' && latest.current.attempt?.usi === usi
    try {
      const review = await reviewMove(target.sfen, usi, { movetime: 400 })
      if (!waits()) return
      if (review.loss <= GOOD_ENOUGH) return settle('right', target, { usi })
      settle('wrong', target, { usi, reason: problemOf(target.sfen, usi, review) })
    } catch {
      if (waits()) setState((now) => now && { ...now, phase: 'ask', attempt: undefined })
    }
  }

  const playOn = (usi?: string) => {
    if (!lesson) return
    const { sfen, review } = lesson
    setState((now) => now && { ...now, nudged: false })
    playOut({ sfen, side: userSide, goal: judge(sfen, userSide, review.best.score).goal, courseId: '', title: YOUR_GAME, fromGame: true }, EASIEST)
    if (!usi) return
    session.setGame({ start: sfen, moves: [usi] })
    session.setCursor(1)
  }

  const arrowsOf = (): BoardArrow[] => {
    if (!atShown) return []
    if (good) return [{ usi: good.usi, color: BETTER }]
    const played = { usi: shown.usi, color: PLAYED, dashed: true }
    if (lesson) return [played, { usi: lesson.review.best.move, color: BETTER }]
    return open ? [played] : []
  }

  const commit = (usi: string) => {
    if (!shown || preview) return false
    if (!atShown) {
      if (moment && !open) return false
      session.setSelection(null)
      line.show(shown.ply - 1)
      return true
    }
    if (good) {
      if (usi !== good.usi) session.setSelection(null)
      return usi !== good.usi
    }
    if (lesson) {
      if (usi === lesson.review.best.move) playOn(usi)
      else {
        session.setSelection(null)
        setState((now) => now && { ...now, nudged: true })
      }
      return true
    }
    if (!moment || !open) return false
    if (current!.phase !== 'checking') void check(moment, usi)
    return true
  }

  const find = (): Found => (state?.key === key ? state : findMoments(game, userSide))

  const found = useMemo(
    () => (waiting?.key === key && mode === 'analyze' && active ? findAgain(game, userSide, waiting) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [waiting, key, mode, active, version],
  )
  useEffect(() => {
    if (!found || !waiting) return
    const first = found.good ? GOOD_MOVE : 0
    if (found.good || found.moments.length) goTo(found, Math.min(Math.max(waiting.index, first), found.moments.length))
    else setWaiting(null)
  }, [found]) // eslint-disable-line react-hooks/exhaustive-deps

  return {
    line,
    place,
    restore: setWaiting,
    moments: current?.moments ?? null,
    index: current?.index ?? GOOD_MOVE,
    good,
    moment,
    lesson,
    /** The board and the panel belong to the review now. */
    busy: !!shown,
    mine,
    phase: current?.phase,
    attempt: current?.attempt,
    nudged: !!current?.nudged,
    hinted: !!current?.hint,
    hidesAnswer: open,
    arrows: arrowsOf(),
    begin: () => {
      const found = find()
      goTo(found, found.good ? GOOD_MOVE : 0)
    },
    next: () => current && goTo(current, current.index + 1),
    hint: () => setState((now) => now && { ...now, hint: true }),
    show: () => moment && settle('shown', moment),
    showLine: () => {
      if (!moment) return
      line.show(moment.ply - 1)
      session.setPreview({ base: moment.ply - 1, moves: moment.review.best.pv.slice(0, LINE), step: 0, title: '' })
      session.setPlaying(true)
    },
    playOn: () => playOn(),
    stop: () => {
      session.exitPreview()
      setWaiting(null)
      setState(null)
    },
    commit,
  }
}

export type GameReviewFlow = ReturnType<typeof useReview>
