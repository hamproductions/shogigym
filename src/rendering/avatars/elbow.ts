import * as THREE from 'three'
import type { ArmChain } from './ik'

const M = 1000 / 35.2
const STEPS = 18
const TURN = Math.PI / STEPS
const LOW = 0.02 * M
const WIDE = Math.sin((31 * Math.PI) / 180)

const shoulder = new THREE.Vector3()
const axis = new THREE.Vector3()
const wished = new THREE.Vector3()
const side = new THREE.Vector3()
const elbow = new THREE.Vector3()

/** How the trunk stands: which way is out for this arm, and whether the arm may leave the body to reach something, 0 to 1. */
export type Trunk = { out: THREE.Vector3; reaches: number }

/** Turns the elbow round the line from shoulder to wrist to the nearest place that is below the shoulder and beside the body. */
export function settleElbow({ upper, a, b }: ArmChain, wrist: THREE.Vector3, pole: THREE.Vector3, { out, reaches }: Trunk) {
  upper.parent!.updateWorldMatrix(true, false)
  upper.updateMatrixWorld()
  shoulder.setFromMatrixPosition(upper.matrixWorld)
  const scale = elbow.setFromMatrixScale(upper.matrixWorld).x
  const [long, fore] = [a * scale, b * scale]
  axis.subVectors(wrist, shoulder)
  const d = THREE.MathUtils.clamp(axis.length(), Math.abs(long - fore) + 1e-3, (long + fore) * 0.999)
  axis.normalize()
  const along = (long * long + d * d - fore * fore) / (2 * d)
  const bulge = Math.sqrt(Math.max(0, long * long - along * along))
  wished.copy(pole).addScaledVector(axis, -pole.dot(axis))
  if (wished.lengthSq() < 1e-6) return
  wished.normalize()
  side.crossVectors(axis, wished)
  const cost = (turn: number) => {
    elbow
      .copy(axis)
      .multiplyScalar(along)
      .addScaledVector(wished, bulge * Math.cos(turn))
      .addScaledVector(side, bulge * Math.sin(turn))
    const high = Math.max(0, elbow.y + LOW) / M
    const wide = Math.max(0, elbow.dot(out) / long - WIDE) * (1 - reaches)
    return high * 90 + wide * 24 + turn * turn
  }
  let best = 0
  let least = cost(0)
  if (least === 0) return
  for (let i = -STEPS; i < STEPS; i++) {
    const next = cost(i * TURN)
    if (next >= least) continue
    least = next
    best = i * TURN
  }
  for (let step = TURN / 2; step > 0.01; step /= 2)
    for (const turn of [best - step, best + step]) {
      const next = cost(turn)
      if (next >= least) continue
      least = next
      best = turn
    }
  pole.copy(wished).multiplyScalar(Math.cos(best)).addScaledVector(side, Math.sin(best))
}
