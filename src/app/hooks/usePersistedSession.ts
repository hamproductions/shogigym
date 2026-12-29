import { useEffect, useRef, useState } from 'react'
import { Position } from 'tsshogi'
import { COURSES, loadCatalog, loadCourse } from '@/utils/model'
import type { Course } from '@/utils/model'
import { applyUsi } from '@/utils/shogi'
import { setupOf } from '@/utils/book'
import type { Drill } from '@/app/modes/drill/useDrill'
import { waitingGame } from '@/app/modes/spar/game'
import { changedElsewhere, knowSpar, mayWrite, restoredSpar, savedSpar, snapshotOf, type SavedGame } from '@/app/modes/spar/savedGame'
import type { Spar } from '@/app/modes/spar/useSpar'
import { OPENING_VERSION, restoreOpening } from '@/app/modes/lesson/restoreOpening'
import type { Lesson } from '@/app/modes/lesson/useLesson'
import type { Tsume, TsumeLength } from '@/app/modes/tsume/useTsume'
import type { TsumeSource } from '@/app/modes/tsume/problems'
import { mergeCopies } from '@/app/games'
import { loadProblems, problemById, type ReviewQueue } from '@/app/practice'
import type { LessonMode, Mode, Score } from '@/app/types'
import type { BoardSession } from './useBoardSession'
import { loadChecks } from '@/features/is-it-mate/positions'
import type { MateRound, SavedRound } from '@/features/is-it-mate/useMateRound'
import type { ReviewPlace } from '@/app/modes/analyze/reviewPlace'
import type { GameReviewFlow } from '@/app/modes/analyze/useReview'
import { saveText } from '@/utils/saving'
import type { ModeSlots, Snapshot } from './useModeSwitch'
import { useLatest } from './useLatest'

const SESSION_KEY = 'joseki-practice:session:v2'

type SavedSession = {
  mode: Mode
  lesson?: {
    courseId: string
    openingVersion?: number
    lessonMode: LessonMode
    moves: string[]
    score?: Score
    attempts?: Snapshot['lessonAttempts']
    jumped?: Snapshot['jumped']
    reading?: Snapshot['reading']
    round?: Snapshot['round']
  }
  spar?: SavedGame
  analyze?: SavedGame & { review?: ReviewPlace }
  tsume?: { problemId: string; length: TsumeLength; source?: TsumeSource }
  mateRound?: SavedRound
  pendingMate?: boolean
  drill?: { queue: ReviewQueue; plan?: string }
}

const readSession = () => JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null') as SavedSession | null

export const otherTabAhead = () => !document.hasFocus() && changedElsewhere(readSession()?.spar)

function replays(start: string, moves: string[]) {
  let at: string | null = Position.newBySFEN(start) ? start : null
  for (const usi of moves) at = at && applyUsi(at, usi)
  return !!at
}

function savedLesson(saw: SavedSession['lesson'], course: Course | undefined) {
  if (!course || !saw || !replays(course.root.sfen, saw.moves)) return
  return restoreOpening(
    {
      game: { start: course.root.sfen, moves: saw.moves },
      cursor: saw.moves.length,
      userSide: course.userSide,
      flipped: course.userSide === 'gote',
      course,
      lessonMode: saw.lessonMode,
      score: saw.score ?? { right: 0, wrong: 0 },
      lessonAttempts: saw.attempts,
      jumped: saw.jumped,
      reading: saw.reading,
      round: Array.isArray(saw.round) ? saw.round : undefined,
    },
    saw.openingVersion,
  )
}

type Persisted = {
  session: BoardSession
  lesson: Lesson
  tsume: Tsume
  mateRound: MateRound
  drill: Drill
  spar: Spar
  slots: ModeSlots
  resume: (mode: Mode, snapshot: Snapshot) => void
  review: GameReviewFlow
  gameId?: string
  opened?: Snapshot['opened']
  route?: string
}

