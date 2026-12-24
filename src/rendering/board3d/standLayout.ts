import { Color } from 'tsshogi'
import { STAND_TOP, framing, setStripDepth, standsFor, stripDepth, tableNow } from './dimensions'
import { NARROW, standSpot, type Stands } from './framing'
import { SEAT_STAND } from './seatView'

export const layout = { portrait: false, narrow: false, vertical: false, seated: false }

/** From the seat the stands are beside the board on every screen. */
export function arrangeStands(w: number, h: number, { empty = false, seated = false } = {}) {
  const { stands, depth } = seated ? { stands: 'columns' as const, depth: SEAT_STAND } : standsFor(w, h, empty)
  const next = { portrait: stands !== 'sides', vertical: stands === 'columns', narrow: w < NARROW, seated }
  const changed = (Object.keys(next) as (keyof typeof next)[]).some((key) => next[key] !== layout[key]) || Math.abs(depth - stripDepth()) > 0.005
  Object.assign(layout, next)
  setStripDepth(depth)
  return { stands, changed }
}

const standsNow = ({ portrait, vertical }: Pick<typeof layout, 'portrait' | 'vertical'>): Stands => (!portrait ? 'sides' : vertical ? 'columns' : 'strips')

const spotNow = () => standSpot(standsNow(layout), tableNow(), stripDepth())

export function standSize() {
  const { width, depth } = spotNow()
  return { width, depth }
}

export function standPoint(color: Color) {
  const sign = color === Color.BLACK ? 1 : -1
  const { x, z } = spotNow()
  return { x: sign * x, y: STAND_TOP, z: sign * z }
}

export function cameraFit(aspect: number, tilt: number, sideRoom: number, portrait = layout.portrait, narrow = layout.narrow, vertical = layout.vertical) {
  const room = framing(standsNow({ portrait, vertical }), { narrow, sideRoom })
  return Math.max(room.width / aspect, room.height + (portrait ? 0 : 1.3 * tilt)) * (1 + (portrait ? 0.06 : 0.16) * tilt)
}
