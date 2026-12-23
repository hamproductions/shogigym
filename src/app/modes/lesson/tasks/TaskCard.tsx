import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { Box, Flex, Grid, styled } from 'styled-system/jsx'
import { Stars } from '../finish/Stars'
import { BoardPad } from './BoardPad'
import type { TaskRun } from './useTask'

const Dot = styled('i', {
  base: { w: '3', h: '3', borderRadius: 'full', border: '1.5px solid {colors.success}', '&[data-found]': { bg: 'success' } },
})

function Progress({ run }: { run: TaskRun }) {
  const { t } = useTranslation()
  const { task, found, moves } = run
  if (!task) return null
  const total = task.squares.length
  const collect = task.kind === 'collect'
  if (total === 1 && !collect) return null
  return (
    <Flex align="center" flexWrap="wrap" gap="2" minH="1.5em" fontSize="sm" fontVariantNumeric="tabular-nums">
      {total > 1 && (
        <>
          <Flex gap="1" aria-hidden="true">
            {task.squares.map((square, i) => (
              <Dot key={square} data-found={i < found || undefined} />
            ))}
          </Flex>
          <b>{t('tasks.found', { found, total })}</b>
        </>
      )}
      {collect && moves > 0 && <styled.span color="fg.muted">{t('tasks.moves', { moves, best: task.best })}</styled.span>}
    </Flex>
  )
}

export function TaskCard({ run, onBack }: { run: TaskRun; onBack?: () => void }) {
  const { t } = useTranslation()
  const card = useRef<HTMLDivElement>(null)
  const done = useRef<HTMLElement>(null)
  const { task, open, miss, wrong, moves, showing, stars, fresh } = run
  useEffect(() => {
    if (!open) return
    const frame = requestAnimationFrame(() => card.current?.scrollIntoView({ block: 'nearest' }))
    return () => cancelAnimationFrame(frame)
  }, [open, task])
  useEffect(() => {
    if (open || !fresh) return
    if (document.activeElement === document.body) card.current?.focus({ preventScroll: true })
    const frame = requestAnimationFrame(() => done.current?.scrollIntoView({ block: 'nearest' }))
    return () => cancelAnimationFrame(frame)
  }, [open, fresh])
  if (!task) return null
  const collect = task.kind === 'collect'
  const status = open ? (miss ?? t(showing ? 'tasks.watch' : 'tasks.yourTurn')) : t(!fresh ? 'tasks.doneBefore' : stars ? 'tasks.solved' : 'tasks.shown')
  return (
    <Grid
      ref={card}
      data-task-card
      tabIndex={-1}
      position="relative"
      gap="2.5"
      p="4"
      borderRadius="lg"
      outline="none"
      bg={open ? 'accent.soft' : 'card'}
      boxShadow={open ? 'inset 0 0 0 1px {colors.accent}' : 'inset 0 0 0 1px {colors.success}'}
      _narrow={{ order: '-4', mb: '3' }}
    >
      <styled.span
        minH="calc(2em * {lineHeights.snug})"
        display="flex"
        alignItems="center"
        color={!open ? 'success' : wrong ? 'danger' : 'accent.text'}
        fontSize="sm"
        fontWeight="bold"
        lineHeight="snug"
        role="status"
      >
        {status}
      </styled.span>
      <styled.strong ref={done} fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="normal" scrollMarginTop="16" scrollMarginBottom="28">
        <Marks>{open ? run.prompt : run.done}</Marks>
      </styled.strong>
      {open ? <Progress run={run} /> : collect && !!stars && <Stars count={stars} />}
      <Box display="flex" flexWrap="wrap" gap="2">
        {open ? (
          <Button minH="11" disabled={showing} onClick={run.show}>
            {t('tasks.showMe')}
          </Button>
        ) : (
          <Button minH="11" variant="ghost" onClick={run.restart}>
            {t(collect && fresh && !!stars && stars < 3 ? 'tasks.forThree' : 'tasks.again')}
          </Button>
        )}
        {open && collect && moves > 0 && (
          <>
            <Button minW="11" minH="11" disabled={showing} onClick={run.undo} aria-label={t('tasks.undo')} title={t('tasks.undo')}>
              <Icon name="undo" size={16} />
            </Button>
            <Button minW="11" minH="11" disabled={showing} onClick={run.restart} aria-label={t('tasks.restart')} title={t('tasks.restart')}>
              <Icon name="reset" size={16} />
            </Button>
          </>
        )}
        {onBack && (
          <Button minH="11" variant="ghost" onClick={onBack} aria-keyshortcuts="ArrowLeft">
            ‹ {t('lesson.backOne')}
          </Button>
        )}
      </Box>
      {open && !showing && <BoardPad run={run} />}
    </Grid>
  )
}