export function usePersistedSession({ session, lesson, tsume, mateRound, drill, spar, slots, resume, review, gameId, opened, route }: Persisted) {
  const { mode, course, game, cursor, userSide, tree } = session
  const restored = useRef(false)
  const resumeNow = useRef<(() => void) | null>(null)
  const [ready, setReady] = useState(false)
  const placeholder = useRef(true)
  const modeNow = useLatest(mode)

  useEffect(() => {
    if (restored.current) return
    restored.current = true
    mergeCopies()
    const data = (() => {
      try {
        return readSession()
      } catch (error) {
        console.warn('session not restored', error)
        return null
      }
    })()
    if (!data) return setReady(true)
    knowSpar(data.spar)
    const requested = modeNow.current
    const mateData = data.mateRound ? loadChecks : data.tsume ? loadProblems : undefined
    const restoreMate = () => {
      if (data.mateRound && mateRound.restore(data.mateRound)) return true
      if (!data.tsume) return false
      const problem = problemById(data.tsume.problemId)
      if (!problem) return false
      tsume.restore(problem, data.tsume.length, data.tsume.source)
      return true
    }
    if (mateData && (data.mode === 'tsume' || data.pendingMate)) slots.stashMate({ load: mateData, restore: restoreMate })
    const apply = (lessonCourse: Course | undefined, deferred = false) => {
      const here = modeNow.current === requested
      let pending: Promise<unknown> | undefined
      try {
        const saved: Partial<Record<Mode, Snapshot>> = {}
        for (const m of ['spar', 'analyze'] as const) {
          const g = data[m]
          if (g && replays(g.start, g.moves)) saved[m] = m === 'spar' ? restoredSpar(g) : snapshotOf(g)
        }
        if (saved.analyze) review.restore(data.analyze?.review ?? null)
        const lessonNow = savedLesson(data.lesson, lessonCourse)
        if (lessonNow) saved.lesson = lessonNow
        const into = data.mode === 'spar' || data.mode === 'analyze' || data.mode === 'lesson' ? data.mode : 'spar'
        if (saved.spar && data.mode !== 'spar') saved.spar = waitingGame(saved.spar)
        const back = saved[into] ?? saved.spar
        if (back && here) {
          resume(saved[into] ? into : 'spar', back)
          placeholder.current = false
          if (back.course) lesson.setPickerSetup(setupOf(back.course)?.id ?? null)
        }
        const inMate = here && !deferred && data.mode === 'tsume' && restoreMate()
        if (inMate) slots.stashMate(null)
        const cards = here && data.mode === 'drill' ? data.drill : undefined
        if (cards) pending = cards.plan ? drill.chart(cards.plan) : drill.start(cards.queue === 'chart' ? 'due' : cards.queue)
        if (inMate || cards) placeholder.current = false
        for (const [m, snapshot] of Object.entries(saved)) slots.stash(m as Mode, snapshot)
      } catch (error) {
        console.warn('session not restored', error)
      }
      if (pending) void pending.finally(() => setReady(true))
      else setReady(true)
    }
    const problems = data.mode === 'tsume' ? mateData?.() : undefined
    const savedId = data.lesson?.courseId
    if (!savedId && !problems) return apply(undefined)
    const savedCourse = savedId
      ? loadCatalog().then(() => {
          const course = COURSES.find((x) => x.id === savedId)
          return course && loadCourse(course)
        })
      : undefined
    const finish = (course?: Course, deferred = false) => {
      if (resumeNow.current) {
        resumeNow.current = null
        return apply(course, deferred)
      }
      if (!course || slots.current('lesson')) return
      const back = savedLesson(data.lesson, course)
      if (back) slots.stash('lesson', back)
    }
    resumeNow.current = () => finish(undefined, true)
    if (data.spar?.moves?.length && (route === 'play' || (!route && data.mode === 'spar'))) resumeNow.current()
    void Promise.all([savedCourse, problems])
      .then(([course]) => finish(course))
      .catch((error: unknown) => {
        console.warn('session not fully restored', error)
        finish()
      })
  }, [lesson, tsume, mateRound, drill, slots, resume, review, modeNow, route])

  const { lessonMode, score, showAnswer, attempts, reading } = lesson
  const jumped = lesson.jumped ?? undefined
  const round = lesson.round?.path
  const problem = tsume.tsume
  const drillState = drill.drill
  const { resigned, aiEnded, config: sparGame, flagged } = spar
  const { place } = review
  const save = useLatest(() => {
    try {
      const before = readSession()
      const next: SavedSession = { ...before, mode: mode === 'view' ? (before?.mode ?? 'spar') : mode }
      const waiting = slots.current('spar')
      const mine = waiting && savedSpar(waiting)
      const changed = !!mine && mayWrite(before?.spar, mine)
      if (changed) next.spar = mine
      if (mode === 'lesson') {
        if (course)
          next.lesson = {
            courseId: course.id,
            openingVersion: OPENING_VERSION,
            lessonMode,
            moves: game.moves.slice(0, cursor),
            score,
            attempts: attempts(),
            jumped,
            reading,
            round,
          }
        else delete next.lesson
      }
      if (mode === 'analyze') next.analyze = { start: game.start, moves: game.moves, cursor, userSide, tree, gameId, opened, review: place }
      if (mode === 'tsume') slots.stashMate(null)
      next.pendingMate = slots.pendingMate() ? true : undefined
      if (mode === 'tsume' && problem) next.tsume = { problemId: problem.problem.id, length: problem.length, source: problem.source }
      if (mode === 'tsume') next.mateRound = mateRound.saved
      if (mode === 'drill' && drillState) next.drill = { queue: drillState.queue, plan: drill.plan?.id }
      if (saveText(SESSION_KEY, JSON.stringify(next)) && changed) knowSpar(mine)
    } catch (error) {
      console.warn('session not saved', error)
    }
  })
  useEffect(() => {
    if (!ready) return
    if (placeholder.current) {
      placeholder.current = false
      return
    }
    save.current()
  }, [
    ready,
    save,
    mode,
    course,
    lessonMode,
    game,
    cursor,
    userSide,
    score,
    showAnswer,
    attempts,
    jumped,
    reading,
    round,
    tree,
    problem,
    mateRound.saved,
    drillState,
    resigned,
    aiEnded,
    sparGame,
    flagged,
    gameId,
    opened,
    place,
  ])
  const takeOver = useLatest(() => {
    try {
      const newer = readSession()?.spar
      if (!newer || !changedElsewhere(newer) || !replays(newer.start, newer.moves)) return
      knowSpar(newer)
      const game = restoredSpar(newer)
      if (mode === 'spar') resume('spar', game)
      else slots.stash('spar', waitingGame(game))
    } catch (error) {
      console.warn('game of the other tab not read', error)
    }
  })
  useEffect(() => {
    if (!ready) return
    const keep = () => {
      if (!placeholder.current) save.current()
    }
    const seen = () => (document.visibilityState === 'hidden' ? keep() : takeOver.current())
    const focus = () => takeOver.current()
    window.addEventListener('pagehide', keep)
    window.addEventListener('focus', focus)
    document.addEventListener('visibilitychange', seen)
    return () => {
      window.removeEventListener('pagehide', keep)
      window.removeEventListener('focus', focus)
      document.removeEventListener('visibilitychange', seen)
    }
  }, [ready, save, takeOver])

  return { ready, resumeNow: () => resumeNow.current?.() }
}
