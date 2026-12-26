export const MM_PER_SQUARE = 35.2
export const SQ_D = 38.6 / MM_PER_SQUARE
export const STAND = 3.4
export const STRIP_LENGTH = 10
export const STRIP_MIN = 0.92
export const STRIP_MAX = 1.15
export const STRIP_GAP = 0.2
export const NARROW = 560
const SIDE_GAP = 0.4

export type Stands = 'sides' | 'columns' | 'strips' | 'none'
export type Table = { halfW: number; halfD: number; stand: number; strip: number; clampStrip: (depth: number) => number }
type Room = { width: number; height: number }

export const clampStrip = (depth: number) => Math.min(STRIP_MAX, Math.max(STRIP_MIN, depth))

export const marginFor = (compact: boolean) => (compact ? 13 : 18) / MM_PER_SQUARE

export const plainTable = (compact: boolean): Table => {
  const halfW = 4.5 + marginFor(compact)
  return { halfW, halfD: 4.5 * SQ_D + marginFor(compact), stand: STAND, strip: Math.min(STRIP_LENGTH, 2 * halfW - 0.05), clampStrip }
}

export function framing(stands: Stands, table: Table, { narrow = false, sideRoom = 0, depth = STRIP_MAX } = {}): Room {
  const board = { width: 2 * table.halfW, height: 2 * table.halfD }
  const edge = narrow ? 0.06 : 0.3
  if (stands === 'sides') return { width: board.width + 2 * (0.45 + Math.max(table.stand, sideRoom)) + 0.6, height: board.height + 0.3 }
  if (stands === 'columns') return { width: board.width + 2 * (STRIP_GAP + depth) + edge, height: board.height + edge }
  if (stands === 'strips') return { width: board.width + edge, height: board.height + 2 * (STRIP_GAP + depth) + edge }
  return { width: board.width + edge, height: board.height + edge }
}

const unit = (w: number, h: number, room: Room) => Math.min(w / room.width, h / room.height)

export function standsFor(w: number, h: number, table: Table, empty = false): { stands: Stands; depth: number } {
  const narrow = w < NARROW
  const bare = framing('none', table, { narrow })
  const largest = unit(w, h, bare)
  if (largest <= 0) return { stands: 'sides', depth: STRIP_MAX }
  const options = [
    { stands: 'sides' as const, depth: STRIP_MAX },
    { stands: 'columns' as const, depth: table.clampStrip((w / largest - bare.width) / 2 - STRIP_GAP) },
    { stands: 'strips' as const, depth: table.clampStrip((h / largest - bare.height) / 2 - STRIP_GAP) },
  ].map((option) => ({ ...option, scale: unit(w, h, framing(option.stands, table, { narrow, depth: option.depth })) }))
  const best = Math.max(...options.map((option) => option.scale))
  if (empty && largest > best * 1.02) return { stands: 'none', depth: STRIP_MIN }
  return options.find((option) => option.scale >= best * 0.97)!
}

export function standSpot(stands: Stands, table: Table, depth: number) {
  const { halfW, halfD, stand, strip } = table
  if (stands === 'columns') return { width: depth, depth: strip, x: halfW + STRIP_GAP + depth / 2, z: 0 }
  if (stands === 'strips') return { width: strip, depth, x: 0, z: halfD + STRIP_GAP + depth / 2 }
  if (stands === 'none') return { width: 0, depth: 0, x: 0, z: halfD }
  return { width: stand, depth: stand, x: halfW + SIDE_GAP + stand / 2, z: halfD - stand / 2 }
}

export function flatGeometry(stands: Stands, table: Table, depth: number, u: number) {
  const { halfW, halfD } = table
  const spot = standSpot(stands, table, depth)
  const maxX = Math.max(halfW, spot.x + spot.width / 2)
  const maxZ = Math.max(halfD, spot.z + spot.depth / 2)
  const rect = (x: number, z: number, w: number, h: number) => ({ x: (x + maxX) * u, y: (z + maxZ) * u, w: w * u, h: h * u })
  const board = rect(-halfW, -halfD, 2 * halfW, 2 * halfD)
  return {
    portrait: stands !== 'sides',
    vertical: stands === 'columns',
    bare: stands === 'none',
    width: 2 * maxX * u,
    height: 2 * maxZ * u,
    ox: maxX * u,
    oy: maxZ * u,
    bx: board.x,
    by: board.y,
    bw: board.w,
    bh: board.h,
    stands: {
      top: rect(-spot.x - spot.width / 2, -spot.z - spot.depth / 2, spot.width, spot.depth),
      bottom: rect(spot.x - spot.width / 2, spot.z - spot.depth / 2, spot.width, spot.depth),
    },
  }
}
