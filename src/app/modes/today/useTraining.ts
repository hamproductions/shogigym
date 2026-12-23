import { useEffect, useRef, useState } from 'react'
import { dayLog, logGame, setGoals, stepDone, stepsOf, suggestedMate, useDaily, planGoals, type StepKind } from '@/app/daily'
import { knowsMate, nextChapter, nextOpening } from '@/app/path'
import { countDue } from '@/app/practice'
import type { Level, Mode } from '@/app/types'
import type { Drill } from '@/app/modes/drill/useDrill'
import type { Lesson } from '@/app/modes/lesson/useLesson'
import type { TesujiTrainer } from '@/app/modes/tesuji/useTesuji'
import type { Tsume } from '@/app/modes/tsume/useTsume'
import { useSettings } from '@/appearance/settings'
import { useLatest } from '@/app/hooks/useLatest'
import { catalogLoaded, useCourseVersion } from '@/utils/model'

const ACTIVE_KEY = 'joseki-practice:training:v1'

export const STEP_MODE: Record<StepKind, Mode> = { tsume: 'tsume', review: 'drill', opening: 'lesson', lesson: 'lesson', tesuji: 'tesuji' }

function storedStep() {
  try {
    return sessionStorage.getItem(ACTIVE_KEY) as StepKind | null
  } catch {
    return null
  }
}

type Trainers = {
  mode: Mode
  level: Level
  welcome: boolean
  atRoot: boolean
  restored: boolean
  busy: boolean
  lesson: Lesson
  drill: Drill
  tsume: Tsume
  tesuji: TesujiTrainer
  enter: (mode: Mode, begin?: () => void) => void
  openChapter: (id: string) => boolean
}

export function useTraining({ mode, level, welcome, atRoot, restored, busy, lesson, drill, tsume, tesuji, enter, openChapter }: Trainers) {
  useDaily()
  useCourseVersion()
  const { mainStrategy } = useSettings()
  const [step, setStepState] = useState<StepKind | null>(storedStep)
  const [requested, setRequested] = useState(atRoot)
  const [started, setStarted] = useState(false)
  const asked = useRef(false)
  const log = dayLog()
  const steps = stepsOf(log.goals)
  const ready = catalogLoaded()
  const planned = !!log.goals
  const worked = planned && Object.values(log.done).some(Boolean)

  const setStep = (value: StepKind | null) => {
    setStepState(value)
    try {
      if (value) sessionStorage.setItem(ACTIVE_KEY, value)
      else sessionStorage.removeItem(ACTIVE_KEY)
    } catch {
      return
    }
  }

  useEffect(() => {
    if (worked || welcome || !ready) return
    let live = true
    countDue().then(
      (due) =>
        live &&
        setGoals(planGoals({ level, due, knowsMate: knowsMate(level), hasLesson: !!nextChapter(level), hasOpening: !!nextOpening(level, mainStrategy) })),
      (error) => console.warn('daily plan not ready', error),
    )
    return () => {
      live = false
    }
  }, [planned, worked, welcome, ready, level, mainStrategy])

  const active = step && mode === STEP_MODE[step] && steps.includes(step) ? step : null
  const open = steps.filter((kind) => !stepDone(log, kind))
  const after = (kind: StepKind) => open.find((other) => steps.indexOf(other) > steps.indexOf(kind)) ?? open.find((other) => other !== kind)

  const start = (kind: StepKind | undefined = open[0] ?? steps[0]) => {
    if (!kind) return
    setStep(kind)
    setStarted(true)
    if (kind === 'tsume') enter('tsume', () => tsume.start(suggestedMate(tsume.history, level), undefined, true))
    if (kind === 'review') enter('drill', () => void drill.start('today'))
    if (kind === 'tesuji') enter('tesuji', () => tesuji.startToday())
    const next = kind === 'lesson' ? nextChapter(level) : kind === 'opening' ? nextOpening(level, mainStrategy) : undefined
    if (next && !openChapter(next.course.id)) enter('lesson', () => void lesson.open(next.course, 'study'))
  }
  const begin = useLatest(() => {
    if (open.length) {
      if (asked.current || !busy) start()
    } else if (asked.current) {
      setStep(null)
      enter('tsume', () => tsume.start(suggestedMate(tsume.history, level), undefined, true))
    }
  })
  useEffect(() => {
    if (!requested || !restored || !planned || !ready || welcome) return
    setRequested(false)
    begin.current()
  }, [requested, restored, planned, ready, welcome, begin])
  const done = !!active && (stepDone(log, active) || (active === 'review' && !!drill.drill && !drill.item))
  const upcoming = active ? after(active) : undefined
  const sum = (count: (kind: StepKind) => number) => steps.reduce((total, kind) => total + count(kind), 0)
  const goalOf = (kind: StepKind) => log.goals?.[kind] ?? 0

  return {
    level,
    history: tsume.history,
    log,
    steps,
    total: { done: sum((kind) => Math.min(goalOf(kind), log.done[kind] ?? 0)), goal: sum(goalOf) },
    active,
    done,
    upcoming,
    finished: done && !upcoming,
    request: () => {
      asked.current = true
      setRequested(true)
    },
    end: () => setStep(null),
    advance: () => (upcoming ? start(upcoming) : setStep(null)),
    waiting: (requested && !welcome) || (started && !!step && mode !== STEP_MODE[step]),
    gameFinished: logGame,
  }
}

export type Training = ReturnType<typeof useTraining>
