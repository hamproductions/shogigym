import * as THREE from 'three'
import type { VRMHumanBoneName } from '@pixiv/three-vrm'

const UP = new THREE.Vector3(0, 1, 0)
const RISES = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1]
const SHOULDER = (0.26 * 1000) / 35.2
const HEAD_ROOM = (0.12 * 1000) / 35.2
const rad = (deg: number) => (deg * Math.PI) / 180

export const MAX_LEAN = rad(76)

type Parts = {
  rig: THREE.Object3D
  bone: (name: VRMHumanBoneName) => THREE.Object3D
  holder: THREE.Object3D
  root: THREE.Object3D
  forward: number
  tableY: number
  /** What rising costs against leaning. */
  effort: number
  riseShift: (rise: number) => { f: number; u: number }
  armLength: () => number
}

/** How far the body has to lean and rise so that the arm reaches a place on the board. */
export function leanPlanner({ rig, bone, holder, root, forward, tableY, effort, riseShift, armLength }: Parts) {
  const base0 = new THREE.Vector3()
  const high = new THREE.Vector3()
  const plan = {
    hips: new THREE.Vector3(),
    sh0: new THREE.Vector3(),
    hd0: new THREE.Vector3(),
    f: new THREE.Vector3(),
    axis: new THREE.Vector3(),
    edge: new THREE.Vector3(),
    at: new THREE.Vector3(),
    q: new THREE.Quaternion(),
  }
  return (target: THREE.Vector3, leaning: number, risen: number) => {
    rig.updateWorldMatrix(true, true)
    const f = plan.f.set(0, 0, forward).applyQuaternion(holder.getWorldQuaternion(plan.q)).setY(0).normalize()
    const axis = plan.axis.crossVectors(UP, f).normalize()
    const hips = bone('hips').getWorldPosition(plan.hips)
    plan.q.setFromAxisAngle(axis, -leaning)
    const sh0 = bone('rightUpperArm').getWorldPosition(plan.sh0).sub(hips).applyQuaternion(plan.q)
    const hd0 = bone('head').getWorldPosition(plan.hd0).sub(hips).applyQuaternion(plan.q)
    const cur = riseShift(risen)
    const table = root.localToWorld(plan.edge.set(0, tableY, 0))
    const reach = armLength() * 0.93
    let best = { lean: 0, rise: 0 }
    let bestCost = Infinity
    for (const rise of RISES) {
      const shift = riseShift(rise)
      const base = base0
        .copy(hips)
        .addScaledVector(f, shift.f - cur.f)
        .addScaledVector(UP, shift.u - cur.u)
      for (let lean = 0; lean <= MAX_LEAN; lean += rad(2)) {
        plan.q.setFromAxisAngle(axis, lean)
        if (high.copy(hd0).applyQuaternion(plan.q).add(base).y < table.y + HEAD_ROOM) break
        const miss = Math.max(0, plan.at.copy(sh0).applyQuaternion(plan.q).add(base).distanceTo(target) - reach)
        /** With the shoulder close to the board the elbow would have to stick up. */
        const low = Math.max(0, table.y + SHOULDER - plan.at.y)
        const cost = miss * 100 + lean / MAX_LEAN + rise * effort + low * 4
        if (cost < bestCost) {
          bestCost = cost
          best = { lean, rise }
        }
        if (!miss) break
      }
    }
    const p = holder.worldToLocal(base0.copy(target))
    return { ...best, yaw: Math.atan2(forward * p.x, forward * p.z) }
  }
}
