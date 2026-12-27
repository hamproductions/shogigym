import { useEffect, useRef, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { Box, Flex, Grid, styled } from 'styled-system/jsx'
import { Stars } from '../finish/Stars'
import { PromptButton } from '../lesson.styles'
import { BoardPad } from './BoardPad'
import type { TaskRun } from './useTask'

const keepWords = (text: string) => text.replaceAll('マス', 'マ\u2060ス').replace(/([1-9１-９])(?=[一二三四五六七八九])/g, '$1\u2060')

const BAR = 80

const Dot = styled('i', {
  base: { w: '3', h: '3', borderRadius: 'full', border: '1.5px solid {colors.success}', '&[data-found]': { bg: 'success' } },
})

const Said = styled('span', {
  base: { gridArea: '1 / 1', '&[data-behind-rule]': { _narrow: { visibility: 'hidden' } } },
})

const Rule = styled('span', {
  base: {
    display: 'none',
    gridArea: '1 / 1',
    color: 'fg.default',
    fontWeight: 'regular',
    lineHeight: 'normal',
    _narrow: { display: 'block' },
    '&[data-covered]': { visibility: 'hidden' },
  },
})

function showWhole(card: HTMLElement | null) {
  const room = card?.closest('.app-panel-body')?.clientHeight ?? Infinity
  card?.scrollIntoView({ block: card.offsetHeight + BAR > room ? 'start' : 'end' })
}

function Progress({ run }: { run: TaskRun }) {
  const { t } = useTranslation()
  const { task, found, moves } = run
  if (!task) return null
  const total = task.squares.length
  const collect = task.kind === 'collect'
  const tight = !collect && total >= 3
  if (total === 1 && !collect) return null
  return (
    <Flex flex="1 0 100%" align="center" flexWrap="wrap" gap="2" minH="1.5em" fontSize="sm" fontVariantNumeric="tabular-nums" _narrow={{ flex: 'none' }}>
      {total > 1 && (
        <>
          <Flex
            gap="1"
            aria-hidden="true"
            _narrow={total > 4 ? { display: 'none' } : undefined}
            css={tight ? { '@media (max-width: 375px)': { gap: '0.5' } } : undefined}
          >
            {task.squares.map((square, i) => (
              <Dot key={square} data-found={i < found || undefined} css={tight ? { '@media (max-width: 375px)': { w: '2', h: '2' } } : undefined} />
            ))}
          </Flex>
          <b>{t('tasks.found', { found, total })}</b>
        </>
      )}
      {collect && moves > 0 && <styled.span color="fg.muted">{t('tasks.moves', { moves, best: task.best })}</styled.span>}
    </Flex>
  )
}

export function TaskCard({ run, rule, onBack }: { run: TaskRun; rule?: ReactNode; onBack?: () => void }) {
  const { t } = useTranslation()
  const card = useRef<HTMLDivElement>(null)
  const { task, open, miss, wrong, moves, showing, stars, fresh } = run
  useEffect(() => {
    if (!open) return
    if (document.activeElement === document.body) card.current?.focus({ preventScroll: true })
    const frame = requestAnimationFrame(() => card.current?.scrollIntoView({ block: 'nearest' }))
    return () => cancelAnimationFrame(frame)
  }, [open, task])
  useEffect(() => {
    if (open || !fresh) return
    if (document.activeElement === document.body) card.current?.focus({ preventScroll: true })
    const frame = requestAnimationFrame(() => showWhole(card.current))
    return () => cancelAnimationFrame(frame)
  }, [open, fresh])
  if (!task) return null
  const collect = task.kind === 'collect'
  const tap = open && task.kind === 'tap'
  const ruled = open && !!rule
  const covered = !!miss || showing
  const status = open ? (miss ?? t(showing ? 'tasks.watch' : 'tasks.yourTurn')) : t(!fresh ? 'tasks.doneBefore' : stars ? 'tasks.solved' : 'tasks.shown')
  return (
    <Grid
      ref={card}
      data-task-card
      data-open={open || undefined}
      tabIndex={-1}
      position="relative"
      gap="2.5"
      p="4"
      borderRadius="lg"
      outline="none"
      scrollMarginTop="2"
      scrollMarginBottom="20"
      bg={open ? 'accent.soft' : 'card'}
      boxShadow={open ? 'inset 0 0 0 1px {colors.accent}' : 'inset 0 0 0 1px {colors.success}'}
      _narrow={{ order: '-4', mb: '3' }}
      css={tap ? { '@media (max-width: 375px)': { p: '2', gap: '1', scrollMarginTop: '0', scrollMarginBottom: '0' } } : undefined}
    >
      <Flex align="center" justify="space-between" gap="2">
        <styled.span
          css={{ '[data-open] > * > &': { minH: 'calc(2em * {lineHeights.snug})' } }}
          flex="1"
          minW="0"
          display="grid"
          alignItems="center"
          color={!open ? 'success' : wrong ? 'danger' : 'accent.text'}
          fontSize="sm"
          fontWeight="bold"
          lineHeight="snug"
          role="status"
        >
          <Said data-behind-rule={(ruled && !covered) || undefined}>{status}</Said>
          {ruled && (
            <Rule data-covered={covered || undefined} css={tap ? { '@media (max-width: 375px)': { lineHeight: 'snug' } } : undefined}>
              {rule}
            </Rule>
          )}
        </styled.span>
        {!open && collect && !!stars && <Stars count={stars} />}
      </Flex>
      <styled.strong
        fontFamily="mincho"
        fontWeight="heavy"
        fontSize="lg"
        lineHeight="normal"
        css={tap ? { '@media (max-width: 375px)': { lineHeight: 'snug' } } : undefined}
      >
        <Marks>{keepWords(open ? run.prompt : run.done)}</Marks>
      </styled.strong>
      <Box display="flex" flexWrap="wrap" alignItems="center" gap="2">
        {open && <Progress run={run} />}
        {open && run.passedBy && (
          <Button minH="11" variant="primary" onClick={run.undo}>
            <Icon name="undo" size={16} />
            {t('tasks.undo')}
          </Button>
        )}
        {open ? (
          <PromptButton fitRow={tap && !!onBack} disabled={showing} onClick={run.show}>
            {t('tasks.showMe')}
          </PromptButton>
        ) : (
          <PromptButton variant="ghost" onClick={run.restart}>
            {t(collect && fresh && !!stars && stars < 3 ? 'tasks.forThree' : 'tasks.again')}
          </PromptButton>
        )}
        {open && collect && moves > 0 && (
          <>
            {!run.passedBy && (
              <PromptButton minW="11" disabled={showing} onClick={run.undo} aria-label={t('tasks.undo')} title={t('tasks.undo')}>
                <Icon name="undo" size={16} />
              </PromptButton>
            )}
            <PromptButton minW="11" disabled={showing} onClick={run.restart} aria-label={t('tasks.restart')} title={t('tasks.restart')}>
              <Icon name="reset" size={16} />
            </PromptButton>
          </>
        )}
        {onBack && (
          <PromptButton fitRow={tap} variant="ghost" onClick={onBack} aria-keyshortcuts="ArrowLeft">
            ‹ {t('lesson.backOne')}
          </PromptButton>
        )}
      </Box>
      {open && !showing && <BoardPad />}
    </Grid>
  )
}
