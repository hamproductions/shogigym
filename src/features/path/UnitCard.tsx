import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { chapterBoard } from '@/app/modes/lesson/chapterBoard'
import { Marks } from '@/app/ui/SideMark'
import type { Course } from '@/utils/model'
import { starsOf } from './chapterStars'
import { RowButton, Small, StationName } from './path.styles'
import { StagePicture } from './StagePicture'
import type { Entry, Library } from './useLibrary'

type UnitCardProps = { library: Library; entry: Entry; picture?: Course; now?: boolean; onOpen: (setup: string) => void }

export const pictured = ({ courses }: Entry, finished: Set<string>) => courses.find(({ id }) => !finished.has(id)) ?? courses[0]

export function UnitCard({ library, entry: { setup, courses }, picture, now, onOpen }: UnitCardProps) {
  const { t } = useTranslation()
  const done = courses.filter(({ id }) => library.finished.has(id)).length
  const sealed = done > 0 && done === courses.length
  const { won, all } = starsOf(courses)
  return (
    <RowButton
      mt="2"
      aria-current={now ? 'step' : undefined}
      css={{ '&[aria-current]': { border: '2px solid {colors.accent}' } }}
      onClick={() => onOpen(setup.id)}
    >
      {picture ? <StagePicture board={chapterBoard(picture)} size={64} sealed={sealed} /> : <Box w="16" h="16" borderRadius="sm" bg="surface.2" />}
      <styled.span minW="0">
        <StationName>
          <Marks>{library.name(setup)}</Marks>
        </StationName>
        <Small>{done ? t('path.chapters', { done, total: courses.length }) : library.chapterCount(courses.length)}</Small>
        {all > 0 && <Small css={{ color: 'highlight', fontWeight: 'bold' }}>{t('path.stars.won', { won, all })}</Small>}
      </styled.span>
      <styled.span color="fg.muted" fontSize="xl" aria-hidden="true">
        ›
      </styled.span>
    </RowButton>
  )
}
