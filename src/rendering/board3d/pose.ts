import { CASUAL, HALF_D, HALF_W } from './dimensions'
import { abovePose, mix, rad, seatKind, seatOf, seatPose, VIEWS, type Pose, type SeatTable, type StageSize } from './seatView'
import { cameraFit, layout } from './standLayout'

export { VIEWS, type Angle, type Pose, type StageSize } from './seatView'

const table = (): SeatTable => ({ halfW: HALF_W, halfD: HALF_D, chair: CASUAL, narrow: layout.narrow })

export const kindOfSeat = (stage: StageSize) => seatKind(stage, table())
export const yourSeat = (stage: StageSize) => seatOf(kindOfSeat(stage), CASUAL)
export const poseSeat = (stage: StageSize) => seatPose(stage, table())

export function poseAbove(aspect: number, tilted: boolean, sideRoom: number): Pose {
  if (!tilted) return abovePose(cameraFit(aspect, 0, sideRoom))
  const { lens, angle } = VIEWS.tilted
  const half = Math.tan(rad(lens / 2))
  const distance = cameraFit(aspect, 1, sideRoom) / (2 * half)
  const y = Math.cos(rad(angle)) * distance
  const z = Math.sin(rad(angle)) * distance
  return { x: layout.portrait ? 0 : 0.6, y, z, pitch: Math.atan2(y, z - 0.4), half, shift: 0 }
}

const grow = (a: number, b: number, t: number) => Math.exp(mix(Math.log(a), Math.log(b), t))

export function mixPose(a: Pose, b: Pose, t: number): Pose {
  if (t <= 0) return a
  if (t >= 1) return b
  const far = grow(Math.hypot(a.y, a.z), Math.hypot(b.y, b.z), t)
  const angle = mix(Math.atan2(a.z, a.y), Math.atan2(b.z, b.y), t)
  return {
    x: mix(a.x, b.x, t),
    y: Math.cos(angle) * far,
    z: Math.sin(angle) * far,
    pitch: mix(a.pitch, b.pitch, t),
    half: grow(a.half, b.half, t),
    shift: mix(a.shift, b.shift, t),
  }
}
