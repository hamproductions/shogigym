import { useEffect, useRef, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Square } from 'tsshogi'
import { useSession } from '@/app/hooks/session'
import { FlipMarks } from '@/app/ui/SideMark'
import { pieceWord } from '@/utils/coach/names'
import type { ShownMistake } from '@/utils/mistake'
import { sideMark } from '@/utils/notation'
import { moveText } from '@/utils/shogi'
import { Box, Grid, styled } from 'styled-system/jsx'
import { isFirstGame, readsNotation } from './guide/notation'
import { PromptButton } from './lesson.styles'
import { SquareText } from './SquareText'
import { BoardPad } from './tasks/BoardPad'
import type { Lesson } from './useLesson'

type FrameProps = {
  status: string
  checking: boolean
  wrong: boolean
  question?: string
  watch: ShownMistake | null
  onPiece: () => void
  onMove: () => void
  onBack?: () => void
  children?: ReactNode
}

export function QuestionFrame({ status, checking, wrong, question, watch, onPiece, onMove, onBack, children }: FrameProps) {
  const { t } = useTranslation()
  const { flipped, course, position, selection } = useSession()
  const picked = selection && (selection.from instanceof Square ? position.board.at(selection.from)?.type : selection.from)
  const selected =
    picked && !watch && !checking ? (course && !readsNotation(course) ? t('cards.selected') : t('learn.selectedPiece', { piece: pieceWord(picked) })) : status
  const heading = useRef<HTMLSpanElement>(null)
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
      css={onBack ? { '@media (max-width: 375px)': { p: '2' } } : undefined}
    >
      <styled.span ref={heading} minH="5" color={wrong ? 'danger' : 'accent.text'} fontSize={question ? 'sm' : 'md'} fontWeight="bold" role="status">
        <FlipMarks flipped={flipped}>{selected}</FlipMarks>
      </styled.span>
      {children}
      {question && (
        <styled.strong fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="normal">
          <SquareText text={question} />
        </styled.strong>
      )}
      <Box display="flex" flexWrap="wrap" gap="2">
        <PromptButton
          fitRow={!!onBack}
          disabled={checking}
          onClick={(event) => {
            onPiece()
            if (event.detail > 0) heading.current?.scrollIntoView({ block: 'nearest' })
          }}
        >
          {t('lesson.whichPiece')}
        </PromptButton>
        <PromptButton fitRow={!!onBack} disabled={checking} onClick={onMove}>
          {t('lesson.showTheMove')}
        </PromptButton>
        {onBack && (
          <PromptButton fitRow variant="ghost" onClick={onBack} aria-keyshortcuts="ArrowLeft">
            ‹ {t('lesson.backOne')}
          </PromptButton>
        )}
      </Box>
      <BoardPad />
    </Grid>
  )
}

export function QuestionCard({ lesson, mistake, onBack }: { lesson: Lesson; mistake: ShownMistake | null; onBack?: () => void }) {
  const { t } = useTranslation()
  const { course, liveSfen, userSide } = useSession()
  const verdict = mistake
    ? (lesson.aside ?? (course && !readsNotation(course) ? t('guide.notThatMove') : t('lesson.notThatOne', { move: moveText(liveSfen, mistake.usi) })))
    : t('lesson.questionFor', { side: sideMark(userSide) })
  return (
    <QuestionFrame
      status={lesson.checking ? t('lesson.checkingThatMove') : verdict}
      checking={lesson.checking}
      wrong={!!mistake && !lesson.aside}
      question={lesson.aside && isFirstGame(course) ? undefined : lesson.question}
      watch={mistake}
      onPiece={lesson.hintQuestion}
      onMove={lesson.revealQuestion}
      onBack={onBack}
    />
  )
}
