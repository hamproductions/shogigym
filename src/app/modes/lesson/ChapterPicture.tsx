import { styled } from 'styled-system/jsx'
import { finishedChapters } from '@/data/curriculum'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import type { Course } from '@/utils/model'
import { chapterBoard } from './chapterBoard'
import { DoneSeal } from './finish/DoneSeal'

const Place = styled('span', { base: { position: 'relative', display: 'block', flex: 'none' } })

const Frame = styled('span', {
  base: {
    display: 'grid',
    placeItems: 'center',
    w: '88px',
    h: '96px',
    maxH: '96px',
    overflow: 'hidden',
    borderRadius: 'md',
    bg: 'surface.2',
  },
})

/** A small picture beside a chapter's name, with a seal once the chapter is finished. The space is kept while the chapter is still loading. */
export const ChapterPicture = ({ course }: { course: Course | undefined }) => (
  <Place>
    <Frame aria-hidden="true">{course && <MiniBoard board={chapterBoard(course)} label="" />}</Frame>
    {course && finishedChapters().has(course.id) && <DoneSeal on="picture" />}
  </Place>
)
