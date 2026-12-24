import * as THREE from 'three'
import type { VRM } from '@pixiv/three-vrm'
import type { ArmSide } from './arms'
import { createContact, fleshOf, type Bead } from './contact'
import { settleElbow, type Trunk } from './elbow'
import { solveArm } from './ik'

const M = 1000 / 35.2
const TRIES = 10
const EASES = 7
const SWINGS = 0.09 * M
const HAND = 0.3 * M
const PALM = 0.015
const GAP = 0.002 * M
/** No push moves a hand further than this, so an arm never flies away. */
const MOST = 0.1 * M
const SUNK = 0.09 * M
const FASTEST = 1.2 * M
const AT_REST = 0.35 * M
/** A resting hand sinks back only while there is this much more room, so that breathing never makes it jump. */
const AHEAD = 0.78
const CLEAN = 0.0005 * M
/** Other places for the elbow when the first way out fails. */
const STARTS = [
  { ahead: 0, up: 0 },
  { ahead: 0.5, up: 0 },
  { ahead: 0.3, up: 0.4 },
]

/** A bead between two bones. `share` is how much of a push moves the wrist, the rest swings the elbow. */
type Placed = Bead & { a: THREE.Object3D; b: THREE.Object3D; t: number; share: number }

/** Keeps fingers, palms and forearms out of the body, the clothes and the other arm, whatever the pose. */
export function createTouch(vrm: VRM, sides: ArmSide[], scale: number, forward: number) {
  vrm.scene.updateMatrixWorld(true)
  const contact = createContact(vrm, forward)
  const flesh = fleshOf(vrm, scale)
  const arms = sides.map(({ side, digits, chain }) => {
    const raw = (name: string) => flesh(vrm.humanoid.getRawBoneNode(`${side}${name}` as never)?.name ?? '')
    const bead = (a: THREE.Object3D, b: THREE.Object3D, t: number, r: number, share = 1): Placed => ({ a, b, t, r, share, at: new THREE.Vector3() })
    const named = [...['Index', 'Middle', 'Ring', 'Little'], 'Thumb'].map((finger, f) => {
      const names = finger === 'Thumb' ? ['Metacarpal', 'Proximal', 'Distal'] : ['Proximal', 'Intermediate', 'Distal']
      const bones = names.map((_, i) => digits[f * 3 + i])
      const [near, mid, end] = names.map((name) => raw(finger + name))
      const palm = finger === 'Thumb' ? [] : [0.4, 0.75].map((t) => bead(chain.hand, bones[0], t, PALM * scale))
      return [
        ...palm,
        bead(bones[0], bones[1], 0, Math.max(near, finger === 'Thumb' ? 0 : 0.011 * scale)),
        bead(bones[0], bones[1], 0.5, near),
        bead(bones[1], bones[2], 0, Math.max(near, mid)),
        bead(bones[1], bones[2], 0.5, mid),
        bead(bones[2], bones[1], 0, end),
        bead(bones[2], bones[1], -0.35, end),
        bead(bones[2], bones[1], -0.75, end * 0.9),
      ]
    })
    const fore = [0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.86, 1].map((t) => bead(chain.lower, chain.hand, t, raw('LowerArm') * (1.02 - 0.3 * t), t * t))
    const upper = [0.35, 0.7].map((t) => bead(chain.upper, chain.lower, t, raw('UpperArm') * 0.9, 0))
    return {
      beads: [...fore, ...named.flat()],
      chains: [[...upper, ...fore], ...named],
      shift: new THREE.Vector3(),
      swing: new THREE.Vector3(),
      shown: new THREE.Vector3(),
    }
  })
  const a = new THREE.Vector3()
  const way = new THREE.Vector3()
  const other = new THREE.Vector3()
  const goal = new THREE.Vector3()
  const bend = new THREE.Vector3()
  const push = new THREE.Vector3()
  let boxes: THREE.Box3[] = []
  const best = { shift: new THREE.Vector3(), swing: new THREE.Vector3() }
  const kept = { shift: new THREE.Vector3(), swing: new THREE.Vector3() }
  /** The parts of the arm that already has its place. */
  const done: { from: Bead; to: Bead }[] = []

  const place = (bead: Placed) => bead.at.setFromMatrixPosition(bead.a.matrixWorld).lerp(a.setFromMatrixPosition(bead.b.matrixWorld), bead.t)

  /** The way out of the body goes up and to the front, never down between the legs or behind the back. */
  const outward = (ahead: THREE.Vector3) => {
    way.y = Math.max(way.y, 0)
    const back = Math.min(0, way.dot(ahead))
    way.addScaledVector(ahead, -back)
    if (way.lengthSq() < 0.05) way.copy(ahead)
    way.normalize()
  }

  const deepest = (bead: Bead, ahead: THREE.Vector3) => {
    let depth = contact.depth(bead, way)
    if (depth) outward(ahead)
    for (const { min, max } of boxes) {
      const { x, y, z } = bead.at
      if (x < min.x || x > max.x || z < min.z || z > max.z) continue
      const under = max.y + bead.r - y
      if (under <= depth || under > SUNK) continue
      depth = under
      way.set(0, 1, 0)
    }
    for (const { from, to } of done) {
      a.subVectors(to.at, from.at)
      const t = THREE.MathUtils.clamp(other.subVectors(bead.at, from.at).dot(a) / Math.max(1e-6, a.lengthSq()), 0, 1)
      const inside = bead.r + THREE.MathUtils.lerp(from.r, to.r, t) + GAP - other.addScaledVector(a, -t).length()
      if (inside <= depth) continue
      depth = inside
      way.copy(other).normalize()
    }
    return depth
  }

  return {
    /** `things` are the board, the stands and the table. */
    begin: (things: THREE.Box3[]) => {
      boxes = things
      contact.refresh()
      done.length = 0
    },
    solve: (side: ArmSide, wrist: THREE.Vector3, pole: THREE.Vector3, handQ: THREE.Quaternion, ahead: THREE.Vector3, trunk: Trunk, dt: number) => {
      const arm = arms[sides.indexOf(side)]
      const { chain } = side
      contact.around(wrist, HAND)
      const put = () => {
        settleElbow(chain, goal.copy(wrist).add(arm.shift), bend.copy(pole).add(arm.swing), trunk)
        const excess = solveArm(chain, goal, bend, handQ)
        chain.upper.updateWorldMatrix(false, true)
        return excess
      }
      /** Pushes until nothing touches. Returns how deep the arm still is. */
      const free = () => {
        let left = 0
        for (let i = 0; i < TRIES; i++) {
          put()
          let hit = 0
          let share = 1
          for (const bead of arm.beads) {
            place(bead)
            const depth = deepest(bead, ahead)
            if (depth <= hit) continue
            hit = depth
            share = bead.share
            push.copy(way)
          }
          left = hit
          if (hit < CLEAN) break
          arm.shift.addScaledVector(push, hit * share).clampLength(0, MOST)
          arm.swing.addScaledVector(push, (hit * (1 - share)) / SWINGS).clampLength(0, 0.9)
        }
        return left
      }
      const touches = () => {
        put()
        return arm.beads.some((bead) => {
          place(bead)
          return deepest(bead, ahead) > CLEAN
        })
      }
      let least = 0
      if (touches()) least = free()
      else {
        kept.shift.copy(arm.shift)
        kept.swing.copy(arm.swing)
        arm.shift.multiplyScalar(AHEAD)
        arm.swing.multiplyScalar(AHEAD)
        const back = touches() ? 1 : Math.max(AHEAD, Math.exp(-dt * EASES))
        arm.shift.copy(kept.shift).multiplyScalar(back)
        arm.swing.copy(kept.swing).multiplyScalar(back)
      }
      if (least > CLEAN) {
        best.shift.copy(arm.shift)
        best.swing.copy(arm.swing)
        for (const out of STARTS) {
          arm.shift.set(0, 0, 0)
          arm.swing.copy(ahead).multiplyScalar(out.ahead)
          arm.swing.y += out.up
          const left = free()
          if (left >= least) continue
          least = left
          best.shift.copy(arm.shift)
          best.swing.copy(arm.swing)
          if (left < CLEAN) break
        }
        arm.shift.copy(best.shift)
        arm.swing.copy(best.swing)
      }
      /** Never faster than a hand can move. */
      const most = (trunk.reaches > 0 ? FASTEST : AT_REST) * Math.max(dt, 1 / 240)
      other.subVectors(arm.shift, arm.shown)
      if (other.length() > most && dt < 0.5) arm.shift.copy(arm.shown).add(other.setLength(most))
      arm.shown.copy(arm.shift)
      const excess = put()
      for (const chained of arm.chains) {
        chained.forEach(place)
        for (let i = 1; i < chained.length; i++) done.push({ from: chained[i - 1], to: chained[i] })
      }
      return excess
    },
  }
}
