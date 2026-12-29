import type { Mode } from '@/app/types'
import type { ReviewQueue } from '@/app/practice'
import type { Lesson } from '@/app/modes/lesson/useLesson'
import type { Drill } from '@/app/modes/drill/useDrill'
import type { TesujiTrainer } from '@/app/modes/tesuji/useTesuji'
import type { Tsume } from '@/app/modes/tsume/useTsume'
import type { MateRound } from '@/features/is-it-mate/useMateRound'
import type { SheetRecaller } from '@/features/sheets/useSheetRecall'
import { loadChecks } from '@/features/is-it-mate/positions'
import { loadSheetIndex, loadSheet, recallCards } from '@/features/sheets/useSheets'
import { savedRound } from '@/features/sheets/recallRound'
import { openSeats, SEATS } from '@/features/switch-seats/seats'
import { dueMates, loadProblems } from '@/app/modes/tsume/problems'
import { MATE_GROUPS } from '@/app/modes/tsume/firstMates'
import { loadTricks } from '@/app/modes/tesuji/firstTricks'
import { trickFilter, trickOf, ROUND, SWAPS } from '@/app/modes/tesuji/pick'
import { tactics } from '@/app/modes/tesuji/progress'
import { loadTesujiDrills, tesujiKinds } from '@/app/tesujiDrills'
import { setupOfUnit } from '@/app/path'
import { openLearn } from '@/app/modes/lesson/learnView'
import { strategyPage } from '@/data/curriculum'
import { loadPlan, loadedPlan } from '@/utils/plans'
import { courseById, loadCatalog, loadCourse } from '@/utils/model'

export type Trainers = {
  mode: Mode
  courseId?: string
  resumeLesson: (id: string) => boolean
  lesson: Lesson
  tsume: Tsume
  tesuji: TesujiTrainer
  drill: Drill
  mateRound: MateRound
  recall: SheetRecaller
}

const keys = ['lesson', 'course', 'sheet', 'set', 'plan'] as const
type Key = (typeof keys)[number]
const queues: ReviewQueue[] = ['today', 'due', 'new', 'difficult', 'mistakes', 'pieces']
const lengths = [1, 3, 5, 7, 'all'] as const

export function studyLink(slug: string | undefined, search: string) {
  if (!search) return
  const query = new URLSearchParams(search)
  const names = keys.filter((name) => query.has(name))
  if (names.length !== 1) return
  const key = names[0]
  const values = query.getAll(key)
  const id = values[0]
  if (!id || values.length !== 1) return
  if (slug === 'openings' && (key === 'lesson' || key === 'course')) return { mode: 'lesson', key, id } as const
  if (slug === 'tesuji' && (key === 'sheet' || key === 'set')) return { mode: 'tesuji', key, id } as const
  if (slug === 'tsume' && key === 'set') return { mode: 'tsume', key, id } as const
  if (slug === 'review' && (key === 'set' || key === 'plan')) return { mode: 'drill', key, id } as const
}

export type StudyLink = NonNullable<ReturnType<typeof studyLink>>

const queryFor = (key: Key, id?: string) => (id ? '?' + new URLSearchParams({ [key]: id }) : '')

export function withStudySearch(search: string, query: string) {
  const params = new URLSearchParams(search)
  for (const key of keys) params.delete(key)
  for (const [key, id] of new URLSearchParams(query)) params.set(key, id)
  return params.size ? '?' + params : ''
}

function mateSet(board: Tsume['tsume']) {
  if (!board) return
  if (board.source === 'due') return 'due'
  if (board.source !== 'length' && board.problem.group) return board.problem.group
  return String(board.length)
}

export function studySearch({ mode, courseId, tsume, mateRound, drill, tesuji, recall }: Trainers) {
  if (mode === 'lesson') return queryFor('course', courseId)
  if (mode === 'tsume') return queryFor('set', mateRound.active ? 'checks' : mateSet(tsume.tsume))
  if (mode === 'drill') {
    if (drill.drill?.queue === 'chart') return queryFor('plan', drill.plan?.id)
    return queryFor('set', drill.drill?.queue)
  }
  if (mode === 'tesuji') {
    if (recall.active) return recall.state?.sheet.id === 'mine' ? '' : queryFor('sheet', recall.state?.sheet.id)
    const filter = tesuji.drill?.filter
    return filter ? queryFor('set', trickOf(filter) ?? filter) : ''
  }
  return ''
}

type Begin = (trainers: Trainers, signal: AbortSignal) => void | Promise<unknown>

export async function prepareStudy({ mode, key, id }: StudyLink): Promise<Begin | undefined> {
  if (mode === 'lesson') {
    await loadCatalog()
    const target = key === 'lesson' ? setupOfUnit(id)?.courseIds[0] : id
    const course = target && courseById(target)
    if (!course) return
    await loadCourse(course)
    return ({ lesson, resumeLesson }, signal) => {
      openLearn('lessons')
      if (!resumeLesson(course.id)) return lesson.open(course, 'study', undefined, { signal })
    }
  }
  if (mode === 'drill') {
    if (key === 'plan') {
      if (!strategyPage(id)) return
      await loadPlan(id)
      if (loadedPlan(id)) return ({ drill }, signal) => drill.chart(id, signal)
      return
    }
    const queue = queues.find((name) => name === id)
    if (queue) return ({ drill }, signal) => drill.start(queue, signal)
    return
  }
  if (mode === 'tsume') {
    if (id === 'checks') {
      await loadChecks()
      return ({ mateRound }, signal) => {
        if (!mateRound.active) return mateRound.startLinked(signal)
      }
    }
    if (id === 'due') {
      if (!dueMates()) return
      await loadProblems()
      return ({ mode, tsume }, signal) => {
        if (mode !== 'tsume' || tsume.tsume?.source !== 'due') return tsume.follow(id, signal)
      }
    }
    if (MATE_GROUPS.some((group) => group.id === id))
      return ({ mode, tsume }) => {
        if (mode !== 'tsume' || mateSet(tsume.tsume) !== id) tsume.openGroup(id)
      }
    const length = lengths.find((n) => String(n) === id)
    if (!length) return
    await loadProblems()
    return ({ mode, tsume }, signal) => {
      if (mode === 'tsume' && mateSet(tsume.tsume) === id) return
      return tsume.start(length, undefined, false, signal)
    }
  }
  if (key === 'sheet') {
    if (!(await loadSheetIndex()).some((row) => row.id === id && row.recall)) return
    if (!recallCards(await loadSheet(id)).length) return
    return ({ recall }, signal) => {
      const saved = savedRound()
      return recall.start(id, saved?.id === id ? saved : undefined, signal)
    }
  }
  const tricks = await loadTricks()
  const trick = tricks.find((row) => row.id === id)
  if (id === SEATS) {
    await loadCatalog()
    if (!openSeats().length) return
  }
  if (id === 'mine' && !tactics().owned.length) return
  if (!trick && ![SWAPS, ROUND, SEATS, 'first', 'all', 'mine'].includes(id)) {
    await loadTesujiDrills()
    if (!tesujiKinds().includes(id)) return
  }
  return ({ tesuji, recall }, signal) => {
    recall.stop()
    return tesuji.startLinked(trick ? trickFilter(id) : id, signal)
  }
}
