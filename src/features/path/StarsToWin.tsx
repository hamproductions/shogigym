import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Stars } from '@/app/modes/lesson/finish/Stars'
import { courseProgress } from '@/app/practice'
import type { LessonMode } from '@/app/types'
import { Marks } from '@/app/ui/SideMark'
import { SubHeading } from '@/app/panels/panels.styles'
import type { Course } from '@/utils/model'
import { MOST_STARS, chapterStars, starsOf } from './chapterStars'
import { RowButton, StationName } from './path.styles'
import type { Entry, Library } from './useLibrary'

const SHOWN = 2

type StarsToWinProps = { library: Library; entries: Entry[]; onOpen: (course: Course, mode: LessonMode) => void }

export function StarsToWin({ library, entries, onOpen }: StarsToWinProps) {
  const { t } = useTranslation()
  const chapters = entries.flatMap(({ setup, courses }) => courses.map((course) => ({ setup, course, stars: chapterStars(course.id) })))
  const { won, all } = starsOf(chapters.map(({ course }) => course))
  if (won === all) return null
  const open = chapters
    .flatMap(({ stars, ...chapter }) => (stars && stars < MOST_STARS ? [{ ...chapter, stars }] : []))
    .toSorted((a, b) => a.stars - b.stars)
    .slice(0, SHOWN)
  return (
    <>
      <SubHeading data-spaced>{t('path.stars.left', { count: all - won })}</SubHeading>
      {open.map(({ setup, course, stars }) => (
        <RowButton
          key={course.id}
          mt="2"
          css={{ gridTemplateColumns: 'minmax(0, 1fr) auto', pl: '3' }}
          onClick={() => onOpen(course, courseProgress(course).total ? 'quiz' : 'study')}
        >
          <StationName css={{ fontSize: 'sm' }}>
            <Marks>{library.chapterName(course, setup)}</Marks>
          </StationName>
          <styled.span>
            <Stars count={stars} size="sm" still />
          </styled.span>
        </RowButton>
      ))}
    </>
  )
}
