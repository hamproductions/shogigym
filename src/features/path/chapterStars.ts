import { useEffect } from 'react'
import { sharedStore } from '@/utils/sharedStore'

export const MOST_STARS = 3

const store = sharedStore<Record<string, number>>('joseki-practice:chapter-stars:v1', (saved) => saved as Record<string, number>)

export const chapterStars = (course: string): number | undefined => store.get()[course]

export function useKeptStars(course: string, stars: number) {
  useEffect(() => {
    if (stars > 0) store.change((kept) => ((kept[course] ?? 0) >= stars ? kept : { ...kept, [course]: stars }))
  }, [course, stars])
}

export function starsOf(courses: { id: string }[]) {
  const counted = courses.flatMap(({ id }) => chapterStars(id) ?? [])
  return { won: counted.reduce((sum, stars) => sum + stars, 0), all: counted.length * MOST_STARS }
}
