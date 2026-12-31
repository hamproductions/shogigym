import { useCallback, useEffect, useLayoutEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { useTranslation } from 'react-i18next'
import { Square, type PieceType } from 'tsshogi'
import type { BoardSession, SourceMarks } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import { rememberTask } from '@/app/modes/drill/taps'
import { noteMiss, noteSolved } from '@/features/piece-help/progress'
import { playSound } from '@/appearance/settings'
import { finishedChapters } from '@/data/curriculum'
import type { LessonTask } from '@/utils/curriculum'
import { afterLanding } from '@/utils/landings'
import { localizeSquares } from '@/utils/notation'
import { positionOf, promotionOptions, sideColor } from '@/utils/shogi'
import { collectStep, collectTargets, passedStar, starsFor, turnTo } from './collect'
import { missText, shake } from './feedback'
import { taskMarks } from './marks'
import { recordTask, subscribeTaskRecords, taskRecords } from './records'

const SETTLE_MS = 900
const SHOW_MOVE_MS = 750
const REST_MS = 100
const SHOW_TAP_MS = 260

type Phase = 'open' | 'showing' | 'solved' | 'closed'
type Miss = { square: string | null; text: string }
type Attempt = { id: string; phase: Phase; found: string[]; sfens: string[]; moves: string[]; miss: Miss | null; stars: number | null }

export type TaskSlot = { id: string; courseId: string; task: LessonTask } | null

export function useTask(session: BoardSession, slot: TaskSlot) {
  const { t, i18n } = useTranslation()
  const { liveSfen, userSide, selection, setSelection, promotion, setPromotion, registerTrial } = session
  const records = useSyncExternalStore(subscribeTaskRecords, taskRecords, taskRecords)
  const [attempt, setAttempt] = useState<Attempt | null>(null)
  const id = slot?.id ?? null
  const task = slot?.task ?? null
  const color = sideColor(userSide)
  const recorded = !!id && id in records

  const initial = useMemo<Attempt | null>(
    () => (id ? { id, phase: 'open', found: [], sfens: [turnTo(liveSfen, color)], moves: [], miss: null, stars: null } : null),
    [id, liveSfen, color],
  )
  const current = attempt && attempt.id === id ? attempt : initial && (recorded ? { ...initial, phase: 'closed' as const } : initial)
  const phase = current?.phase ?? 'closed'
  const sfens = current?.sfens
  const moves = current?.moves
  const open = phase === 'open' || phase === 'showing'
  const visible = !!task && phase !== 'closed'
  const passed = useMemo(() => !!slot && finishedChapters().has(slot.courseId), [slot])
  const at = useMemo(() => (task?.kind === 'collect' ? Square.newByUSI(moves?.at(-1)?.slice(2, 4) ?? task.piece) : null), [task, moves])
  const found = useMemo(
    () =>
      task?.kind === 'collect'
        ? task.squares.filter((usi) => moves?.some((move) => move.slice(2, 4) === usi))
        : phase === 'closed'
          ? (task?.squares ?? [])
          : (current?.found ?? []),
    [task, moves, phase, current?.found],
  )

  const finish = (done: Attempt, stars: number) => {
    recordTask(done.id, stars)
    if (task) rememberTask(done.id, task, done.sfens[0], stars > 0)
    noteSolved(done.id, stars > 0)
    setAttempt({ ...done, phase: 'solved', miss: null, stars })
    if (stars) playSound('right')
  }

  const step = (from: Attempt, usi: string) => {
    const sfen = collectStep(from.sfens.at(-1)!, usi)
    if (!sfen || task?.kind !== 'collect') return
    const next = { ...from, sfens: [...from.sfens, sfen], moves: [...from.moves, usi], miss: null }
    const complete = task.squares.every((square) => next.moves.some((move) => move.slice(2, 4) === square))
    if (complete) return finish(next, from.phase === 'showing' ? 0 : starsFor(next.moves.length, task.best))
    setAttempt(next)
  }

  const missed = (square: Square) => {
    if (!current || !task) return
    const position = positionOf(current.sfens.at(-1)!)
    setAttempt({ ...current, miss: { square: square.usi, text: missText(t, i18n.language, task, position, square, color) } })
    noteMiss(current.id)
    playSound('wrong')
    shake('.app-board-scene')
  }

  const press = (square: Square, from?: Square | PieceType) => {
    if (!current || !task || phase !== 'open') return
    setPromotion(null)
    if (task.kind === 'tap') {
      if (from !== undefined) return
      if (current.found.includes(square.usi)) return setAttempt({ ...current, miss: { square: null, text: t('tasks.already') } })
      if (!task.squares.includes(square.usi)) return missed(square)
      const next = { ...current, found: [...current.found, square.usi], miss: null }
      return next.found.length === task.squares.length ? finish(next, 3) : setAttempt(next)
    }
    if (!at || (from !== undefined && !(from instanceof Square && from.equals(at)))) return
    if (square.equals(at)) return current.miss ? setAttempt({ ...current, miss: null }) : undefined
    const position = positionOf(current.sfens.at(-1)!)
    if (!collectTargets(position, at).some((target) => target.equals(square)))
      return task.squares.includes(square.usi) && !found.includes(square.usi)
        ? setAttempt({ ...current, miss: { square: null, text: t('tasks.stepFirst') } })
        : missed(square)
    const options = promotionOptions(position, at, square)
    if (options.length > 1) return setPromotion(options)
    step(current, options[0].usi)
  }
  const pressNow = useLatest(press)
  const describeNow = useLatest(({ usi }: Square) => {
    if (!task?.squares.includes(usi)) return undefined
    if (task.kind === 'collect') return found.includes(usi) ? undefined : t('tasks.padStar')
    return found.includes(usi) ? t('tasks.padFound') : undefined
  })

  useLayoutEffect(() => {
    if (!visible || !sfens || !moves) return
    return registerTrial({
      base: liveSfen,
      sfens,
      moves,
      onSquare: (square, from) => pressNow.current(square, from),
      describe: (square) => describeNow.current(square),
      takes: () => phase === 'open',
    })
  }, [visible, phase, liveSfen, sfens, moves, registerTrial, pressNow, describeNow])

  useEffect(() => {
    if (!visible || promotion) return
    const wanted = phase === 'open' ? at : null
    const held = selection?.from instanceof Square ? selection.from : null
    if (wanted ? !held?.equals(wanted) : selection) setSelection(wanted && { from: wanted, color })
  }, [visible, phase, at, selection, promotion, color, setSelection])

  useEffect(() => {
    if (visible) return () => setSelection(null)
  }, [visible, id, setSelection])

  const shown = task?.kind === 'collect' ? (moves?.length ?? 0) : found.length
  const showNext = useLatest(() => {
    if (!current || !task) return
    if (task.kind === 'collect') {
      const usi = task.line?.[shown]
      return usi ? step(current, usi) : finish(current, 0)
    }
    const next = { ...current, found: task.squares.slice(0, shown + 1) }
    if (next.found.length === task.squares.length) finish(next, 0)
    else setAttempt(next)
  })
  useEffect(() => {
    if (phase !== 'showing') return
    return afterLanding(task?.kind === 'tap' ? SHOW_TAP_MS : SHOW_MOVE_MS, () => showNext.current(), task?.kind === 'tap' ? 0 : REST_MS)
  }, [phase, shown, task, showNext])

  useEffect(() => {
    if (phase !== 'solved' || task?.kind !== 'tap') return
    const timer = setTimeout(() => setAttempt((last) => last && { ...last, phase: 'closed' }), SETTLE_MS)
    return () => clearTimeout(timer)
  }, [phase, id, task])

  const sfen = sfens?.at(-1) ?? liveSfen
  const passedBy = useMemo(() => {
    if (phase !== 'open' || !at || !moves?.length || task?.kind !== 'collect') return
    return passedStar(
      positionOf(sfen),
      at,
      task.squares.filter((star) => !found.includes(star)),
    )
  }, [phase, at, moves, task, sfen, found])
  const missSquare = current?.miss?.square ?? null
  const decorate = useCallback(
    (reading: SourceMarks) => (task ? taskMarks(task, { sfen, found, moved: !!moves?.length, miss: missSquare }, reading) : reading),
    [task, sfen, found, moves, missSquare],
  )

  const localText = (kind: 'prompt' | 'done') => (!task ? '' : i18n.language === 'ja' ? task[kind].ja : localizeSquares(task[kind].en))
  const restartWith = (next: Partial<Attempt>) => {
    setPromotion(null)
    if (initial) setAttempt({ ...initial, ...next })
  }

  return {
    id,
    task,
    open,
    visible,
    marked: visible || task?.kind === 'tap',
    blocking: open && !recorded && !passed,
    showing: phase === 'showing',
    prompt: localText('prompt'),
    done: localText('done'),
    miss: passedBy ? t(`tasks.passed.${passedBy}`) : (current?.miss?.text ?? null),
    passedBy,
    wrong: !!missSquare,
    taken: found,
    found: found.length,
    moves: moves?.length ?? 0,
    stars: current?.stars ?? (id ? (records[id] ?? null) : null),
    fresh: current?.stars != null,
    decorate,
    sfen,
    press,
    commit: (usi: string) => {
      setPromotion(null)
      if (current && phase === 'open' && at?.usi === usi.slice(0, 2)) step(current, usi)
    },
    undo: () => {
      setPromotion(null)
      if (current)
        setAttempt({ ...current, sfens: current.sfens.slice(0, Math.max(1, current.sfens.length - 1)), moves: current.moves.slice(0, -1), miss: null })
    },
    restart: () => restartWith({}),
    show: () => restartWith({ phase: 'showing' }),
    nudge: () => {
      if (current && phase === 'open') setAttempt({ ...current, miss: { square: null, text: t('tasks.doItFirst') } })
      shake('[data-task-card]')
    },
  }
}

export type TaskRun = ReturnType<typeof useTask>
