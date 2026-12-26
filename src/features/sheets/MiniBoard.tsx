import { useId, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Color, type PieceType, type Square } from 'tsshogi'
import { styled } from 'styled-system/jsx'
import { useBakedPieces } from '@/app/hooks/useBakedPieces'
import { HALF_D, HALF_W, MARGIN, setBoardDims } from '@/rendering/board3d/dimensions'
import { CH, Koma, U } from '@/rendering/flatBoard'
import { pieceWord } from '@/utils/coach/names'
import { HAND_ORDER, positionOf } from '@/utils/shogi'
import { THEIRS, YOURS } from './flow.styles'
import { parse, squares, type Mark } from './miniBoardMarks'
import type { SheetBoard } from './types'

const INK = 'rgba(34,20,8,0.62)'
const PAPER = '#fbf6ec'
const STRIP = 0.94 * U
const GAP = 0.1 * U
const FADE = 0.22 * U
const HAND_SCALE = 0.6
const RING = 0.45 * U

type Props = {
  board: SheetBoard
  label: string
  showHand?: boolean
  /** Shows the bare position with the opponent's arrows only, for "do you remember?". */
  hideAnswer?: boolean
  /** Groups of squares that get a small number: 1 on the first group, 2 on the second. */
  numbers?: string[][]
}

/**
 * A small static picture of a position, or of the part of it named by `crop`, drawn with the player's own baked
 * board and pieces. Marks lie under the pieces. The frame of the board shows only where the board really ends;
 * a side cut by the crop fades out instead.
 */
