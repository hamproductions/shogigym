import * as THREE from 'three'
import type { VRM, VRMHumanBoneName } from '@pixiv/three-vrm'
import { centreSprings, fitSprings } from './springs'
import { armSides, type Side } from './arms'
import { createTouch } from './touch'
import { showFace } from './face'
import { newHand, restFingers } from './fingers'
import { newRest, restAt, type Body, type Places, type Rest } from './hands'
import { basisQuaternion, clamp01, damp } from './ik'
import { MAX_LEAN, leanPlanner } from './lean'

export const UNITS_PER_M = 1000 / 35.2

export type Seat = { x: number; z: number; floor: number; style: 'seiza' | 'chair'; tableY: number; tableEdge: number; places: Places }

export type HandPose = Record<string, number[]>

export type Goal = { at: THREE.Vector3; finger: THREE.Vector3; palm: THREE.Vector3; curl: number; grip: boolean; hand: HandPose | null }

export type Character = ReturnType<typeof createCharacter>

const UP = new THREE.Vector3(0, 1, 0)
const AX = new THREE.Vector3(1, 0, 0)
const AY = new THREE.Vector3(0, 1, 0)
const AZ = new THREE.Vector3(0, 0, 1)
const rad = (deg: number) => (deg * Math.PI) / 180

const LEGS = { seiza: { hip: 66, up: 24, shin: 90, ankle: 50 }, chair: { hip: 84, up: 42, shin: 12, ankle: -10 } }
const SHIN = 0.042
const HIP_SHARE = 0.65
const UPRIGHT = 5
const LIFT_OFF = 0.07
const LEAST_ROOM = 0.43
const AROUND = 0.1 * UNITS_PER_M
/** A hand that opens or closes on the thigh lifts a little. */
const LOOSE = 0.018 * UNITS_PER_M
const RESTS: Rest[] = ['laid', 'fist', 'chin', 'table']

const weightsOf = (rest: Rest) => Object.fromEntries(RESTS.map((one) => [one, one === rest ? 1 : 0])) as Record<Rest, number>

function goal(): Goal {
  return { at: new THREE.Vector3(), finger: new THREE.Vector3(), palm: new THREE.Vector3(), curl: 0, grip: false, hand: null }
}

