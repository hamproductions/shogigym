import { useEffect, useRef, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Square } from 'tsshogi'
import { useSession } from '@/app/hooks/session'
import { squareName } from '@/utils/notation'
import { positionOf, sideColor } from '@/utils/shogi'
import { styled } from 'styled-system/jsx'
import { pieceName } from './feedback'
import type { TaskRun } from './useTask'

const ARROWS: Record<string, [number, number]> = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
const inside = (value: number) => Math.min(9, Math.max(1, value))

export function BoardPad({ run }: { run: TaskRun }) {
  const { t, i18n } = useTranslation()
  const { flipped, promotion, userSide } = useSession()
  const pad = useRef<HTMLButtonElement>(null)
  const last = useRef(new Square(5, 5))
  const choosing = useRef(false)
  const { pointer, setPointer, task, sfen } = run

  useEffect(() => {
    if (promotion && document.activeElement === pad.current) {
      choosing.current = true
      document.querySelector<HTMLButtonElement>(`[role="dialog"][aria-label="${t('app.promote')}"] button`)?.focus()
    } else if (!promotion && choosing.current) {
      choosing.current = false
      pad.current?.focus()
    }
  }, [promotion, t])
  useEffect(() => () => setPointer(null), [setPointer])

  const point = (square: Square) => {
    last.current = square
    setPointer(square)
  }
  const onKeyDown = (event: KeyboardEvent) => {
    const arrow = ARROWS[event.key]
    if (!arrow && event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    event.stopPropagation()
    const at = last.current
    if (!arrow) return run.press(at)
    const way = flipped ? -1 : 1
    point(new Square(inside(at.file + arrow[0] * way), inside(at.rank + arrow[1] * way)))
  }

  const describe = (square: Square) => {
    const piece = positionOf(sfen).board.at(square)
    const answer = task?.kind === 'collect' && task.squares.includes(square.usi) && !run.taken.includes(square.usi)
    const parts = [
      piece
        ? t(piece.color === sideColor(userSide) ? 'tasks.padMine' : 'tasks.padTheirs', { piece: pieceName(piece.type, i18n.language) })
        : t('tasks.padEmpty'),
      ...(answer ? [t('tasks.padStar')] : []),
      ...(task?.kind === 'tap' && run.taken.includes(square.usi) ? [t('tasks.padFound')] : []),
    ]
    return t('tasks.padSquare', { square: squareName(square), content: parts.join(' ') })
  }

  return (
    <>
      <styled.button
        ref={pad}
        type="button"
        data-board-pad
        aria-describedby="task-pad-help"
        display="flex"
        flexWrap="wrap"
        columnGap="2"
        w="100%"
        p="{spacing.2} {spacing.3}"
        border="1px dashed {colors.border.strong}"
        borderRadius="md"
        color="fg.muted"
        fontSize="xs"
        textAlign="left"
        css={{ '&:not(:focus-visible)': { srOnly: true } }}
        onFocus={() => setPointer(last.current)}
        onBlur={() => setPointer(null)}
        onKeyDown={onKeyDown}
      >
        <styled.b fontWeight="bold">{pointer ? describe(pointer) : t('tasks.pad')}</styled.b>
        <span id="task-pad-help">{t('tasks.padHelp')}</span>
      </styled.button>
      <styled.span srOnly role="status">
        {pointer ? describe(pointer) : ''}
      </styled.span>
    </>
  )
}
