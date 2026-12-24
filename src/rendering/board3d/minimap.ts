import { Color, type ImmutablePosition } from 'tsshogi'
import { PIECE_CHAR } from '@/utils/shogi'

const SIZE = 288
const CELL = SIZE / 9

export function createMinimap(host: HTMLElement) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SIZE
  canvas.setAttribute('aria-label', 'Battlefield minimap')
  Object.assign(canvas.style, {
    position: 'absolute',
    right: '12px',
    bottom: '64px',
    width: 'clamp(144px, 18vw, 216px)',
    height: 'clamp(144px, 18vw, 216px)',
    pointerEvents: 'none',
    border: '1px solid #6e7055',
    opacity: '0.9',
  })
  host.appendChild(canvas)
  let shown: ImmutablePosition | undefined
  let turned = false
  const draw = (position: ImmutablePosition, flipped: boolean) => {
    if (shown === position && turned === flipped) return
    shown = position
    turned = flipped
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#d1c5a0'
    ctx.fillRect(0, 0, SIZE, SIZE)
    ctx.strokeStyle = '#958b6e'
    for (let i = 0; i <= 9; i++) {
      ctx.beginPath()
      ctx.moveTo(i * CELL, 0)
      ctx.lineTo(i * CELL, SIZE)
      ctx.moveTo(0, i * CELL)
      ctx.lineTo(SIZE, i * CELL)
      ctx.stroke()
    }
    for (const square of position.board.listNonEmptySquares()) {
      const piece = position.board.at(square)!
      const x = (flipped ? square.file - 1 : 9 - square.file) * CELL + CELL / 2
      const y = (flipped ? 9 - square.rank : square.rank - 1) * CELL + CELL / 2
      const forward = (piece.color === Color.BLACK) !== flipped ? -1 : 1
      ctx.save()
      ctx.translate(x, y)
      if (forward === 1) ctx.rotate(Math.PI)
      ctx.fillStyle = '#29261f'
      ctx.font = 'bold 26px "Noto Serif JP", serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(PIECE_CHAR[piece.type], 0, 1)
      ctx.restore()
    }
  }
  return { draw, remove: () => canvas.remove() }
}