export function createCharacter(vrm: VRM, seat: Seat, root: THREE.Object3D, height: number, random: () => number) {
  const holder = new THREE.Group()
  root.add(holder)
  holder.add(vrm.scene)
  const bone = (name: VRMHumanBoneName) => vrm.humanoid.getNormalizedBoneNode(name)!
  vrm.scene.updateMatrixWorld(true)
  const rest = (name: VRMHumanBoneName) => vrm.scene.worldToLocal(bone(name).getWorldPosition(new THREE.Vector3()))
  const box = new THREE.Box3().setFromObject(vrm.scene)
  const k = (height * UNITS_PER_M) / (box.max.y - box.min.y)
  vrm.scene.scale.setScalar(k)
  fitSprings(vrm, k)
  const s = Math.sign(rest('leftToes').z - rest('leftFoot').z) || 1
  const toBoard = new THREE.Vector3(-seat.x, 0, -seat.z).normalize()
  holder.rotation.y = Math.atan2(s * toBoard.x, s * toBoard.z)
  holder.position.set(seat.x, 0, seat.z)

  const sides = armSides(bone, rest)
  const touch = createTouch(vrm, sides, k, s)

  const legs = (['left', 'right'] as const).map((side) => ({
    upper: bone(`${side}UpperLeg`),
    lower: bone(`${side}LowerLeg`),
    foot: bone(`${side}Foot`),
    out: side === 'right' ? 1 : -1,
  }))
  const rightSign = Math.sign(rest('rightUpperLeg').x) || 1
  const qa = new THREE.Quaternion()
  const legsOf = LEGS[seat.style]
  /** The angle of the thigh. Reaching far, a player comes up from the heels or a little off the chair, over the same feet. */
  const thighAt = (rise: number) => legsOf.hip + (legsOf.up - legsOf.hip) * rise
  const poseLegs = (rise: number) => {
    for (const leg of legs) {
      leg.upper.quaternion.setFromAxisAngle(AY, rad(leg.out * rightSign * s * 7)).multiply(qa.setFromAxisAngle(AX, -s * rad(thighAt(rise))))
      leg.lower.quaternion.setFromAxisAngle(AX, s * rad(thighAt(rise) + legsOf.shin))
      leg.foot.quaternion.setFromAxisAngle(AX, s * rad(legsOf.ankle))
    }
  }
  poseLegs(0)
  holder.updateWorldMatrix(true, true)
  const local = (o: THREE.Object3D) => root.worldToLocal(o.getWorldPosition(new THREE.Vector3()))
  if (seat.style === 'seiza') {
    const low = Math.min(...legs.flatMap((l) => [local(l.lower).y, local(l.foot).y]))
    holder.position.y = seat.floor + SHIN * UNITS_PER_M - low
  } else {
    holder.position.y = seat.floor + 0.075 * UNITS_PER_M - local(legs[0].upper).y
  }
  holder.updateWorldMatrix(true, true)
  const reachOut = Math.min(...legs.map((l) => Math.abs(local(l.lower).z))) - 0.07 * UNITS_PER_M
  const clearance = seat.tableEdge + 0.015 * UNITS_PER_M - reachOut
  if (seat.style === 'seiza') holder.position.addScaledVector(new THREE.Vector3(0, 0, Math.sign(seat.z)), clearance)
  const seated = holder.position.clone()
  /** So much closer can the body move before the hands have no place left between belly and board. */
  const spareRoom = seat.style === 'seiza' ? Math.max(0, Math.abs(local(legs[0].upper).z) - seat.tableEdge - LEAST_ROOM * UNITS_PER_M) : Infinity
  const away = new THREE.Vector3(seat.x, 0, seat.z).normalize()
  const recoil = seat.style === 'seiza' ? { back: 15, up: 0, lean: rad(-16) } : { back: 0.5, up: 0.3, lean: rad(-10) }

  const spine = [bone('spine'), bone('chest'), bone('upperChest')]
  const pelvis = bone('hips')
  const hinge = new THREE.Quaternion()
  const shoulder = bone('rightShoulder')
  const otherShoulder = bone('leftShoulder')
  const neck = bone('neck')
  const head = bone('head')
  const look = new THREE.Object3D()
  if (vrm.lookAt) {
    vrm.lookAt.target = look
    vrm.lookAt.autoUpdate = true
  }

  const fresh = () => ({
    reach: goal(),
    reachW: 0,
    side: 'right' as Side,
    /** What the hands do while they rest, and how much of each resting place there is in the pose right now. */
    rests: { right: 'laid' as Rest, left: 'laid' as Rest },
    weights: { right: weightsOf('laid'), left: weightsOf('laid') },
    /** Leaning to one side, turning to one side, the head to one side, and lifting off the heels for a moment. */
    roll: 0,
    turn: 0,
    tilt: 0,
    settle: 0,
    breathes: true,
    /** How far the body leans forward while it rests. */
    poise: 0,
    /** How much closer to the board the body sits, with the hands in the lap. */
    close: 0,
    /** How much lower the body sits. */
    low: 0,
    flinch: 0,
    flinchTarget: 0,
    stretch: 0,
    excess: 0,
    rise: 0,
    planLean: 0,
    planRise: 0,
    bow: 0,
    slump: 0,
    nod: 0,
    happy: 0,
    sad: 0,
    lookAt: new THREE.Vector3(),
    /** Where the hand is going, so the body leans there before the hand arrives. */
    plan: null as THREE.Vector3 | null,
    /** The body leans after the hand has passed the head, 0 to 1. */
    follows: 1,
    /** The hand is on its way home, so the body sits back with it. */
    leaves: false,
    yaw: 0,
    pitch: 0,
    lean: 0,
    twist: 0,
    blink: 0,
    nextBlink: 1 + random() * 3,
    time: random() * 10,
    pole: new THREE.Vector3(),
  })
  const state = fresh()
  const colliders = root.children.filter((o): o is THREE.Mesh => o instanceof THREE.Mesh && o.userData.armCollider)
  const obstacles = colliders.map(() => new THREE.Box3())
  const table = new THREE.Box3()
  const things = seat.style === 'chair' ? [...obstacles, table] : obstacles
  const trunk = { out: new THREE.Vector3(), reaches: 0 }

  const fwd = new THREE.Vector3()
  const right = new THREE.Vector3()
  const down = new THREE.Vector3(0, -1, 0)
  const tmp = new THREE.Vector3()
  const tmp2 = new THREE.Vector3()
  const pole = new THREE.Vector3()
  const wrist = new THREE.Vector3()
  const wristB = new THREE.Vector3()
  const tip = new THREE.Vector3()
  const digitQ = new THREE.Quaternion()
  const euler = new THREE.Euler(0, 0, 0, 'XYZ')
  const pinchAt = new THREE.Vector3()
  const handQ = new THREE.Quaternion()
  const handQB = new THREE.Quaternion()
  const idle = { right: newRest(), left: newRest() }
  const spare = newRest()
  const fingers = { right: newHand(), left: newHand() }
  const body: Body = {
    fwd,
    right,
    hip: new THREE.Vector3(),
    knee: new THREE.Vector3(),
    chin: new THREE.Vector3(),
    edge: new THREE.Vector3(),
    slide: 0,
  }
  const guard = { right: goal(), left: goal() }
  const worldQ = new THREE.Quaternion()
  const tmpQ = new THREE.Quaternion()

  const setGoal = (g: Goal, at: THREE.Vector3, finger: THREE.Vector3, palm: THREE.Vector3, curl: number, grip: boolean) => {
    g.at.copy(at)
    g.finger.copy(finger).normalize()
    g.palm.copy(palm).normalize()
    g.curl = curl
    g.grip = grip
    return g
  }

  const resolve = (
    side: (typeof sides)[number],
    g: Pick<Goal, 'at' | 'finger' | 'palm'> & { grip?: boolean },
    outWrist: THREE.Vector3,
    outQ: THREE.Quaternion,
  ) => {
    const palm = tmp2.copy(g.palm).addScaledVector(g.finger, -g.palm.dot(g.finger))
    basisQuaternion(g.finger, palm, outQ).multiply(side.restQ)
    outWrist.copy(g.at)
    if (g.grip) outWrist.sub(tmp.copy(side.grip).applyQuaternion(outQ).multiplyScalar(k))
  }

  /** Mixes the resting places of a hand into wrist, handQ, pole and the fingers. */
  const restHand = (side: (typeof sides)[number], dt: number) => {
    const weights = state.weights[side.side]
    let sum = 0
    for (const rest of RESTS) sum += weights[rest] = damp(weights[rest], rest === state.rests[side.side] ? 1 : 0, 4.2, dt)
    let mixed = 0
    wrist.set(0, 0, 0)
    pole.set(0, 0, 0)
    for (const rest of RESTS) {
      const weight = (weights[rest] /= sum)
      if (weight < 0.001) continue
      restAt(rest, side.side, body, seat.places, spare)
      resolve(side, spare, wristB, handQB)
      mixed += weight
      wrist.addScaledVector(wristB, weight)
      pole.addScaledVector(spare.pole, weight)
      if (mixed === weight) handQ.copy(handQB)
      else handQ.slerp(handQB, weight / mixed)
    }
    wrist.divideScalar(mixed)
    /** On its way to the chin a hand goes round the belly, not through it. */
    wrist
      .addScaledVector(seat.style === 'seiza' ? fwd : UP, AROUND * 4 * weights.chin * (1 - weights.chin))
      .addScaledVector(UP, LOOSE * 4 * weights.laid * weights.fist)
    idle[side.side].at.copy(wrist)
    idle[side.side].finger.set(1, 0, 0).applyQuaternion(tmpQ.copy(side.restQ).invert().premultiply(handQ))
    restFingers(fingers[side.side], weights)
  }

  const thigh = rest('leftLowerLeg').distanceTo(rest('leftUpperLeg')) * k
  const riseShift = (rise: number) => ({
    f: thigh * (Math.sin(rad(legsOf.hip)) - Math.sin(rad(thighAt(rise)))),
    u: thigh * (Math.cos(rad(thighAt(rise))) - Math.cos(rad(legsOf.hip))),
  })
  const armLength = () => {
    const chain = sides.find((x) => x.side === state.side)!.chain
    const a = chain.upper.getWorldPosition(tmp)
    const b = chain.lower.getWorldPosition(tmp2)
    const ab = a.distanceTo(b)
    const c = chain.hand.getWorldPosition(a)
    return ab + b.distanceTo(c) + c.distanceTo(pinchAt)
  }
  const rig = vrm.humanoid.normalizedHumanBonesRoot
  const reachPlan = leanPlanner({ rig, bone, holder, root, forward: s, tableY: seat.tableY, effort: seat.style === 'seiza' ? 3 : 0.3, riseShift, armLength })
  const update = (dt: number) => {
    state.time += dt
    state.flinch = damp(state.flinch, state.flinchTarget, state.flinchTarget > state.flinch ? 14 : 2, dt)
    const r = state.reachW > 0.001 ? reachPlan(state.plan ?? state.reach.at, state.lean, state.rise) : { lean: 0, rise: 0, yaw: 0 }
    const engaged = state.reachW > 0.001
    state.planLean = engaged ? Math.max(damp(state.planLean, r.lean, 15, dt), state.planLean - dt * (state.leaves ? 3 : 0.5)) : damp(state.planLean, 0, 4, dt)
    state.planRise = engaged ? Math.max(damp(state.planRise, r.rise, 15, dt), state.planRise - dt * (state.leaves ? 3 : 0.8)) : damp(state.planRise, 0, 4, dt)
    state.rise = damp(state.rise, state.planRise * Math.min(1, state.reachW * 2.5), 8, dt)
    const rise = state.rise + (seat.style === 'seiza' ? LIFT_OFF * state.settle : 0)
    const shift = riseShift(rise)
    holder.position
      .copy(seated)
      .addScaledVector(away, recoil.back * state.flinch - shift.f - Math.min(state.close, spareRoom))
      .addScaledVector(UP, recoil.up * state.flinch + shift.u - state.low)
    poseLegs(rise)
    const breath = state.breathes ? Math.sin(state.time * 1.7) : 0
    const chest = rad(1.1) * (breath + 0.6 * Math.sin(state.time * 0.41)) - state.slump * rad(4)
    shoulder.quaternion.setFromAxisAngle(AY, -s * rad(28) * state.reachW).multiply(qa.setFromAxisAngle(AZ, rightSign * (rad(14) * state.reachW + chest)))
    otherShoulder.quaternion.setFromAxisAngle(AZ, -rightSign * chest)
    const reachLean = state.planLean * Math.min(1, state.reachW * 2.5) * state.follows
    state.stretch =
      state.reachW > 0.5
        ? damp(
            state.stretch,
            Math.min(rad(12), Math.max(0, state.stretch + Math.max(-1, Math.min(1, (state.excess + 0.03 * UNITS_PER_M) / (0.1 * UNITS_PER_M))) * rad(4))),
            3,
            dt,
          )
        : damp(state.stretch, 0, 4, dt)
    const leanTarget =
      rad(UPRIGHT) +
      Math.max(state.poise, Math.min(MAX_LEAN + rad(5), reachLean + state.stretch)) +
      state.bow * rad(seat.style === 'seiza' ? 44 : 24) +
      state.slump * rad(16) +
      recoil.lean * state.flinch
    state.lean = damp(state.lean, leanTarget, state.reachW > 0.05 ? 14 : 5, dt)
    state.twist = damp(state.twist, Math.max(-0.5, Math.min(0.5, r.yaw * 0.35)) * state.reachW, 5, dt)
    const hipLean = Math.max(0, state.lean - rad(UPRIGHT)) * HIP_SHARE
    pelvis.quaternion.setFromAxisAngle(AZ, state.roll).multiply(qa.setFromAxisAngle(AX, s * hipLean))
    hinge.copy(pelvis.quaternion).invert()
    legs.forEach((l) => l.upper.quaternion.premultiply(hinge))
    spine.forEach((b, i) =>
      b.quaternion
        .setFromAxisAngle(AY, (state.twist + state.turn) / 3)
        .multiply(qa.setFromAxisAngle(AZ, state.roll * -0.27))
        .multiply(qa.setFromAxisAngle(AX, s * (state.lean - hipLean) * [0.42, 0.33, 0.25][i])),
    )
    spine[1].quaternion.multiply(qa.setFromAxisAngle(AX, -s * breath * rad(1.2)))

    holder.updateWorldMatrix(true, false)
    neck.parent!.updateWorldMatrix(true, false)
    const neckAt = neck.getWorldPosition(tmp)
    const dir = tmp2.copy(look.position.copy(state.lookAt)).sub(neckAt).applyQuaternion(neck.parent!.getWorldQuaternion(worldQ).invert())
    const yaw = Math.max(-1, Math.min(1, Math.atan2(s * dir.x, s * dir.z)))
    const elev = Math.atan2(dir.y, Math.hypot(dir.x, dir.z))
    state.yaw = damp(state.yaw, yaw, 6, dt)
    state.pitch = damp(state.pitch, Math.max(-0.7, Math.min(0.2 + 0.25 * state.reachW - (state.lean - rad(UPRIGHT)), -elev)), 6, dt)
    const pitch = state.pitch + state.nod * rad(16) + state.bow * rad(8) + state.slump * rad(24)
    neck.quaternion.setFromAxisAngle(AY, state.yaw * 0.4).multiply(qa.setFromAxisAngle(AX, s * pitch * 0.4))
    head.quaternion
      .setFromAxisAngle(AY, state.yaw * 0.6)
      .multiply(qa.setFromAxisAngle(AX, s * pitch * 0.6))
      .multiply(qa.setFromAxisAngle(AZ, s * rightSign * state.tilt))

    rig.updateWorldMatrix(true, true)
    holder.getWorldQuaternion(worldQ)
    fwd.set(0, 0, s).applyQuaternion(worldQ)
    right.set(rightSign, 0, 0).applyQuaternion(worldQ)
    colliders.forEach((mesh, i) => {
      mesh.updateWorldMatrix(true, false)
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox()
      obstacles[i].copy(mesh.geometry.boundingBox!).applyMatrix4(mesh.matrixWorld)
    })

    body.chin
      .set(0.012 * rightSign, -0.05, s * 0.1)
      .applyQuaternion(head.getWorldQuaternion(worldQ))
      .multiplyScalar(UNITS_PER_M)
      .add(head.getWorldPosition(tmp))
    root.localToWorld(body.edge.set(0, seat.tableY, Math.sign(seat.z) * seat.tableEdge))
    const wide = 0.55 * UNITS_PER_M
    table.min.set(body.edge.x - wide, body.edge.y - 0.03 * UNITS_PER_M, -Math.abs(body.edge.z))
    table.max.set(body.edge.x + wide, body.edge.y, Math.abs(body.edge.z))

    for (const side of sides)
      setGoal(
        guard[side.side],
        head
          .getWorldPosition(wristB)
          .addScaledVector(fwd, (seat.style === 'seiza' ? 0.2 : 0.12) * UNITS_PER_M)
          .addScaledVector(UP, -0.1 * UNITS_PER_M)
          .addScaledVector(right, side.sign * 0.12 * UNITS_PER_M),
        UP,
        fwd,
        0.2,
        false,
      )

    vrm.humanoid.update()
    touch.begin(things)
    for (const side of sides) {
      const leg = legs.find((l) => l.out === side.sign)!
      leg.upper.getWorldPosition(body.hip)
      leg.lower.getWorldPosition(body.knee)
      body.slide = 0.15 * clamp01((state.lean - rad(26)) / rad(40))
      restHand(side, dt)
      let hand: HandPose | null = null
      let handW = 0
      if (state.flinch > 0.001) {
        resolve(side, guard[side.side], wristB, handQB)
        wrist.lerp(wristB, state.flinch)
        handQ.slerp(handQB, state.flinch)
      }
      if (side.side === state.side && state.reachW > 0.001) {
        resolve(side, state.reach, wristB, handQB)
        wrist.lerp(wristB, state.reachW)
        handQ.slerp(handQB, state.reachW)
        hand = state.reach.hand
        handW = state.reachW
      }
      pole.lerp(
        tmp
          .copy(right)
          .multiplyScalar(side.sign * 0.4)
          .addScaledVector(down, 0.25)
          .addScaledVector(fwd, -0.7),
        handW,
      )
      if (side.side === state.side) state.pole.copy(pole)
      side.digits.forEach((b, i) => {
        const [x, y, z] = fingers[side.side][side.keys[i]]
        digitQ.setFromEuler(euler.set(x, side.sign * y, side.sign * z))
        if (i < 12 && state.flinch > 0.001) digitQ.slerp(qa.setFromAxisAngle(AZ, side.curlSign * 0.12), state.flinch)
        const e = hand?.[side.keys[i]]
        if (e) digitQ.slerp(qa.setFromEuler(euler.set(e[0], side.sign * e[1], side.sign * e[2])), handW)
        b.quaternion.slerp(digitQ, 1 - Math.exp(-dt * (handW > 0.5 ? 34 : 18)))
      })
      trunk.out
        .setFromMatrixPosition(sides[0].chain.upper.matrixWorld)
        .sub(tmp.setFromMatrixPosition(sides[1].chain.upper.matrixWorld))
        .normalize()
        .multiplyScalar(side.sign)
      trunk.reaches = handW
      const excess = touch.solve(side, wrist, pole, handQ, fwd, trunk, dt)
      if (side.side === state.side) state.excess = excess
      const middle = tmp.setFromMatrixPosition(side.pad[0].matrixWorld)
      tip.setFromMatrixPosition(side.pad[1].matrixWorld)
      tip.addScaledVector(middle.sub(tip), -0.7)
      if (side.side === state.side) pinchAt.copy(tip)
      side.grip.copy(side.chain.hand.worldToLocal(tip))
    }

    showFace(vrm, state, dt, random)
    vrm.humanoid.update()
    vrm.scene.updateWorldMatrix(true, true)
    vrm.update(dt)
  }

  const headPosition = (out: THREE.Vector3) => head.getWorldPosition(out)

  const armBones = sides.map((side) => [side.chain.upper, side.chain.lower, side.chain.hand, side.pad[1]])
  const arms = (out: THREE.Vector3[]) => {
    armBones.flat().forEach((b, i) => b.getWorldPosition(out[i]))
    for (let i = 0; i < 8; i += 4) out[i + 1].lerp(out[i + 2], 0.1)
    for (let i = 0; i < 8; i += 4) out[i].copy(out[i + 1])
  }

  const wall = (flinch: number) => {
    const z = seated.z + Math.sign(seat.z) * recoil.back * flinch
    const front = (seat.style === 'seiza' ? 0.5 : 0.25) * UNITS_PER_M
    const back = 0.3 * UNITS_PER_M
    const [a, b] = [z - Math.sign(seat.z) * front, z + Math.sign(seat.z) * back]
    return { minX: seat.x - 0.3 * UNITS_PER_M, maxX: seat.x + 0.3 * UNITS_PER_M, minZ: Math.min(a, b), maxZ: Math.max(a, b) }
  }

  const reset = () => {
    Object.assign(state, fresh())
    for (const side of sides) for (const b of side.digits) b.quaternion.identity()
  }

  const settle = () => {
    centreSprings(vrm, holder)
    vrm.springBoneManager?.reset()
  }

  const rightSide = sides.find(({ side }) => side === 'right')!
  const lap = (out: THREE.Vector3) => out.copy(idle.right.at).addScaledVector(idle.right.finger, rightSide.grip.length() * k)

  return {
    vrm,
    holder,
    state,
    update,
    headPosition,
    arms,
    pinch: () => pinchAt,
    lap,
    shoulder: (out: THREE.Vector3) => rightSide.chain.upper.getWorldPosition(out),
    wall,
    settle,
    reset,
    dispose: () => holder.removeFromParent(),
    forward: () => fwd,
    right: () => right,
  }
}
