import { courseProgress } from '@/app/practice'
import { chapterNameOf, lower } from './names'
import { useSettings } from '@/appearance/settings'
import { finishedChapters } from '@/data/curriculum'
import type { Tutorial } from '@/data/tutorials'
import type { Text } from '@/data/strategies'
import { coursesOf } from '@/utils/book'
import { SETUPS, type Course, type Setup } from '@/utils/model'
import { setupNames } from '@/app/modes/lesson/setupNames'

export type Entry = { setup: Setup; courses: Course[] }

export function useLibrary() {
  const { lang } = useSettings()
  const ja = lang === 'ja'
  const all: Entry[] = SETUPS.map((setup) => ({ setup, courses: coursesOf(setup.courseIds) })).filter((entry) => entry.courses.length || entry.setup.path)
  const byId = new Map(all.map((entry) => [entry.setup.id, entry]))
  const unitEntry = (unit: string) => byId.get(`lesson-${unit}`)
  const text = (value: Text) => (ja ? value.ja : value.en)
  const names = setupNames(ja)
  const finished = finishedChapters()
  const progressOf = (courses: Course[]) => {
    const quiz = courses.map(courseProgress).reduce((a, b) => ({ learned: a.learned + b.learned, total: a.total + b.total }), { learned: 0, total: 0 })
    const read = courses.filter((course) => finished.has(course.id)).length
    return courses.length ? Math.max(read / courses.length, quiz.total ? quiz.learned / quiz.total : 0) : 0
  }
  return {
    ja,
    text,
    ...names,
    all,
    finished,
    progressOf,
    unitEntry,
    entriesOf: (units: string[]) => units.flatMap((unit) => unitEntry(unit) ?? []),
    tutorialEntry: ({ setup, unit }: Tutorial) => (setup ? byId.get(setup) : unit ? unitEntry(unit) : undefined),
    chapterName: (course: Course, setup: Setup) => chapterNameOf(ja ? course.title : (course.titleEn ?? course.title), names.name(setup)),
    chapterCount: (count: number) => (ja ? `${count} 章` : `${count} ${count === 1 ? 'chapter' : 'chapters'}`),
    matches: (value: Text, query: string) => [value.ja, value.en].some((name) => lower(name).includes(query)),
  }
}

export type Library = ReturnType<typeof useLibrary>
