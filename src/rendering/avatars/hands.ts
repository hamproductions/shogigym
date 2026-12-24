import * as THREE from 'three'
import type { Side } from './arms'

const M = 1000 / 35.2
const UP = new THREE.Vector3(0, 1, 0)

/** Where a hand rests: flat or as a loose fist on the thigh, at the chin, on the edge of the table. */
export type Rest = 'laid' | 'fist' | 'chin' | 'table'

/**
 * The wrist in metres from the hip joint, the chin or the edge of the table: to the front, up and out to the side.
 * `turn` and `tilt` point the fingers inward and up, `roll` tips the palm inward, in degrees. `elbow` is where the elbow goes: out, up, back.
 * Searched on the models themselves, so that no hand is inside the body or its clothes.
 */
export type Place = { ahead: number; up: number; out: number; turn: number; tilt: number; roll: number; elbow: [number, number, number] }
export type Places = Record<Rest, Place>

export type RestGoal = { at: THREE.Vector3; finger: THREE.Vector3; palm: THREE.Vector3; pole: THREE.Vector3 }

export const newRest = (): RestGoal => ({ at: new THREE.Vector3(), finger: new THREE.Vector3(), palm: new THREE.Vector3(), pole: new THREE.Vector3() })

export type Body = {
  fwd: THREE.Vector3
  right: THREE.Vector3
  hip: THREE.Vector3
  knee: THREE.Vector3
  chin: THREE.Vector3
  /** The middle of the edge of the table. */
  edge: THREE.Vector3
  /** How far the hands go forward on the thighs with a deep lean, in metres. */
  slide: number
}

export const PLACES: Record<'she' | 'he', Places> = {
  she: {
    laid: { ahead: 0.214, up: 0.125, out: 0.039, turn: 34, tilt: -8, roll: 14, elbow: [0.51, -0.77, 0.82] },
    fist: { ahead: 0.215, up: 0.13, out: 0.038, turn: 13, tilt: -8, roll: 32, elbow: [0.78, -0.81, 0.84] },
    chin: { ahead: 0.024, up: -0.063, out: 0.006, turn: 33, tilt: 62, roll: 4, elbow: [0.03, -0.35, -0.47] },
    table: { ahead: 0.08, up: 0.05, out: 0.239, turn: 31, tilt: 3, roll: 5, elbow: [0.08, -0.73, 0.64] },
  },
  he: {
    laid: { ahead: 0.166, up: 0.125, out: 0.06, turn: 31, tilt: 8, roll: -5, elbow: [0.57, -0.51, 1] },
    fist: { ahead: 0.129, up: 0.143, out: 0.06, turn: 10, tilt: -3, roll: 20, elbow: [0.41, 0.2, 1] },
    chin: { ahead: 0.033, up: -0.03, out: 0.037, turn: 20, tilt: 88, roll: 9, elbow: [0.4, -0.72, -0.32] },
    table: { ahead: 0.091, up: 0.038, out: 0.109, turn: 34, tilt: 7, roll: 0, elbow: [0.53, -0.54, 0.76] },
  },
}

/** On a chair the elbows are above the table. */
export const AT_TABLE: Record<'she' | 'he', Places> = {
  she: { ...PLACES.she, chin: { ahead: 0.02, up: -0.067, out: 0.009, turn: 30, tilt: 66, roll: 9, elbow: [0, -0.33, -0.48] } },
  he: { ...PLACES.he, chin: { ahead: 0.04, up: -0.036, out: 0.015, turn: 20, tilt: 88, roll: 11, elbow: [0.62, -0.62, -0.35] } },
}

const along = new THREE.Vector3()
const inward = new THREE.Vector3()
const sin = (deg: number) => Math.sin((deg * Math.PI) / 180)
const cos = (deg: number) => Math.cos((deg * Math.PI) / 180)

export function restAt(rest: Rest, side: Side, { fwd, right, hip, knee, chin, edge, slide }: Body, places: Places, { at, finger, palm, pole }: RestGoal) {
  const { tilt, roll, elbow, out } = places[rest]
  let { ahead, up, turn } = places[rest]
  const onThigh = rest === 'laid' || rest === 'fist'
  if (onThigh) {
    ahead += slide
    up += slide * 0.65
    turn *= 1 - slide * 4
  }
  inward.copy(right).multiplyScalar(side === 'right' ? -1 : 1)
  if (onThigh) {
    along.subVectors(knee, hip)
    along.addScaledVector(inward, -along.dot(inward)).normalize()
    at.copy(hip)
  } else {
    along.copy(fwd)
    at.copy(rest === 'chin' ? chin : edge)
  }
  at.addScaledVector(along, ahead * M)
    .addScaledVector(UP, up * M)
    .addScaledVector(inward, -out * M)
  finger
    .copy(along)
    .multiplyScalar(cos(turn) * cos(tilt))
    .addScaledVector(inward, sin(turn) * cos(tilt))
    .addScaledVector(UP, sin(tilt))
    .normalize()
  if (rest === 'chin') palm.copy(fwd).negate().addScaledVector(inward, 0.3)
  else palm.copy(UP).multiplyScalar(-cos(roll)).addScaledVector(inward, sin(roll))
  pole.set(0, 0, 0).addScaledVector(inward, -elbow[0]).addScaledVector(UP, elbow[1]).addScaledVector(fwd, -elbow[2])
}
