import { styled } from 'styled-system/jsx'
import { ChapterPicture } from '@/app/modes/lesson/ChapterPicture'
import { Stars } from '@/app/modes/lesson/finish/Stars'
import { Marks } from '@/app/ui/SideMark'
import type { Course } from '@/utils/model'
import { chapterStars } from './chapterStars'
import type { Entry, Library } from './useLibrary'

type ChapterListProps = { library: Library; entry: Entry; loaded: Course[] | null; onOpen: (course: Course) => void }

export function ChapterList({ library, entry: { setup, courses }, loaded, onOpen }: ChapterListProps) {
  return (
    <styled.ol role="list" display="grid" gap="1" m="{spacing.2} 0 0" p="0" listStyle="none">
      {courses.map((course, index) => (
        <li key={course.id}>
          <styled.button
            display="flex"
            alignItems="center"
            gap="3"
            w="100%"
            p="1.5"
            borderRadius="md"
            color="fg.default"
            fontSize="sm"
            textAlign="left"
            _hover={{ color: 'accent' }}
            onClick={() => onOpen(course)}
          >
            <ChapterPicture course={loaded?.[index]} />
            <styled.span flex="1" minW="0">
              <styled.span display="block" color="fg.muted" fontSize="xs" fontWeight="bold">
                {library.ja ? `第${index + 1}章` : `Chapter ${index + 1}`}
              </styled.span>
              <Marks>{library.chapterName(course, setup)}</Marks>
            </styled.span>
            {!!chapterStars(course.id) && <Stars count={chapterStars(course.id)!} size="sm" still />}
          </styled.button>
        </li>
      ))}
    </styled.ol>
  )
}
