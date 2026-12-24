import { styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Marks } from '@/app/ui/SideMark'
import { LibEn, LibJa, ProgressLine, SetupButton, SetupGo, StageNumber, Tag } from '@/app/modes/lesson/lesson.styles'
import type { StrategyPage } from '@/data/curriculum'
import type { Text } from '@/data/strategies'
import { prefetchCourses, type Course } from '@/utils/model'
import { lower } from './names'
import type { Entry, Library } from './useLibrary'

const percent = (value: number) => `${value * 100}%`

const Tail = ({ library, courses }: { library: Library; courses: Course[] }) => (
  <>
    {courses.length > 0 && courses.every(({ id }) => library.finished.has(id)) ? (
      <SetupGo role="img" aria-label={library.ja ? '読み終えました' : 'Done'} color="success">
        <Icon name="check" size={20} />
      </SetupGo>
    ) : (
      <SetupGo aria-hidden="true">›</SetupGo>
    )}
    <ProgressLine style={{ width: percent(library.progressOf(courses)) }} />
  </>
)

type EntryProps = { library: Library; entry: Entry; onOpen: (setup: string) => void }

export function SetupCard({ library, entry: { setup, courses }, index, label = library.name(setup), onOpen }: EntryProps & { index?: number; label?: string }) {
  const defending = courses.length > 0 && courses.every((course) => course.notesFromOpponentView)
  return (
    <SetupButton onPointerEnter={() => prefetchCourses(courses)} onFocus={() => prefetchCourses(courses)} onClick={() => onOpen(setup.id)}>
      <LibJa>
        {index !== undefined && <StageNumber>{index + 1}</StageNumber>}
        <Marks>{label}</Marks>
        {defending && <Tag>{library.ja ? '受ける側' : 'Defending side'}</Tag>}
      </LibJa>
      <LibEn>{library.chapterCount(courses.length)}</LibEn>
      <Tail library={library} courses={courses} />
    </SetupButton>
  )
}

export function ResultCard({ library, entry: { setup, courses }, query, onOpen }: EntryProps & { query: string }) {
  const named = lower(`${setup.ja} ${setup.name}`).includes(query)
  const chapter = named ? undefined : courses.find((course) => lower(`${course.title} ${course.titleEn ?? ''}`).includes(query))
  return (
    <SetupButton found onClick={() => onOpen(setup.id)}>
      <LibJa>
        <Marks>{library.fullName(setup)}</Marks>
      </LibJa>
      <LibEn>
        <Marks>{library.homeOf(setup).label}</Marks>
      </LibEn>
      {chapter && (
        <styled.span color="fg.muted" fontSize="xs" fontStyle="italic">
          <Marks>{library.ja ? chapter.title : (chapter.titleEn ?? chapter.title)}</Marks>
        </styled.span>
      )}
      <LibEn>{library.chapterCount(courses.length)}</LibEn>
      <Tail library={library} courses={courses} />
    </SetupButton>
  )
}

export function TutorialCard({ library, entry: { setup, courses }, label, onOpen }: EntryProps & { label: Text }) {
  return (
    <SetupButton onClick={() => onOpen(setup.id)}>
      <LibJa>
        <Marks>{library.text(label)}</Marks>
        <Tag>{library.ja ? '入門' : 'Tutorial'}</Tag>
      </LibJa>
      <LibEn>
        <Marks>{library.name(setup)}</Marks> · {library.chapterCount(courses.length)}
      </LibEn>
      <Tail library={library} courses={courses} />
    </SetupButton>
  )
}

export function PageCard({ library, page, onOpen }: { library: Library; page: StrategyPage; onOpen: (page: string) => void }) {
  return (
    <SetupButton onClick={() => onOpen(page.id)}>
      <LibJa>{library.text(page.name)}</LibJa>
      <LibEn>{library.text(page.about)}</LibEn>
      <Tail library={library} courses={library.entriesOf(page.units).flatMap(({ courses }) => courses)} />
    </SetupButton>
  )
}
