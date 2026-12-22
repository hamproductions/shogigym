import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { Button } from '@/app/ui/Button'
import { FlipMarks } from '@/app/ui/SideMark'
import type { ShownMistake } from '@/utils/mistake'
import { sideMark } from '@/utils/notation'
import { moveText } from '@/utils/shogi'
import { Box, Grid, styled } from 'styled-system/jsx'
import { SquareText } from './SquareText'
import type { Lesson } from './useLesson'

export function QuestionCard({ lesson, mistake, onBack }: { lesson: Lesson; mistake: ShownMistake | null; onBack?: () => void }) {
  const { t } = useTranslation()
  const { liveSfen, flipped, userSide } = useSession()
  const card = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const frame = requestAnimationFrame(() => card.current?.scrollIntoView({ block: 'nearest' }))
    return () => cancelAnimationFrame(frame)
  }, [lesson.question, mistake])
  return (
    <Grid
      ref={card}
      gap="2"
      mt="4"
      p="4"
      borderRadius="lg"
      bg="accent.soft"
      boxShadow="inset 0 0 0 1px {colors.accent}"
      _narrow={{ order: '-4', mt: '0', mb: '3' }}
    >
      <styled.span minH="5" color={mistake ? 'danger' : 'accent.text'} fontSize="sm" fontWeight="bold" role="status">
        {lesson.checking ? (
          t('lesson.checkingThatMove')
        ) : (
          <FlipMarks flipped={flipped}>
            {mistake ? t('lesson.notThatOne', { move: moveText(liveSfen, mistake.usi) }) : t('lesson.questionFor', { side: sideMark(userSide) })}
          </FlipMarks>
        )}
      </styled.span>
      <styled.strong fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="normal">
        <SquareText text={lesson.question!} />
      </styled.strong>
      <Box display="flex" flexWrap="wrap" gap="2">
        <Button minH="11" onClick={lesson.hintQuestion}>
          {t('lesson.whichPiece')}
        </Button>
        <Button minH="11" onClick={lesson.revealQuestion}>
          {t('lesson.showTheMove')}
        </Button>
        {onBack && (
          <Button minH="11" variant="ghost" onClick={onBack} aria-keyshortcuts="ArrowLeft">
            ‹ {t('lesson.backOne')}
          </Button>
        )}
      </Box>
    </Grid>
  )
}
