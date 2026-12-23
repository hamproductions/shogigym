import { useMemo } from 'react'
import { useLoadedCourses, type Course } from '@/utils/model'
import { noteOf, type Learned } from './entries'

const NONE: Course[] = []

export function useNote(entry: Learned, wanted: boolean) {
  const courses = useMemo(() => (wanted ? [entry.course] : NONE), [entry, wanted])
  const loaded = useLoadedCourses(courses)?.[0]
  return useMemo(() => (loaded ? noteOf({ ...entry, course: loaded }) : undefined), [entry, loaded])
}
