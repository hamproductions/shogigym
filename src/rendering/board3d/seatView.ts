import { SQ_D, STRIP_GAP } from './framing'

export type Angle = 'seat' | 'tilted' | 'above'

export const FIRST_ANGLE: Angle = 'above'

/** The board's own place, and the free room above and below it up to the next bar. */
export type StageSize = { w: number; h: number; above: number; below: number }

/** Where the camera is, how far it looks down, half the height of the picture at distance one, and how far the picture is shifted down on the stage. */
export type Pose = { x: number; y: number; z: number; pitch: number; half: number; shift: number }

export type Point = { y: number; z: number }

/** `far` board units from the middle of the board, `rise` degrees above it, looking `look` degrees down; `hold` stays `at` pixels below the upper edge. */
export type Seat = { far: number; rise: number; look: number; hold: Point; at: number; across: { lean: number; close: number; gaze: number; low?: number } }

/** What the first picture needs to know without the settings: half the board, a room with chairs, a phone. */
export type SeatTable = { halfW: number; halfD: number; chair: boolean; narrow: boolean }

export const SEAT_STAND = 0.95

/** Long lenses from far away: from near by the board looks warped. Degrees and board units. */
export const VIEWS = {
  above: { far: 90, angle: 1.15 },
  tilted: { lens: 20, angle: 47 },
  seat: {
    floor: {
      computer: { far: 36, rise: 31, look: 4, hold: { y: 21.3, z: -17 }, at: 4, across: { lean: 28, close: 0, gaze: 24 } },
      phone: { far: 42, rise: 33, look: 12, hold: { y: 20.7, z: -12 }, at: 4, across: { lean: 44, close: 4.5, gaze: 40, low: 5 } },
    },
    chair: {
      computer: { far: 42, rise: 46, look: 41, hold: { y: 12.4, z: -9.8 }, at: 8, across: { lean: 20, close: 2, gaze: 40 } },
      phone: { far: 42, rise: 42, look: 34, hold: { y: 12.8, z: -9.8 }, at: 4, across: { lean: 20, close: 2, gaze: 40 } },
    },
  } satisfies Record<string, Record<string, Seat>>,
  /** Low places, above an open panel or on a phone that lies: no room for a face, so the eye goes up until only the board and its stands are left. */
  low: { far: 42, rise: 66, look: 62, hold: { y: 0, z: -5.3 }, at: 2, across: { lean: 10, close: 0, gaze: 24 } } satisfies Seat,
}

export type SeatKind = 'computer' | 'phone' | 'low'

/** Where the place is lower than this, or the last row of squares, a face would leave too little of the board. */
const LEAST_HEIGHT = 420
const LEAST_ROW = 10.5
const AIR = 8

export const rad = (degrees: number) => (degrees * Math.PI) / 180
export const mix = (a: number, b: number, t: number) => a + (b - a) * t

const placed = ({ chair, narrow }: Pick<SeatTable, 'chair' | 'narrow'>): Seat => VIEWS.seat[chair ? 'chair' : 'floor'][narrow ? 'phone' : 'computer']

export const eyeOf = ({ far, rise, look }: Seat) => ({ y: Math.sin(rad(rise)) * far, z: Math.cos(rad(rise)) * far, pitch: rad(look) })

type Eye = Point & { pitch: number }

/** How far below the middle of the lens a point is, and how large things are there, for a lens of length one. */
export function seen(eye: Eye, { y, z }: Point) {
  const down = eye.y - y
  const ahead = eye.z - z
  const depth = ahead * Math.cos(eye.pitch) + down * Math.sin(eye.pitch)
  return { low: (down * Math.cos(eye.pitch) - ahead * Math.sin(eye.pitch)) / depth, size: 1 / depth }
}

function focalOf(seat: Seat, { w, h, above, below }: StageSize, { halfW, halfD }: SeatTable) {
  const eye = eyeOf(seat)
  const near = seen(eye, { y: 0, z: halfD })
  const sides = [halfW * near.size, (halfW + STRIP_GAP + SEAT_STAND) * seen(eye, { y: 0, z: halfD - 0.4 }).size]
  const hold = seen(eye, { ...seat.hold, y: seat.hold.y - (seat.across.low ?? 0) })
  return Math.min(...sides.map((side) => (w / 2 - 4) / side), (h + above + below - AIR - seat.at) / (near.low - hold.low))
}

export function seatKind(stage: StageSize, table: SeatTable): SeatKind {
  if (stage.h + stage.above + stage.below < LEAST_HEIGHT) return 'low'
  const seat = placed(table)
  const eye = eyeOf(seat)
  const row = seen(eye, { y: 0, z: -3.5 * SQ_D }).low - seen(eye, { y: 0, z: -4.5 * SQ_D }).low
  return row * focalOf(seat, stage, table) < LEAST_ROW ? 'low' : table.narrow ? 'phone' : 'computer'
}

export const seatOf = (kind: SeatKind, chair: boolean): Seat => (kind === 'low' ? VIEWS.low : placed({ chair, narrow: kind === 'phone' }))

/** The near edge of the board stands on the lower edge of its place; in a low place the far edge hangs on the upper one. */
export function seatPose(stage: StageSize, table: SeatTable): Pose {
  const kind = seatKind(stage, table)
  const seat = seatOf(kind, table.chair)
  const eye = eyeOf(seat)
  const focal = focalOf(seat, stage, table)
  const { h, above, below } = stage
  const middle =
    kind === 'low' ? seat.at - above - h / 2 - focal * seen(eye, seat.hold).low : h / 2 + below - AIR - focal * seen(eye, { y: 0, z: table.halfD }).low
  return { x: 0, ...eye, half: h / 2 / focal, shift: middle / h }
}

/** `fit`: how many board units the stage shows from top to bottom. */
export function abovePose(fit: number): Pose {
  const { far, angle } = VIEWS.above
  const y = Math.cos(rad(angle)) * far
  const z = Math.sin(rad(angle)) * far
  return { x: 0, y, z, pitch: Math.atan2(y, z), half: fit / (2 * far), shift: 0 }
}

type Place = { left: number; top: number; w: number; h: number }

/** The square under a point of the page, counted from the player's side. */
export function squareUnder(pose: Pose, { left, top, w, h }: Place, x: number, y: number) {
  const focal = h / 2 / pose.half
  const low = (y - top - h / 2 - pose.shift * h) / focal
  const cos = Math.cos(pose.pitch)
  const sin = Math.sin(pose.pitch)
  const ahead = (pose.y * (cos - low * sin)) / (low * cos + sin)
  const across = ((x - left - w / 2) / focal) * (ahead * cos + pose.y * sin) + pose.x
  const file = 5 - Math.round(across)
  const rank = Math.round((pose.z - ahead) / SQ_D) + 5
  return file >= 1 && file <= 9 && rank >= 1 && rank <= 9 ? { file, rank } : null
}
