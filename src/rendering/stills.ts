import type { Room } from '@/appearance/rooms'
import { plainTable, type Stands } from './board3d/framing'
import { SEAT_STAND, VIEWS, eyeOf, seatOf, seen, type Pose, type SeatKind } from './board3d/seatView'

/** One still picture of every room for every eye point. Regions are measured from the middle of the lens in lengths of the lens, so they fit every screen. */
export type StillView = SeatKind | 'sides' | 'columns' | 'strips'
export type Region = { left: number; right: number; top: number; bottom: number }

const above = (left: number, right: number, top: number, bottom: number): Region => ({
  left: left / VIEWS.above.far,
  right: right / VIEWS.above.far,
  top: top / VIEWS.above.far,
  bottom: bottom / VIEWS.above.far,
})

export const DENSITY: Record<StillView, number> = { computer: 940, phone: 2100, low: 1500, sides: 5200, columns: 5200, strips: 7600 }
export const SHARP: Record<StillView, number> = { computer: 2.4, phone: 1.7, low: 2, sides: 1.9, columns: 1.9, strips: 1.6 }

const LOW = { left: -0.46, right: 0.46, top: -0.24, bottom: 0.44 }

const REGIONS: Record<'floor' | 'chair', Record<StillView, Region>> = {
  floor: {
    computer: { left: -0.92, right: 0.92, top: -0.2, bottom: 0.76 },
    phone: { left: -0.26, right: 0.26, top: -0.36, bottom: 0.6 },
    low: LOW,
    sides: above(-16, 16, -9, 9),
    columns: above(-16, 16, -9, 9),
    strips: above(-6.4, 6.4, -16, 16),
  },
  chair: {
    computer: { left: -0.72, right: 0.72, top: -0.5, bottom: 0.27 },
    phone: { left: -0.24, right: 0.24, top: -0.44, bottom: 0.44 },
    low: LOW,
    sides: above(-16, 16, -9, 9),
    columns: above(-16, 16, -9, 9),
    strips: above(-6.4, 6.4, -16, 16),
  },
}

const kind = (room: Room) => (room === 'casual' ? 'chair' : 'floor')

export const aboveStill = (stands: Stands): StillView => (stands === 'none' ? 'strips' : stands)
export const stillRegion = (room: Room, view: StillView) => REGIONS[kind(room)][view]

/** Only the board, drawn finer, with the pieces of the first position. The board has the margin of the screen the picture was made on. */
export function boardRegion(room: Room, view: StillView): Region {
  const { halfW, halfD } = plainTable(view === 'phone' || view === 'strips')
  if (view === 'sides' || view === 'columns' || view === 'strips') return above(-halfW, halfW, -halfD, halfD)
  const eye = eyeOf(seatOf(view, kind(room) === 'chair'))
  const near = seen(eye, { y: 0, z: halfD })
  const side = (halfW + SEAT_STAND + 0.4) * near.size
  return { left: -side, right: side, top: seen(eye, { y: 0.5, z: -halfD }).low, bottom: near.low }
}

/** The same room from the other side, for a picture that is turned by half a circle. */
export const turned = ({ left, right, top, bottom }: Region): Region => ({ left: -right, right: -left, top: -bottom, bottom: -top })

const base = `${import.meta.env.BASE_URL}look/rooms/`
export const stillFile = (room: Room, view: StillView, start = false) => `${base}${room}-${view}${start ? '-start' : ''}.webp`

type Place = { left: number; top: number; w: number; h: number }

export function placeStill({ left, right, top, bottom }: Region, stage: Place, pose: Pose) {
  const focal = stage.h / 2 / pose.half
  const x = stage.left + stage.w / 2
  const y = stage.top + stage.h / 2 + pose.shift * stage.h
  return { left: x + left * focal, top: y + top * focal, width: (right - left) * focal, height: (bottom - top) * focal }
}

type Sheet = { y: number; unit: number; left: number; top: number }

/** Lays a flat sheet at height `y` the way the lens sees it. `unit` pixels of the sheet are one square, its corner is `left` and `top` from the middle of the board. */
export function planeMatrix(pose: Pose, stage: Place, { y, unit, left, top }: Sheet) {
  const focal = stage.h / 2 / pose.half
  const cos = Math.cos(pose.pitch)
  const sin = Math.sin(pose.pitch)
  const down = pose.y - y
  const middle = { x: stage.left + stage.w / 2, y: stage.top + stage.h / 2 + pose.shift * stage.h }
  const depth = pose.z * cos + down * sin + top * cos
  const low = focal * (down * cos - pose.z * sin - top * sin)
  const across = [focal / unit, 0, 0, 0]
  const back = [(-middle.x * cos) / unit, (focal * sin - middle.y * cos) / unit, 0, -cos / unit]
  const corner = [middle.x * depth - focal * (left + pose.x), low + middle.y * depth, 0, depth]
  return `matrix3d(${[...across, ...back, 0, 0, 1, 0, ...corner].join(',')})`
}