export function MiniBoard({ board, label, showHand = false, hideAnswer = false, numbers }: Props) {
  setBoardDims()
  const { t } = useTranslation()
  const { baked } = useBakedPieces()
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const { sfen, crop, flip = false } = board
  const position = useMemo(() => positionOf(sfen), [sfen])
  const margin = MARGIN * U
  const width = 2 * HALF_W * U
  const height = 2 * HALF_D * U
  const col = (file: number) => (flip ? file - 1 : 9 - file)
  const row = (rank: number) => (flip ? 9 - rank : rank - 1)
  const clamp = (value: number) => Math.min(9, Math.max(1, value))
  const [left, top, right, bottom] = (crop ?? [9, 1, 1, 9]).map(clamp)
  const c0 = Math.min(col(left), col(right))
  const c1 = Math.max(col(left), col(right))
  const r0 = Math.min(row(top), row(bottom))
  const r1 = Math.max(row(top), row(bottom))
  const cut = { left: c0 > 0, right: c1 < 8, top: r0 > 0, bottom: r1 < 8 }
  const x0 = cut.left ? margin + c0 * U - FADE : 0
  const x1 = cut.right ? margin + (c1 + 1) * U + FADE : width
  const y0 = cut.top ? margin + r0 * CH - FADE : 0
  const y1 = cut.bottom ? margin + (r1 + 1) * CH + FADE : height
  const inside = (square: Square) => col(square.file) >= c0 && col(square.file) <= c1 && row(square.rank) >= r0 && row(square.rank) <= r1
  const centre = (square: Square) => [margin + (col(square.file) + 0.5) * U, margin + (row(square.rank) + 0.5) * CH] as const

  const learner = flip ? Color.WHITE : Color.BLACK
  const rival = flip ? Color.BLACK : Color.WHITE
  const mine = [...new Set(board.answer ? [...(board.arrows ?? []), board.answer] : (board.arrows ?? []))].flatMap((usi) => parse(usi) ?? [])
  const yours = hideAnswer ? [] : mine
  const theirs = (board.theirs ?? []).flatMap((usi) => parse(usi) ?? [])
  const held = (color: Color) => HAND_ORDER.flatMap((type) => (position.hand(color).count(type) ? [{ type, count: position.hand(color).count(type) }] : []))
  const above = theirs.some((mark) => mark.drop) ? held(rival) : []
  const below = showHand || mine.some((mark) => mark.drop) ? held(learner) : []
  const description =
    showHand && below.length
      ? [label, t('access.hand'), ...below.map(({ type, count }) => (count > 1 ? `${pieceWord(type)} × ${count}` : pieceWord(type)))].join(t('access.and'))
      : label
  const viewTop = above.length ? y0 - STRIP - GAP : y0
  const viewBottom = below.length ? y1 + GAP + STRIP : y1

  const tint = (square: Square, color: string, opacity: number, key: string) => {
    const [x, y] = centre(square)
    return <rect key={key} x={x - U / 2} y={y - CH / 2} width={U} height={CH} fill={color} opacity={opacity} />
  }

  const arrow = ({ from, to }: Mark, color: string, dashed: boolean, key: string) => {
    const [tx, ty] = centre(to)
    if (!from) {
      return (
        <g key={key}>
          {tint(to, color, 0.34, 'to')}
          <rect
            x={tx - U / 2 + 0.05 * U}
            y={ty - CH / 2 + 0.05 * U}
            width={0.9 * U}
            height={CH - 0.1 * U}
            fill="none"
            stroke={color}
            strokeWidth={0.07 * U}
            strokeDasharray={dashed ? `${0.16 * U} ${0.1 * U}` : undefined}
          />
        </g>
      )
    }
    const [fx, fy] = centre(from)
    const angle = Math.atan2(ty - fy, tx - fx)
    const [dx, dy] = [Math.cos(angle), Math.sin(angle)]
    const stop = position.board.at(to) ? 0.4 * U : 0
    const head = 0.36 * U
    const [px, py] = [tx - dx * stop, ty - dy * stop]
    const [bx, by] = [px - dx * head, py - dy * head]
    const wing = head * 0.56
    const points = `${px},${py} ${bx - dy * wing},${by + dx * wing} ${bx + dy * wing},${by - dx * wing}`
    const dash = dashed ? `${0.2 * U} ${0.13 * U}` : undefined
    return (
      <g key={key}>
        {tint(from, color, 0.16, 'from')}
        {tint(to, color, 0.32, 'to')}
        <line x1={fx} y1={fy} x2={bx} y2={by} stroke={INK} strokeWidth={0.19 * U} strokeDasharray={dash} />
        <polygon points={points} fill={INK} stroke={INK} strokeWidth={0.06 * U} strokeLinejoin="round" />
        <line x1={fx} y1={fy} x2={bx} y2={by} stroke={color} strokeWidth={0.13 * U} strokeDasharray={dash} />
        <polygon points={points} fill={color} />
      </g>
    )
  }

  const radius = 0.17 * U
  const cross = 0.085 * U
  const badges: { square: Square; sign: 'good' | 'bad' | number }[] = hideAnswer
    ? []
    : [
        ...squares(board.good).map((square) => ({ square, sign: 'good' as const })),
        ...squares(board.bad).map((square) => ({ square, sign: 'bad' as const })),
        ...(numbers ?? []).flatMap((group, i) => squares(group).map((square) => ({ square, sign: i + 1 }))),
      ]

  const hand = (pieces: { type: PieceType; count: number }[], color: Color, y: number) => {
    const step = Math.min(0.86 * U, (x1 - x0 - 0.7 * U) / pieces.length)
    return (
      <g>
        {baked && <image href={baked.stand} x={x0} y={y} width={x1 - x0} height={STRIP} preserveAspectRatio="none" />}
        <rect x={x0} y={y} width={x1 - x0} height={STRIP} fill="none" stroke="rgba(60,34,12,0.5)" strokeWidth={2} />
        {baked &&
          pieces.map(({ type, count }, i) => (
            <g key={type} transform={`translate(${x0 + 0.6 * U + i * step} ${y + STRIP / 2})`}>
              <g transform={`scale(${HAND_SCALE})`}>
                <Koma baked={baked} type={type} color={color} up={color === learner} />
              </g>
              {count > 1 && (
                <g transform={`translate(${0.28 * U} ${-0.26 * U})`}>
                  <circle r={0.17 * U} fill="#2a241e" stroke={PAPER} strokeWidth={2.5} />
                  <text textAnchor="middle" dominantBaseline="central" fontSize={0.23 * U} fontWeight={700} fill="#fff">
                    {count}
                  </text>
                </g>
              )}
            </g>
          ))}
      </g>
    )
  }

  const fade = (side: 'left' | 'right' | 'top' | 'bottom') => {
    const flat = side === 'left' || side === 'right'
    const from = side === 'left' || side === 'top'
    return (
      <rect
        x={side === 'right' ? x1 - FADE : x0}
        y={side === 'bottom' ? y1 - FADE : y0}
        width={flat ? FADE : x1 - x0}
        height={flat ? y1 - y0 : FADE}
        fill={`url(#${id}${flat ? 'h' : 'v'}${from ? 'a' : 'b'})`}
      />
    )
  }
  const gradient = (flat: boolean, from: boolean) => (
    <linearGradient id={`${id}${flat ? 'h' : 'v'}${from ? 'a' : 'b'}`} x1="0" y1="0" x2={flat ? 1 : 0} y2={flat ? 0 : 1}>
      <stop offset="0" stopColor="#000" stopOpacity={from ? 1 : 0} />
      <stop offset="1" stopColor="#000" stopOpacity={from ? 0 : 1} />
    </linearGradient>
  )
  const masked = cut.left || cut.right || cut.top || cut.bottom

  return (
    <styled.svg
      display="block"
      w="100%"
      h="auto"
      maxH="inherit"
      borderRadius="sm"
      viewBox={`${x0} ${viewTop} ${x1 - x0} ${viewBottom - viewTop}`}
      role="img"
      aria-label={description}
      aria-busy={!baked}
    >
      {masked && (
        <defs>
          {gradient(true, true)}
          {gradient(true, false)}
          {gradient(false, true)}
          {gradient(false, false)}
          <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={x0} y={y0} width={x1 - x0} height={y1 - y0}>
            <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#fff" />
            {cut.left && fade('left')}
            {cut.right && fade('right')}
            {cut.top && fade('top')}
            {cut.bottom && fade('bottom')}
          </mask>
        </defs>
      )}
      {above.length > 0 && hand(above, rival, viewTop)}
      <g mask={masked ? `url(#${id}m)` : undefined}>
        {baked ? (
          <image href={baked.board} x={0} y={0} width={width} height={height} preserveAspectRatio="none" />
        ) : (
          <rect x={0} y={0} width={width} height={height} fill="#ecd29a" />
        )}
        <g pointerEvents="none">
          {!hideAnswer && squares(board.good).map((square) => tint(square, YOURS, 0.4, `good${square.usi}`))}
          {!hideAnswer && squares(board.bad).map((square) => tint(square, THEIRS, 0.4, `bad${square.usi}`))}
          {!hideAnswer &&
            squares(board.dots).map((square) => {
              const [x, y] = centre(square)
              return position.board.at(square) ? (
                tint(square, YOURS, 0.36, `dot${square.usi}`)
              ) : (
                <circle key={`dot${square.usi}`} cx={x} cy={y} r={0.15 * U} fill={YOURS} stroke={INK} strokeWidth={0.03 * U} opacity={0.9} />
              )
            })}
          {squares(board.look).map((square) => {
            const [x, y] = centre(square)
            const ink = position.board.at(square)?.color === learner ? YOURS : THEIRS
            return (
              <g key={`look${square.usi}`} fill="none">
                <circle cx={x} cy={y} r={RING} stroke={PAPER} strokeWidth={0.15 * U} />
                <circle cx={x} cy={y} r={RING} stroke={ink} strokeWidth={0.08 * U} fill={ink} fillOpacity={0.2} />
              </g>
            )
          })}
          {theirs.map((mark, i) => arrow(mark, THEIRS, true, `theirs${i}`))}
          {yours.map((mark, i) => arrow(mark, YOURS, false, `yours${i}`))}
        </g>
        {baked &&
          position.board
            .listNonEmptySquares()
            .filter(inside)
            .map((square) => {
              const piece = position.board.at(square)!
              const [x, y] = centre(square)
              return (
                <g key={square.usi} transform={`translate(${x} ${y})`} pointerEvents="none">
                  <Koma baked={baked} type={piece.type} color={piece.color} up={piece.color === learner} />
                </g>
              )
            })}
        {baked &&
          [...yours.map((mark) => ({ mark, color: learner })), ...theirs.map((mark) => ({ mark, color: rival }))].map(({ mark, color }, i) => {
            if (!mark.drop || position.board.at(mark.to)) return null
            const [x, y] = centre(mark.to)
            return (
              <g key={i} transform={`translate(${x} ${y})`} opacity={0.6} pointerEvents="none">
                <Koma baked={baked} type={mark.drop} color={color} up={color === learner} />
              </g>
            )
          })}
        <g pointerEvents="none">
          {badges.map(({ square, sign }) => {
            const [x, y] = centre(square)
            return (
              <g key={`${sign}${square.usi}`} transform={`translate(${x + 0.31 * U} ${y - 0.31 * CH})`}>
                <circle r={radius} fill={typeof sign === 'number' ? '#2a241e' : PAPER} stroke={typeof sign === 'number' ? PAPER : INK} strokeWidth={0.02 * U} />
                {sign === 'good' && <circle r={radius * 0.55} fill="none" stroke={YOURS} strokeWidth={0.05 * U} />}
                {sign === 'bad' && (
                  <path
                    d={`M${-cross} ${-cross}L${cross} ${cross}M${cross} ${-cross}L${-cross} ${cross}`}
                    stroke={THEIRS}
                    strokeWidth={0.05 * U}
                    strokeLinecap="round"
                  />
                )}
                {typeof sign === 'number' && (
                  <text textAnchor="middle" dominantBaseline="central" fontSize={0.25 * U} fontWeight={700} fill="#fff">
                    {sign}
                  </text>
                )}
              </g>
            )
          })}
        </g>
      </g>
      {below.length > 0 && hand(below, learner, y1 + GAP)}
    </styled.svg>
  )
}
