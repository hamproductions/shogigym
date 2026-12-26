import { useEffect, useRef, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { Button } from '@/app/ui/Button'
import { FlipMarks } from '@/app/ui/SideMark'
import type { ShownMistake } from '@/utils/mistake'
import { sideMark } from '@/utils/notation'
import { moveText } from '@/utils/shogi'
import { Box, Grid, styled } from 'styled-system/jsx'
import { readsNotation } from './guide/notation'
import { SquareText } from './SquareText'
import { BoardPad } from './tasks/BoardPad'
import type { Lesson } from './useLesson'

type FrameProps = {
  status: string
  checking: boolean
  wrong: boolean
  question: string
  watch: ShownMistake | null
  onPiece: () => void
  onMove: () => void
  onBack?: () => void
  children?: ReactNode
}

export function QuestionFrame({ status, checking, wrong, question, watch, onPiece, onMove, onBack, children }: FrameProps) {
  const { t } = useTranslation()
  const { flipped } = useSession()
  const card = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (document.activeElement === document.body) card.current?.focus({ preventScroll: true })
    const frame = requestAnimationFrame(() => card.current?.scrollIntoView({ block: 'nearest' }))
    return () => cancelAnimationFrame(frame)
  }, [question, watch])
  return (
    <Grid
      ref={card}
      data-question-card
      tabIndex={-1}
      outline="none"
      gap="2"
      mt="4"
      p="4"
      borderRadius="lg"
      bg="accent.soft"
      boxShadow="inset 0 0 0 1px {colors.accent}"
      _narrow={{ order: '-4', mt: '0', mb: '3' }}
    >
      <styled.span minH="5" color={wrong ? 'danger' : 'accent.text'} fontSize="sm" fontWeight="bold" role="status">
        <FlipMarks flipped={flipped}>{status}</FlipMarks>
      </styled.span>
      {children}
      <styled.strong fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="normal">
        <SquareText text={question} />
      </styled.strong>
      <Box display="flex" flexWrap="wrap" gap="2">
        <Button minH="11" disabled={checking} onClick={onPiece}>
          {t('lesson.whichPiece')}
        </Button>
        <Button minH="11" disabled={checking} onClick={onMove}>
          {t('lesson.showTheMove')}
        </Button>
        {onBack && (
          <Button minH="11" variant="ghost" onClick={onBack} aria-keyshortcuts="ArrowLeft">
            ‹ {t('lesson.backOne')}
          </Button>
        )}
      </Box>
      <BoardPad />
    </Grid>
  )
}

export function QuestionCard({ lesson, mistake, onBack }: { lesson: Lesson; mistake: ShownMistake | null; onBack?: () => void }) {
  const { t } = useTranslation()
  const { course, liveSfen, userSide, selection } = useSession()
  const verdict = mistake
    ? (lesson.aside ?? (course && !readsNotation(course) ? t('guide.notThatMove') : t('lesson.notThatOne', { move: moveText(liveSfen, mistake.usi) })))
    : selection && course && !readsNotation(course)
      ? t('cards.selected')
      : t('lesson.questionFor', { side: sideMark(userSide) })
  return (
    <QuestionFrame
      status={lesson.checking ? t('lesson.checkingThatMove') : verdict}
      checking={lesson.checking}
      wrong={!!mistake && !lesson.aside}
      question={lesson.question!}
      watch={mistake}
      onPiece={lesson.hintQuestion}
      onMove={lesson.revealQuestion}
      onBack={onBack}
    />
  )
}
