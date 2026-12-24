import type { Color, PieceType } from 'tsshogi'
import { SPRITE_BOX, spriteKey, type Baked } from './sprites'
import { SQ_D } from '@/rendering/board3d/framing'

/** Flat-board units: one file is U wide, one rank CH tall; PAD frames the board in the SVG. */
export const U = 100
export const CH = SQ_D * U
export const PAD = 0.08 * U
export const KANJI_NUM = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九']

/** A baked piece sprite centred on the origin. `up` points it toward the viewer. */
export function Koma({ baked, type, color, up }: { baked: Baked; type: PieceType; color: Color; up: boolean }) {
  const size = SPRITE_BOX * U
  return (
    <image href={baked.pieces.get(spriteKey(type, color))} x={-size / 2} y={-size / 2} width={size} height={size} transform={up ? undefined : 'rotate(180)'} />
  )
}

/** How many pieces of a kind lie there. Nothing for a single one. */
export function HandCount({ count, x, up, turn = 0 }: { count?: number; x: number; up: boolean; turn?: number }) {
  if (!count || count < 2) return null
  return (
    <g transform={`rotate(${turn}) translate(${U * x} ${-U * 0.36})${up ? '' : ' rotate(180)'}`} pointerEvents="none">
      <circle r={U * 0.17} fill="#2a241e" stroke="#fbf6ec" strokeWidth={2.5} />
      <text textAnchor="middle" dominantBaseline="central" fontSize={U * 0.22} fontWeight={700} fontFamily="'Zen Kaku Gothic New', sans-serif" fill="#fff">
        {count}
      </text>
    </g>
  )
}
