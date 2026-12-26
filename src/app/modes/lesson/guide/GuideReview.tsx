import { useTranslation } from 'react-i18next'
import { Grid, styled } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { moveGloss } from '@/app/pieces'
import { Button } from '@/app/ui/Button'
import { FlipMarks } from '@/app/ui/SideMark'
import { moveText } from '@/utils/shogi'
import type { Text } from '@/data/strategies'
import type { Course } from '@/utils/model'
import { ChapterFinish } from '../finish/ChapterFinish'
import type { Lesson } from '../useLesson'
import type { SideLine } from './script'

type Props = {
  course: Course
  lesson: Lesson
  check?: { question: Text; answer: Text }
  shuffle?: (() => void) | null
  end: boolean
  lines: SideLine[]
  playSlot: HTMLDivElement | null
  onVisit: (line: SideLine) => void
}

export function GuideReview({ lines, onVisit, ...props }: Props) {
  const { t, i18n } = useTranslation()
  const { sfens, flipped } = useSession()
  return (
    <ChapterFinish {...props} covered={lines}>
      {lines.length > 0 && (
        <styled.details
          mt={props.lesson.compact ? '0' : '2'}
          mb={props.lesson.compact ? '2' : '0'}
          scrollMarginTop="2"
          scrollMarginBottom="24"
          onToggle={(event) => {
            if (event.currentTarget.open) event.currentTarget.scrollIntoView({ block: 'nearest' })
          }}
        >
          <styled.summary minH="11" pr="6" scrollMarginBottom="24" alignContent="center" fontWeight="bold" cursor="pointer">
            {t('guide.otherLine')}
          </styled.summary>
          <Grid gap="1">
            {lines.map((line) => {
              const { at, ply, move } = line
              const name = i18n.language === 'ja' ? moveText(sfens[ply], move) : moveGloss(sfens[ply], move)
              return (
                <Button key={at} minH="11" h="auto" whiteSpace="normal" justifyContent="start" onClick={() => onVisit(line)}>
                  <FlipMarks flipped={flipped}>{t('guide.alternative', { ply: ply + 1, move: name })}</FlipMarks>
                </Button>
              )
            })}
          </Grid>
        </styled.details>
      )}
    </ChapterFinish>
  )
}
