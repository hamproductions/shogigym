import { styled } from 'styled-system/jsx'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import type { Course } from '@/utils/model'
import { chapterBoard } from './chapterBoard'

const Frame = styled('span', {
  base: {
    display: 'grid',
    placeItems: 'center',
    flex: 'none',
    w: '88px',
    h: '96px',
    maxH: '96px',
    overflow: 'hidden',
    borderRadius: 'md',
    bg: 'surface.2',
  },
})

/** A small picture beside a chapter's name. The space is kept while the chapter is still loading. */
export const ChapterPicture = ({ course }: { course: Course | undefined }) => (
  <Frame aria-hidden="true">{course && <MiniBoard board={chapterBoard(course)} label="" />}</Frame>
)
