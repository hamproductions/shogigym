import { Color } from 'tsshogi'
import { TABLE_H } from '@/utils/roomMetrics'
import { AT_TABLE, PLACES } from './hands'
import type { Seat } from './character'
import type { AvatarOptions } from '.'

const mm = (n: number) => n / 35.2

export function seats(options: AvatarOptions): Record<Color, Seat> {
  const { environment, dims } = options
  if (environment === 'casual') {
    const floor = -dims.thick - TABLE_H
    const z = mm(400) + mm(220) - 2 + 0.6
    const seat = (sign: number): Seat => ({
      places: sign > 0 ? AT_TABLE.she : AT_TABLE.he,
      x: 0,
      z: sign * z,
      floor: floor + mm(440) + 0.75,
      style: 'chair',
      tableY: -dims.thick,
      tableEdge: mm(400),
    })
    return { [Color.BLACK]: seat(1), [Color.WHITE]: seat(-1) }
  }
  const floor = -dims.thick - dims.leg + 1.2
  const seat = (sign: number): Seat => ({
    places: sign > 0 ? PLACES.she : PLACES.he,
    x: 0,
    z: sign * (dims.halfD + 12.5),
    floor,
    style: 'seiza',
    tableY: 0,
    tableEdge: dims.halfD,
  })
  return { [Color.BLACK]: seat(1), [Color.WHITE]: seat(-1) }
}
