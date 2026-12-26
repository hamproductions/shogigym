import { styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Marks } from '@/app/ui/SideMark'
import { LibEn, LibJa, ProgressLine, SetupButton, SetupGo, StageNumber, Tag } from '@/app/modes/lesson/lesson.styles'
import type { StrategyPage } from '@/data/curriculum'
import type { Text } from '@/data/strategies'
import { prefetchCourses, type Course } from '@/utils/model'
import { spellMarks } from '@/utils/notation'
import { lower } from './names'
import type { Entry, Library } from './useLibrary'

const percent = (value: number) => `${value * 100}%`

const finished = (library: Library, courses: Course[]) => courses.length > 0 && courses.every(({ id }) => library.finished.has(id))

function cardName(library: Library, courses: Course[], ...parts: (string | undefined)[]) {
  if (finished(library, courses)) parts.push(library.ja ? '読み終えました' : 'Done')
  return spellMarks(parts.filter(Boolean).join(' '), library.ja ? 'ja' : 'en')
}

const Tail = ({ library, courses }: { library: Library; courses: Course[] }) => (
  <>
    {finished(library, courses) ? (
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
  const tag = defending ? (library.ja ? '受ける側' : 'Defending side') : undefined
  const count = library.chapterCount(courses.length)
  return (
    <SetupButton
      aria-label={cardName(library, courses, index !== undefined ? String(index + 1) : undefined, label, tag, count)}
      onPointerEnter={() => prefetchCourses(courses)}
      onFocus={() => prefetchCourses(courses)}
      onClick={() => onOpen(setup.id)}
    >
      <LibJa>
        {index !== undefined && <StageNumber>{index + 1}</StageNumber>}
        <Marks>{label}</Marks>
        {tag && <Tag>{tag}</Tag>}
      </LibJa>
      <LibEn>{count}</LibEn>
      <Tail library={library} courses={courses} />
    </SetupButton>
  )
}

export function ResultCard({ library, entry: { setup, courses }, query, onOpen }: EntryProps & { query: string }) {
  const named = lower(`${setup.ja} ${setup.name}`).includes(query)
  const chapter = named ? undefined : courses.find((course) => lower(`${course.title} ${course.titleEn ?? ''}`).includes(query))
  const title = library.fullName(setup)
  const home = library.homeOf(setup).label
  const match = chapter && (library.ja ? chapter.title : (chapter.titleEn ?? chapter.title))
  const count = library.chapterCount(courses.length)
  return (
    <SetupButton found aria-label={cardName(library, courses, title, home, match, count)} onClick={() => onOpen(setup.id)}>
      <LibJa>
        <Marks>{title}</Marks>
      </LibJa>
      <LibEn>
        <Marks>{home}</Marks>
      </LibEn>
      {match && (
        <styled.span color="fg.muted" fontSize="xs" fontStyle="italic">
          <Marks>{match}</Marks>
        </styled.span>
      )}
      <LibEn>{count}</LibEn>
      <Tail library={library} courses={courses} />
    </SetupButton>
  )
}

export function TutorialCard({ library, entry: { setup, courses }, label, onOpen }: EntryProps & { label: Text }) {
  const title = library.text(label)
  const tag = library.ja ? '入門' : 'Tutorial'
  const name = library.name(setup)
  const count = library.chapterCount(courses.length)
  return (
    <SetupButton aria-label={cardName(library, courses, title, tag, name, count)} onClick={() => onOpen(setup.id)}>
      <LibJa>
        <Marks>{title}</Marks>
        <Tag>{tag}</Tag>
      </LibJa>
      <LibEn>
        <Marks>{name}</Marks> · {count}
      </LibEn>
      <Tail library={library} courses={courses} />
    </SetupButton>
  )
}

export function PageCard({ library, page, onOpen }: { library: Library; page: StrategyPage; onOpen: (page: string) => void }) {
  const title = library.text(page.name)
  const about = library.text(page.about)
  const courses = library.entriesOf(page.units).flatMap(({ courses }) => courses)
  return (
    <SetupButton aria-label={cardName(library, courses, title, about)} onClick={() => onOpen(page.id)}>
      <LibJa>
        <Marks>{title}</Marks>
      </LibJa>
      <LibEn>
        <Marks>{about}</Marks>
      </LibEn>
      <Tail library={library} courses={courses} />
    </SetupButton>
  )
}
