import { useCallback, useLayoutEffect, useRef } from 'react'
import { InitialPositionSFEN } from 'tsshogi'
import type { Course } from '@/utils/model'
import type { Side } from '@/utils/shogi'
import type { Tree } from '@/app/tree'
import type { Game, LessonMode, Mode, Score, Tab } from '@/app/types'
import type { BoardSession } from './useBoardSession'
import type { Mistakes } from './useMistake'
import type { Lesson } from '@/app/modes/lesson/useLesson'
import type { Drill } from '@/app/modes/drill/useDrill'
import type { Mistake } from '@/utils/mistakes'
import { ORIGIN_KEY, store } from '@/app/modes/lesson/reading'
import { tellMissing } from '@/utils/missing'
import type { SheetRecaller } from '@/features/sheets/useSheetRecall'
import type { Tsume } from '@/app/modes/tsume/useTsume'
import type { TesujiTrainer } from '@/app/modes/tesuji/useTesuji'
import type { AiEnd, Spar } from '@/app/modes/spar/useSpar'
import type { AnalyzeGames } from '@/app/modes/analyze/useAnalyzeGames'
import type { ClockState } from '@/app/modes/spar/useGameClock'
import { waitingGame, type SparConfig } from '@/app/modes/spar/game'
import { LESSON_SHEET, type Layout } from './useLayout'

export type Load = (start: string, side: Side, mode: Mode, course: Course | null) => void
export type Snapshot = {
  game: Game
  cursor: number
  userSide: Side
  flipped: boolean
  course: Course | null
  lessonMode: LessonMode
  score: Score
  reading?: Lesson['reading']
  revisedOpening?: boolean
  round?: string[]
  lessonAttempts?: { answered: string[]; missed: string[]; shown?: string[]; revealed?: string[] }
  jumped?: 'map' | 'back'
  tree?: Tree
  resigned?: boolean
  aiEnded?: AiEnd
  sparGame?: SparConfig
  clock?: ClockState
  gameId?: string
  /** The variations the stored game had when it came to the board. */
  opened?: Tree
}
type Snapshots = Partial<Record<Mode, Snapshot>>
type PendingMate = { load: () => Promise<unknown>; restore: () => boolean }

const RESUMABLE: Mode[] = ['spar', 'analyze', 'lesson']

export function useModeSlots() {
  const loader = useRef<Load>(() => undefined)
  const snapshots = useRef<Snapshots>({})
  const mate = useRef<PendingMate | null>(null)
  const onBoard = useRef<{ mode: Mode; take: () => Snapshot } | null>(null)
  const load = useCallback<Load>((start, side, mode, course) => loader.current(start, side, mode, course), [])
  const setLoader = useCallback((impl: Load, mode: Mode, take: () => Snapshot) => {
    loader.current = impl
    onBoard.current = { mode, take }
  }, [])
  const stash = useCallback((mode: Mode, snapshot: Snapshot) => {
    snapshots.current[mode] = snapshot
  }, [])
  const stashed = useCallback((mode: Mode) => snapshots.current[mode], [])
  const current = useCallback((mode: Mode) => (onBoard.current?.mode === mode ? onBoard.current.take() : snapshots.current[mode]), [])
  const stashMate = useCallback((pending: PendingMate | null) => {
    mate.current = pending
  }, [])
  const pendingMate = useCallback(() => mate.current, [])
  return { load, setLoader, stash, stashed, current, stashMate, pendingMate }
}

export type ModeSlots = ReturnType<typeof useModeSlots>

type Modes = {
  session: BoardSession
  lesson: Lesson
  drill: Drill
  tsume: Tsume
  tesuji: TesujiTrainer
  recall: SheetRecaller
  spar: Spar
  analyze: AnalyzeGames
  mistakes: Mistakes
  layout: Layout
  setTab: (tab: Tab) => void
}

export function useModeSwitch(
  { load, setLoader, stash, stashed, stashMate, pendingMate }: ModeSlots,
  { session, lesson, drill, tsume, tesuji, recall, spar, analyze, mistakes, layout, setTab }: Modes,
) {
  const { mode, game, cursor, userSide, flipped, course, tree, preview } = session
  const request = useRef(0)

  const snapshot = (): Snapshot => ({
    game,
    cursor,
    userSide,
    flipped,
    course,
    lessonMode: lesson.lessonMode,
    score: lesson.score,
    lessonAttempts: lesson.attempts(),
    jumped: lesson.jumped ?? undefined,
    reading: lesson.reading,
    round: lesson.round?.path,
    tree,
    resigned: spar.resigned,
    aiEnded: spar.aiEnded ?? undefined,
    sparGame: mode === 'spar' ? spar.config : undefined,
    clock: mode === 'spar' ? spar.clockState : undefined,
    gameId: mode === 'analyze' ? (analyze.slotId ?? undefined) : undefined,
    opened: mode === 'analyze' ? analyze.opened : undefined,
  })

  const leave = () => stash(mode, mode === 'spar' ? waitingGame(snapshot()) : snapshot())

  useLayoutEffect(() => {
    setLoader(
      (start, side, nextMode, nextCourse) => {
        if (nextMode !== mode && RESUMABLE.includes(mode)) leave()
        session.reset(start, side, nextMode, nextCourse)
        analyze.forgetSlot()
        spar.reset()
        lesson.reset()
        mistakes.setMistake(null)
      },
      mode,
      snapshot,
    )
  })

  const resume = (m: Mode, back: Snapshot) => {
    load(back.game.start, back.userSide, m, back.course)
    session.setGame(back.game)
    session.setCursor(back.cursor)
    session.setFlipped(back.flipped)
    lesson.restore(back)
    if (back.tree) session.setTree(back.tree)
    if (m === 'analyze') analyze.reopen(back)
    if (m === 'spar') spar.restore(back)
  }

  const enterMode = (m: Mode, practice?: Mistake[], begin?: () => void) => {
    const token = ++request.current
    store(ORIGIN_KEY, null)
    if (m === mode && begin) return begin()
    if (m === mode && m === 'lesson' && course && !preview) return lesson.leave()
    if (m === mode && !practice) return
    if (mode !== 'view' && m !== mode) leave()
    tsume.setShowEscape(false)
    session.setPeekFrom(null)
    setTab('coach')
    if (layout.compact && mode === 'lesson' && (m === 'analyze' || m === 'spar')) layout.setSheetOpen(true, LESSON_SHEET)
    if (begin) return begin()
    const back = stashed(m)
    if (back && (m === 'spar' || m === 'analyze' || (m === 'lesson' && back.course))) {
      resume(m, back)
      return
    }
    if (m === 'tesuji') return recall.resume() ? undefined : tesuji.startDefault()
    if (m === 'tsume') {
      const pending = pendingMate()
      if (!pending) return tsume.startDefault()
      const wanted = () => request.current === token && session.modeRef.current === mode && pendingMate() === pending
      void pending.load().then(
        () => {
          if (!wanted()) return
          stashMate(null)
          if (!pending.restore()) tsume.startDefault()
        },
        (error) => {
          if (wanted()) tellMissing('mate questions', error)
        },
      )
      return
    }
    if (m === 'drill') return practice ? drill.practice(practice, mode) : drill.startDefault()
    if (m === 'lesson') return lesson.leave()
    load(InitialPositionSFEN.STANDARD, 'sente', m, null)
  }

  return { enterMode, resume }
}
