import { getSettings } from '@/appearance/settings'
import type { Wall } from '@/rendering/avatars'
import { AUTUMN_ROOM, CASUAL_ROOM, ROOM_H, SPRING_ROOM, TABLE, TABLE_H, TRADITIONAL_ROOM, ZABUTON, mm } from '@/utils/roomMetrics'
import { HALF_D, LEG, THICK } from './dimensions'
import { BESIDE_BOARD, ON_TABLE } from './furniture/places'
import type { Arena, Block } from './types'

const m = (metres: number) => mm(metres * 1000)

const block = (x: number, z: number, hx: number, hz: number, top: number): Block => ({ minX: x - hx, maxX: x + hx, minZ: z - hz, maxZ: z + hz, top })
const metric = (floor: number, x: number, z: number, hx: number, hz: number, top: number) => block(m(x), m(z), m(hx), m(hz), floor + m(top))
const column = (x: number, z: number, hx: number, hz = hx): Wall => ({ minX: m(x - hx), maxX: m(x + hx), minZ: m(z - hz), maxZ: m(z + hz) })
const centred = ({ halfX, halfZ }: { halfX: number; halfZ: number }) => ({ minX: -halfX, maxX: halfX, minZ: -halfZ, maxZ: halfZ })
const both = <T>(make: (sign: number) => T[]) => [1, -1].flatMap(make)

const cushions = (floor: number) => both((sign) => [block(0, sign * (HALF_D + ZABUTON.gap), ZABUTON.w / 2, ZABUTON.d / 2, floor + ZABUTON.h)])
const pieceBox = ([x, z]: [number, number], y: number) => block(m(x), m(z) + 1, 2.4, 3.6, y + 1.7)

function tatami(floor: number): Arena {
  const seats = both((sign) => {
    const z = sign * (HALF_D + ZABUTON.gap)
    const tray = { x: sign * 15.5, z: sign * (HALF_D + 10) }
    return [
      block(-sign * 13.5, z + sign, 1.7, mm(225), floor + mm(300)),
      block(tray.x, tray.z, 4.55, 4.55, floor + 0.75),
      block(tray.x - sign * 1.6, tray.z - sign * 1.2, 2.2, 2.2, floor + 4.1),
      block(tray.x + sign * 1.8, tray.z + sign * 1.6, 1.15, 1.15, floor + 3.1),
    ]
  })
  const clock = metric(floor, -0.6, 0, 0.15, 0.108, 0.172)
  return {
    floor,
    boxes: [...cushions(floor), ...seats, clock, pieceBox(BESIDE_BOARD, floor)],
    pits: [],
    room: centred(TRADITIONAL_ROOM),
    ceil: floor + ROOM_H,
    walls: [],
  }
}

function night(): Arena {
  const top = -THICK
  const floor = top - TABLE_H
  const seat = mm(440)
  const chairs = both((side) => {
    const cz = side * (TABLE.halfD + seat / 2 - 2)
    return [block(0, cz, seat / 2, seat / 2, floor + seat + 0.8), block(0, cz + side * (seat / 2 - 0.7), seat / 2, 0.5, floor + seat + mm(420))]
  })
  const things = [
    block(12.2, 8.6, 1.8, 1.8, top + 2.85),
    block(-12.2, -8.6, 1.8, 1.8, top + 2.85),
    block(12.4, -7.6, 3.6, 3.6, top + 0.5),
    block(-12.4, 7.6, 3.9, 3.9, top + 3.4),
    pieceBox(ON_TABLE, top),
  ]
  const step = metric(floor, -1.525, -1.6875, 0.675, 1.0125, 0.32)
  const cat = metric(floor, -1.17, -1.75, 0.2, 0.2, 0.43)
  const chest = metric(floor, 1.97, -1.8, 0.23, 0.55, 0.98)
  const shelf = metric(floor, -2.05, 0.04, 0.15, 0.68, 0.62)
  const lamp: Wall = { ...column(0, 0, 0.2), minY: floor + m(1.55), maxY: floor + ROOM_H }
  return {
    floor,
    boxes: [block(0, 0, TABLE.halfW, TABLE.halfD, top), ...chairs, ...things, step, cat, chest, shelf],
    pits: [],
    room: centred(CASUAL_ROOM),
    ceil: floor + ROOM_H,
    walls: [lamp, column(-1.9, -2.3, 0.12)],
  }
}

function spring(floor: number): Arena {
  const trays = both((sign) => [
    metric(floor, sign * 0.56, sign * 0.56, 0.162, 0.162, 0.021),
    metric(floor, sign * 0.635, sign * 0.505, 0.039, 0.039, 0.061),
    metric(floor, sign * 0.515, sign * 0.58, 0.082, 0.082, 0.042),
  ])
  return {
    floor,
    boxes: [...cushions(floor), ...trays, pieceBox(BESIDE_BOARD, floor)],
    pits: [],
    room: SPRING_ROOM,
    ceil: floor + m(2.28),
    walls: [column(-1.45, 1.45, 0.15), column(1.01, -1.87, 0.13, 0.25)],
  }
}

function autumn(floor: number): Arena {
  const trays = both((sign) => [
    metric(floor, sign * 0.546, sign * 0.544, 0.156, 0.156, 0.024),
    metric(floor, sign * 0.506, sign * 0.574, 0.039, 0.039, 0.077),
    metric(floor, sign * 0.608, sign * 0.499, 0.05, 0.05, 0.042),
  ])
  const steps = Array.from({ length: 5 }, (_, k) => metric(floor, 2.38 - k * 0.32, 2.35, 0.178, 0.234, (5 - k) * 0.3))
  const things = [
    metric(floor, -2.22, -2.418, 0.24, 0.24, 0.04),
    metric(floor, -0.437, -2.588, 0.24, 0.24, 0.04),
    metric(floor, 1.36, -2.3, 0.17, 0.17, 0.145),
    metric(floor, 1.42, 2.35, 0.11, 0.11, 0.95),
  ]
  return {
    floor,
    boxes: [...cushions(floor), ...trays, ...steps, ...things, pieceBox(BESIDE_BOARD, floor)],
    pits: [metric(floor, -1.3286, -2.468, 0.4, 0.4, -0.11)],
    room: AUTUMN_ROOM,
    ceil: floor + m(2.33),
    walls: [column(-1.3286, -2.468, 0.17)],
  }
}

export function arena(): Arena {
  const floor = -THICK - LEG
  const { environment } = getSettings()
  if (environment === 'casual') return night()
  if (environment === 'sakura') return spring(floor)
  if (environment === 'momiji') return autumn(floor)
  return tatami(floor)
}

const over = (b: Block, x: number, z: number) => x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ

export function surface(a: Arena, x: number, z: number) {
  const ground = a.pits.find((pit) => over(pit, x, z))?.top ?? a.floor
  return a.boxes.reduce((top, b) => (over(b, x, z) ? Math.max(top, b.top) : top), ground)
}
