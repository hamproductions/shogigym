import { useState } from 'react'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import { cachedReview, knownReview } from '@/app/memory'
import type { BoardArrow } from '@/rendering/Board3D'
import { reviewMove } from '@/utils/analysis'
import { keyMoments, practiceItems, type Moment } from '@/utils/coach/moments'
import { problemOf } from '@/utils/coach/problem'
import { weaknessOf } from '@/utils/learning'
import { saveMistakes } from '@/utils/mistakes'

const PLAYED = '#c4442a'
const GOOD_ENOUGH = 0.04
const LINE = 5

type Phase = 'ask' | 'checking' | 'wrong' | 'right' | 'shown'
type Attempt = { usi: string; reason?: string }
type State = { key: string; moments: Moment[]; index: number; phase: Phase; attempt?: Attempt; hint: boolean }

export function useReview(session: BoardSession, active: boolean) {
  const { mode, game, userSide, cursor, preview } = session
  const key = `${game.start}|${game.moves.join(' ')}|${userSide}`
  const [state, setState] = useState<State | null>(null)
  const current = mode === 'analyze' && active && state?.key === key ? state : null
  const moment = current?.moments[current.index]
  const latest = useLatest(current)
  const open = !!moment && (current!.phase === 'ask' || current!.phase === 'wrong' || current!.phase === 'checking')

  const goTo = (moments: Moment[], index: number) => {
    session.exitPreview()
    session.setSelection(null)
    if (moments[index]) session.setCursor(moments[index].ply - 1)
    setState({ key, moments, index, phase: 'ask', hint: false })
  }

  const settle = (phase: Phase, target: Moment, attempt?: Attempt) => {
    const now = latest.current
    if (!now || now.moments[now.index] !== target) return
    setState({ ...now, phase, attempt })
    if (phase === 'wrong') return saveMistakes(practiceItems(game, [target]))
    if (phase === 'shown') saveMistakes(practiceItems(game, [target]))
    const line = attempt && attempt.usi !== target.review.best.move ? [attempt.usi] : target.review.best.pv.slice(0, LINE)
    session.setPreview({ base: target.ply - 1, moves: line, step: 1, title: '' })
  }

  const judge = async (target: Moment, usi: string) => {
    if (usi === target.usi) return settle('wrong', target, { usi })
    if (usi === target.review.best.move) return settle('right', target, { usi })
    setState((now) => now && { ...now, phase: 'checking', attempt: { usi } })
    try {
      const review = await reviewMove(target.sfen, usi, { movetime: 400 })
      if (review.loss <= GOOD_ENOUGH) return settle('right', target, { usi })
      settle('wrong', target, { usi, reason: problemOf(target.sfen, usi, review, weaknessOf({ ply: target.ply, ...review })) })
    } catch {
      settle('wrong', target, { usi })
    }
  }

  const arrows: BoardArrow[] = moment && open && !preview && cursor === moment.ply - 1 ? [{ usi: moment.usi, color: PLAYED, dashed: true }] : []

  return {
    moments: current?.moments ?? null,
    index: current?.index ?? -1,
    moment,
    phase: current?.phase,
    attempt: current?.attempt,
    hinted: !!current?.hint,
    hidesAnswer: open,
    arrows,
    begin: () => goTo(state?.key === key ? state.moments : keyMoments(game, userSide, (sfen, usi) => cachedReview(sfen, usi) ?? knownReview(sfen, usi)), 0),
    next: () => current && goTo(current.moments, current.index + 1),
    hint: () => setState((now) => now && { ...now, hint: true }),
    show: () => moment && settle('shown', moment),
    showLine: () => {
      if (!moment) return
      session.setPreview({ base: moment.ply - 1, moves: moment.review.best.pv.slice(0, LINE), step: 0, title: '' })
      session.setPlaying(true)
    },
    stop: () => {
      session.exitPreview()
      setState(null)
    },
    commit: (usi: string) => {
      if (!moment || preview || cursor !== moment.ply - 1 || !open) return false
      if (current!.phase !== 'checking') void judge(moment, usi)
      return true
    },
  }
}

export type GameReviewFlow = ReturnType<typeof useReview>
