import { useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Color, PieceType } from 'tsshogi'
import { Box, Flex, styled } from 'styled-system/jsx'
import { useBakedPieces } from '@/app/hooks/useBakedPieces'
import { STAR_PATH } from '@/app/modes/lesson/finish/Stars'
import { recordTask } from '@/app/modes/lesson/tasks/records'
import { playSound } from '@/appearance/settings'
import { HALF_D, HALF_W, MARGIN, setBoardDims } from '@/rendering/board3d/dimensions'
import { CH, Koma, U } from '@/rendering/flatBoard'
import { ownSwipes } from '@/utils/ownSwipes'

const FIRST_TASK = 'lesson-rules-game-1:1-1'
const [COLUMN, ROW] = [6, 5]
const SLIDE_MS = 260

const Zone = styled('button', {
  base: {
    position: 'absolute',
    left: '0',
    right: '0',
    h: '50%',
    borderRadius: 'md',
    touchAction: 'none',
    _hover: { boxShadow: 'inset 0 0 0 2px {colors.accent}' },
    _focusVisible: { outline: '3px solid {colors.accent}', outlineOffset: '-3px' },
  },
})

export function FirstMove({ onMoved, children }: { onMoved: () => void; children?: ReactNode }) {
  setBoardDims()
  const { t } = useTranslation()
  const { baked } = useBakedPieces()
  const [pressed, setPressed] = useState(false)
  const [state, setState] = useState<'waiting' | 'held' | 'moved'>('waiting')
  const pawn = useRef<SVGGElement>(null)
  const grab = useRef<{ y: number; square: number } | null>(null)
  const [x, y] = [(MARGIN + COLUMN) * U, MARGIN * U + ROW * CH]
  const moved = state === 'moved'

  const place = (offset: number) => {
    if (pawn.current) pawn.current.style.transform = offset ? `translateY(${offset}px)` : ''
  }
  const play = (offset = 0) => {
    if (moved) return
    setState('moved')
    place(0)
    playSound('move')
    recordTask(FIRST_TASK, 3)
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const slide = calm
      ? undefined
      : pawn.current?.animate([{ transform: `translateY(${CH + offset}px)` }, { transform: 'none' }], { duration: SLIDE_MS, easing: 'ease-out' })
    if (slide) slide.finished.then(onMoved, onMoved)
    else onMoved()
  }
  const dragged = ({ clientY }: PointerEvent) => (grab.current ? Math.max(-CH, Math.min(0, ((clientY - grab.current.y) / grab.current.square) * CH)) : 0)
  const drop = (event: PointerEvent) => {
    setPressed(false)
    const offset = dragged(event)
    grab.current = null
    if (offset < -CH / 2) play(offset)
    else place(0)
  }

  return (
    <Flex gap="3" align="center" _short={{ gap: '2' }}>
      <Box
        role="group"
        aria-label={t('welcome.move.board')}
        position="relative"
        flex="none"
        w="136px"
        _short={{ w: '96px' }}
        borderRadius="md"
        overflow="hidden"
        boxShadow="0 0 0 1px {colors.border.strong}"
      >
        <styled.svg display="block" w="100%" h="auto" viewBox={`${x} ${y} ${3 * U} ${2 * CH}`} aria-hidden="true">
          <rect x={x} y={y} width={3 * U} height={2 * CH} fill="#ecd29a" />
          {baked && <image href={baked.board} width={2 * HALF_W * U} height={2 * HALF_D * U} preserveAspectRatio="none" />}
          {!moved && (
            <>
              <rect x={x + U} y={y + CH} width={U} height={CH} fill="#e0a23a" opacity={state === 'held' ? 0.65 : 0.4} />
              <g transform={`translate(${x + 1.5 * U} ${y + 0.5 * CH})`}>
                <circle r={0.34 * U} fill="#a86b10" stroke="#fff" strokeWidth={4} />
                <path d={STAR_PATH} transform="scale(1.9) translate(-12 -12)" fill="#fff" />
              </g>
            </>
          )}
          <g transform={`translate(${x + 1.5 * U} ${y + (moved ? 0.5 : 1.5) * CH})`}>
            <g ref={pawn}>
              <g transform={pressed ? 'scale(1.05)' : state === 'held' ? 'scale(1.1)' : undefined}>
                {baked && <Koma baked={baked} type={PieceType.PAWN} color={Color.BLACK} up />}
              </g>
            </g>
          </g>
        </styled.svg>
        {!moved && (
          <>
            <Zone type="button" top="0" onClick={() => play()} aria-label={t('welcome.move.toStar')} />
            <Zone
              ref={ownSwipes}
              type="button"
              bottom="0"
              aria-pressed={state === 'held'}
              aria-label={t('welcome.move.pawn')}
              onClick={() => setState((now) => (now === 'moved' ? now : 'held'))}
              onPointerDown={(event) => {
                setPressed(true)
                event.currentTarget.setPointerCapture(event.pointerId)
                grab.current = { y: event.clientY, square: event.currentTarget.clientHeight }
              }}
              onPointerMove={(event) => place(dragged(event))}
              onPointerUp={drop}
              onPointerCancel={() => {
                setPressed(false)
                grab.current = null
                place(0)
              }}
            />
          </>
        )}
      </Box>
      <Box flex="1" minW="0">
        {children}
        <styled.p m="0" fontSize="sm" lineHeight="normal" role="status">
          {t(moved ? 'welcome.move.done' : state === 'held' ? 'welcome.move.held' : 'welcome.move.ask')}
        </styled.p>
      </Box>
    </Flex>
  )
}
