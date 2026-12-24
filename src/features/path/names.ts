import type { Entry } from './useLibrary'

export const lower = (text: string) => text.normalize('NFKC').toLowerCase()

export const chapterNameOf = (title: string, unit: string) => (title.startsWith(`${unit}: `) ? title.slice(unit.length + 2) : title)

export function matchScore({ setup, courses }: Entry, query: string) {
  const names = [lower(setup.ja), lower(setup.name)]
  if (names.some((name) => name === query)) return 100
  if (names.some((name) => name.startsWith(query))) return 80
  if (names.some((name) => name.includes(query))) return 60
  return courses.some((course) => lower(`${course.title} ${course.titleEn ?? ''}`).includes(query)) ? 30 : 0
}
