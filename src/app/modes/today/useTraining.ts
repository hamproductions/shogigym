import { useEffect, useRef, useState } from 'react'
import { LONG_BREAK, dayLog, daysAway, logGame, practisedOn, setGoals, stepDone, stepsOf, useDaily, planGoals, type StepKind } from '@/app/daily'
import { chaptersToday, knowsMate, mateToday, mustChooseOpening, nextChapter, nextOpening, type Next } from '@/app/path'
import { countDue } from '@/app/practice'
import type { Level, Mode } from '@/app/types'
import type { Drill } from '@/app/modes/drill/useDrill'
import { openLearn, openLibrary } from '@/app/modes/lesson/learnView'
import type { Lesson } from '@/app/modes/lesson/useLesson'
import type { TesujiTrainer } from '@/app/modes/tesuji/useTesuji'
import type { Tsume } from '@/app/modes/tsume/useTsume'
import { shouldRequestTraining } from '@/boot/firstVisit'
import { newPlayer, onArrival } from '@/personal/visit'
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
  onReturn: () => void
}

export function useTraining({ mode, level, welcome, atRoot, restored, busy, lesson, drill, tsume, tesuji, enter, openChapter, onReturn }: Trainers) {
  useDaily()
  useCourseVersion()
  const { mainStrategy } = useSettings()
  const [step, setStepState] = useState<StepKind | null>(storedStep)
  const [requested, setRequested] = useState(() => shouldRequestTraining(atRoot, newPlayer()))
  const [started, setStarted] = useState(false)
  const [loadingChapter, setLoadingChapter] = useState<AbortController | null>(null)
  const [summary, setSummary] = useState(false)
  const asked = useRef(false)
  const log = dayLog()
  const steps = stepsOf(log.goals)
  const ready = catalogLoaded()
  const planned = !!log.goals
  const worked = planned && practisedOn(log)
  const mate = mateToday(tsume.history, level)

  useEffect(() => {
    if (requested !== undefined) return
    return onArrival((first) => setRequested((current) => current ?? first))
  }, [requested])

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
    const mateKnown = knowsMate(level)
    countDue().then(
      (due) =>
        live &&
        setGoals(
          planGoals({
            level,
            mate,
            due,
            knowsMate: mateKnown,
            chapters: chaptersToday(level),
            hasOpening: mustChooseOpening(level) || !!nextOpening(level, mainStrategy),
            away: daysAway(),
          }),
          level === 'new' && !mateKnown,
        ),
      (error) => console.warn('daily plan not ready', error),
    )
    return () => {
      live = false
    }
  }, [planned, worked, welcome, ready, level, mate, mainStrategy])

  const active = step && mode === STEP_MODE[step] && steps.includes(step) ? step : null
  const open = steps.filter((kind) => !stepDone(log, kind))
  const after = (kind: StepKind) => open.find((other) => steps.indexOf(other) > steps.indexOf(kind)) ?? open.find((other) => other !== kind)

  const chooseFirst = () => {
    openLearn('lessons')
    openLibrary('choose')
    lesson.leave()
  }
  const study = (next: Next | undefined = nextChapter(level)) => {
    if (!next || openChapter(next.course.id)) return
    enter('lesson', () => {
      loadingChapter?.abort()
      const request = new AbortController()
      setLoadingChapter(request)
      const keepSheet = requested === true && !asked.current
      void lesson.open(next.course, 'study', undefined, { keepSheet, signal: request.signal }).then((opened) => {
        if (request.signal.aborted) return
        if (!opened) setStep(null)
        setLoadingChapter(null)
      })
    })
  }
  const oneMore = () => {
    setStep('lesson')
    study()
  }

  const start = (kind: StepKind | undefined = open[0] ?? steps[0]) => {
    if (!kind) return
    if (kind !== 'review' && !worked && !started && daysAway() >= LONG_BREAK) onReturn()
    setStep(kind)
    setStarted(true)
    if (kind === 'tsume') enter('tsume', () => tsume.start(mate, undefined, true))
    if (kind === 'review') enter('drill', () => void drill.start('today'))
    if (kind === 'tesuji') enter('tesuji', () => tesuji.startToday())
    if (kind === 'lesson') study()
    if (kind !== 'opening') return
    if (mustChooseOpening(level)) enter('lesson', chooseFirst)
    else study(nextOpening(level, mainStrategy))
  }
  const onePuzzle = () => {
    setStep(null)
    enter('tsume', () => tsume.start(mate, undefined, true))
  }
  const begin = useLatest(() => {
    if (!open.length) setSummary(asked.current)
    else start()
  })
  useEffect(() => {
    if (!requested || !restored || welcome) return
    if (busy && !asked.current) return setRequested(false)
    if (!planned || !ready) return
    setRequested(false)
    begin.current()
  }, [requested, restored, welcome, busy, planned, ready, begin])
  const done = !!active && (stepDone(log, active) || (active === 'review' && !!drill.drill && !drill.item))
  const upcoming = active ? after(active) : undefined
  const goalOf = (kind: StepKind) => log.goals?.[kind] ?? 0
  const preparing = !!loadingChapter || (!!requested && !welcome)

  return {
    level,
    history: tsume.history,
    log,
    steps,
    total: { done: steps.length - open.length, goal: steps.length },
    now: active && { place: steps.indexOf(active) + 1, done: Math.min(goalOf(active), log.done[active] ?? 0), goal: goalOf(active) },
    active,
    done,
    upcoming,
    finished: done && open.length === 0,
    resting: mode === 'drill' ? !drill.item : mode !== 'lesson' || lesson.done,
    request: () => {
      asked.current = true
      setRequested(true)
    },
    dismiss: () => setRequested(false),
    chooseOpening: () => enter('lesson', chooseFirst),
    end: () => {
      loadingChapter?.abort()
      setLoadingChapter(null)
      setRequested(false)
      setStep(null)
    },
    advance: () => (upcoming ? start(upcoming) : setStep(null)),
    oneMore,
    onePuzzle: knowsMate(level) ? onePuzzle : undefined,
    summary,
    setSummary,
    preparing,
    waiting: preparing || (started && !!step && mode !== STEP_MODE[step]),
    gameFinished: logGame,
  }
}

export type Training = ReturnType<typeof useTraining>
