import { Color } from 'tsshogi'
import { HALF_D, HALF_W, STAND_TOP, STRIP_GAP, setStripDepth, standWidth, standsFor, stripDepth, stripLength } from './dimensions'

export const layout = { portrait: false, narrow: false, vertical: false }

export const stripZ = () => HALF_D + STRIP_GAP + stripDepth() / 2
export const stripX = () => HALF_W + STRIP_GAP + stripDepth() / 2

export function arrangeStands(w: number, h: number, empty = false) {
  const { stands, depth } = standsFor(w, h, empty)
  const next = { portrait: stands !== 'sides', vertical: stands === 'columns', narrow: w < 560 }
  const changed =
    next.portrait !== layout.portrait || next.vertical !== layout.vertical || next.narrow !== layout.narrow || Math.abs(depth - stripDepth()) > 0.005
  Object.assign(layout, next)
  setStripDepth(depth)
  return { stands, changed }
}

export function standSize() {
  if (!layout.portrait) return { width: standWidth(), depth: standWidth() }
  return layout.vertical ? { width: stripDepth(), depth: stripLength() } : { width: stripLength(), depth: stripDepth() }
}

export function standPoint(color: Color) {
  const sign = color === Color.BLACK ? 1 : -1
  if (layout.portrait && layout.vertical) return { x: sign * stripX(), y: STAND_TOP, z: 0 }
  return layout.portrait
    ? { x: 0, y: STAND_TOP, z: sign * stripZ() }
    : { x: sign * (HALF_W + 0.4 + standWidth() / 2), y: STAND_TOP, z: sign * (HALF_D - standWidth() / 2) }
}
