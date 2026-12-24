import { chaptersOf, openingChapter } from '@/app/path'
import { finishedChapters, type StrategyPage } from '@/data/curriculum'
import type { Course } from '@/utils/model'

export type PageStep = { course: Course; started: boolean }

/** The first chapter of a strategy page that is still unread. After the lessons of the own opening come its lines. */
export function nextStepOf(page: StrategyPage, main: string): PageStep | undefined {
  const finished = finishedChapters()
  const chapters = chaptersOf(page.units)
  const course = page.mains.includes(main) ? openingChapter(main, finished)?.course : chapters.find(({ id }) => !finished.has(id))
  return course && { course, started: chapters.some(({ id }) => finished.has(id)) }
}
