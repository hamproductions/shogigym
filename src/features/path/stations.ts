import { askedUnits, chaptersOf, nextChapter } from '@/app/path'
import type { Level } from '@/app/types'
import { STAGES, STRATEGY_PAGES, onLessonPath, pageForMain, pathUnits, unitsForMain, type Stage } from '@/data/curriculum'
import { beatenOpponents, type Opponent, type Win } from '@/data/opponents'
import { opponentById } from './games'

export type StationState = 'done' | 'known' | 'current' | 'open' | 'ahead'
export type StationRival = { opponent: Opponent; win?: Win }
export type StationUnit = { unit: string; done: number; total: number }
export type Station = {
  stage: Stage
  index: number
  state: StationState
  ready: boolean
  undecided: boolean
  units: StationUnit[]
  done: number
  total: number
  rivals: StationRival[]
}

function unitsOfStage(stage: Stage, main: string | undefined, finished: Set<string>) {
  const own = main ? pageForMain(main) : undefined
  if (stage.id === 'first-strategy') {
    const [first] = main ? unitsForMain(main) : []
    return [...stage.units, ...(first ? [first] : [])]
  }
  if (stage.units.length) return pathUnits(stage)
  const pages = STRATEGY_PAGES.filter(({ id }) => stage.strategies?.includes(id)).map(({ id, units }) => ({
    id,
    units: units.filter((unit) => !onLessonPath(unit)),
  }))
  return pages.filter(({ id, units }) => id === own?.id || chaptersOf(units).some((course) => finished.has(course.id))).flatMap(({ units }) => units)
}

export function stationsOf(level: Level, main: string | undefined, finished: Set<string>): Station[] {
  const beaten = beatenOpponents()
  const next = nextChapter(level, main, finished)?.stage
  const now = STAGES.indexOf(next ?? STAGES.find(({ id }) => id === 'strategies')!)
  const reached = next ? now : STAGES.length - 1
  return STAGES.map((stage, index) => {
    const units = unitsOfStage(stage, main, finished).map((unit) => {
      const chapters = chaptersOf([unit])
      return { unit, done: chapters.filter(({ id }) => finished.has(id)).length, total: chapters.length }
    })
    const sum = (key: 'done' | 'total') => units.reduce((all, unit) => all + unit[key], 0)
    const [done, total] = [sum('done'), sum('total')]
    const asked = askedUnits(stage, finished)
    const undecided = stage.id === 'first-strategy' && !main
    const passed = total > 0 && done === total && !undecided
    const read = total > 0 && !undecided && units.every((entry) => entry.done === entry.total || (onLessonPath(entry.unit) && !asked.includes(entry.unit)))
    const known = stage.id === 'rules' && level === 'rules'
    const state = index === now ? 'current' : passed ? 'done' : known ? 'known' : index < now || done > 0 ? 'open' : 'ahead'
    const ready = (read || known) && (stage.units.length > 0 || index <= reached)
    return { stage, index, state, ready, undecided, units, done, total, rivals: stage.rivals.map((id) => ({ opponent: opponentById(id), win: beaten[id] })) }
  })
}

export const waitingRival = ({ ready, rivals }: Station) => (ready ? rivals.find(({ win }) => !win)?.opponent : undefined)
