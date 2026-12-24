import * as THREE from 'three'
import { Color } from 'tsshogi'
import { clamp01, ease } from './ik'

const UP = new THREE.Vector3(0, 1, 0)
const Z = new THREE.Vector3(0, 0, 1)
const HOVER_Y = 0.46
const PAD = 0.16
const PAD_BACK = 0.16
const PAD_AHEAD = 0.12
const PAD_SIDE = 0.16

export type Shape = 'rest' | 'open' | 'pick' | 'hold' | 'strike'

export type Reach = {
  at: THREE.Vector3
  shape: Shape
  next: Shape
  blend: number
  /** How far the wrist is bent up before the snap, 0 to 1. */
  cock: number
  /** How far the hand is rolled so that the index finger comes under the piece, 0 to 1. */
  roll: number
  /** How far the fingers are spread by a piece that turns between them, 0 to 1. */
  wide: number
  /** How firmly a piece sits between the fingers, 0 to 1. */
  held: number
  taken: boolean
}

type Take = { at: THREE.Vector3; rest: THREE.Vector3; fromQ: THREE.Quaternion; toQ: THREE.Quaternion; promoted: boolean; depth: number; big?: boolean }

export type StrokePlan = {
  color: Color
  from: THREE.Vector3
  to: THREE.Vector3
  fromQ: THREE.Quaternion
  toQ: THREE.Quaternion
  depth: number
  half: number
  width: number
  turns: boolean
  drop: boolean
  take?: Take
  /** The hand already waits at the edge of the board. */
  ready: boolean
  /** How long ago the last move was made, in ms. A hand in a run of moves keeps its pace. */
  gap: number
  random: () => number
  mesh: THREE.Object3D
  takenMesh?: THREE.Object3D
}

export type Stroke = ReturnType<typeof planStroke>

function times({ from, to, ready, drop, take, turns }: StrokePlan, tempo: number) {
  const squares = Math.hypot(to.x - from.x, to.z - from.z)
  const past = (a: THREE.Vector3, b: THREE.Vector3) => 10 * Math.max(0, a.distanceTo(b) - 5)
  let t = 0
  const next = (ms: number) => (t += ms * tempo)
  const grab = next(ready ? 115 : take ? 310 : 360)
  const lifted = take ? next(45) : 0
  const laying = take ? next(230 + past(take.at, take.rest)) : 0
  const laid = take ? next(45) : 0
  const touch = take ? next(180 + past(take.rest, from)) : grab
  const lift = next(take || ready ? 40 : 60)
  const hover = next(drop ? 330 : (take ? 205 : ready ? 190 : 230) + 21 * Math.min(8, Math.max(0, squares - 1)) + (turns ? 50 : 0))
  const snap = next(take || ready ? 40 : 60)
  const contact = t + 45
  return { grab, lifted, laying, laid, touch, lift, hover, snap, contact, flat: contact + 40, straight: contact + 125, done: contact + 165 }
}

export function planStroke(plan: StrokePlan) {
  const { color, random } = plan
  const ahead = new THREE.Vector3(0, 0, color === Color.WHITE ? 1 : -1)
  const side = new THREE.Vector3().crossVectors(ahead, UP)
  const own = (color === Color.WHITE ? 1.06 : 0.97) * (0.95 + random() * 0.1)
  const pressed = (plan.gap - 60) / times(plan, 1).contact
  return {
    ...plan,
    ahead,
    side,
    marks: times(plan, Math.min(own, Math.max(0.55, pressed))),
    skew: { x: (random() - 0.3) * 0.12, z: -0.05 - random() * 0.05, yaw: (random() - 0.65) * 0.16 },
    bow: 0.25 + random() * 0.5,
    start: plan.from.clone(),
    now: 0,
    live: false,
  }
}

const span = (t: number, from: number, to: number) => clamp01((t - from) / Math.max(1, to - from))
const glide = (u: number) => u * u * u * (u * (u * 6 - 15) + 10)

const c1 = new THREE.Vector3()
const c2 = new THREE.Vector3()
const q1 = new THREE.Quaternion()

export function bezier(out: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, u: number) {
  const v = 1 - u
  const [wa, wb, wc, wd] = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u]
  return out.set(a.x * wa + b.x * wb + c.x * wc + d.x * wd, a.y * wa + b.y * wb + c.y * wc + d.y * wd, a.z * wa + b.z * wb + c.z * wc + d.z * wd)
}

/** The nose of the piece: up while it is carried, down for the snap, flat after it. Radians. */
export function noseAt({ marks: m }: Stroke, t: number) {
  if (t < m.lift) return -0.12 * span(t, m.touch, m.lift)
  if (t < m.hover) return -0.12 - 0.1 * ease(span(t, m.lift, m.hover))
  if (t < m.snap) return -0.22 - 0.06 * ease(span(t, m.hover, m.snap))
  if (t < m.contact) return -0.28 + 0.52 * ease(span(t, m.snap, m.contact))
  return 0.24 * (1 - span(t, m.contact, m.flat) ** 2)
}

type Posed = { position: THREE.Vector3; quaternion: THREE.Quaternion }

/** Turning keeps the middle of the piece on its way, so it does not hop. */
const underAt = (depth: number, roll: number) => (depth * (1 - Math.cos(roll))) / 2

function turnIn(posed: Posed, axis: THREE.Vector3, lean: number, base: THREE.Quaternion, roll: number, { half, depth }: { half: number; depth: number }) {
  posed.quaternion.setFromAxisAngle(axis, lean).multiply(base).multiply(q1.setFromAxisAngle(Z, roll))
  posed.position.y += underAt(depth, roll) + half * Math.abs(Math.sin(lean))
}

/** How far a promoting piece has been turned over, 0 to 1. */
const turnedAt = ({ marks: m }: Stroke, t: number) => ease(span(span(t, m.lift, m.hover), 0.12, 0.82))

const yawed = new THREE.Quaternion()
const across = new THREE.Vector3()

export function poseOwn(s: Stroke, t: number, posed: Posed) {
  const { marks: m, from, to, skew, side, ahead } = s
  const u = span(t, m.lift, m.hover)
  const go = glide(u)
  const off = 1 - ease(span(t, m.flat, m.straight))
  posed.position.lerpVectors(from, to, go)
  posed.position
    .addScaledVector(side, (skew.x * go + s.bow * Math.sin(Math.PI * u) * Math.min(1, from.distanceTo(to) / 4)) * off)
    .addScaledVector(ahead, skew.z * go * off)
  const up = ease(span(t, m.touch, m.lift)) * 0.16
  const hover = up + (HOVER_Y - up) * ease(clamp01(u * 1.6)) + (s.drop ? 0.7 : 0.38) * Math.sin(Math.PI * u) ** 1.3
  posed.position.y =
    THREE.MathUtils.lerp(from.y, to.y, ease(clamp01(u * 1.4))) +
    (t < m.snap ? hover + 0.05 * ease(span(t, m.hover, m.snap)) : (HOVER_Y + 0.05) * (1 - span(t, m.snap, m.contact) ** 1.7))
  yawed.slerpQuaternions(s.fromQ, s.toQ, ease(clamp01(u * 1.3)))
  yawed.premultiply(q1.setFromAxisAngle(UP, skew.yaw * go * off))
  const roll = s.turns ? Math.PI * turnedAt(s, t) : 0
  turnIn(posed, across.crossVectors(UP, ahead), noseAt(s, t), yawed, t >= m.contact ? 0 : roll, s)
}

export function poseTaken(s: Stroke, t: number, posed: Posed) {
  const { marks: m, take, ahead } = s
  if (!take) return
  const u = span(t, m.lifted, m.laying)
  posed.position.lerpVectors(take.at, take.rest, glide(u))
  posed.position.y +=
    0.18 * ease(span(t, m.grab, m.lifted)) * (1 - u) +
    1.15 * Math.sin(Math.PI * clamp01(u * 0.92)) +
    0.28 * ease(clamp01(u * 2)) * (1 - span(t, m.laying, m.laid) ** 1.5)
  yawed.slerpQuaternions(take.fromQ, take.toQ, ease(span(u, 0.08, 0.86)))
  const roll = take.promoted ? Math.PI * (1 - ease(span(u, 0.15, 0.8))) : 0.5 * Math.sin(Math.PI * u)
  turnIn(posed, across.crossVectors(UP, ahead), -0.1 * Math.sin(Math.PI * u), yawed, roll, { half: s.half, depth: take.depth })
}

const posed = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() }

const lever = new THREE.Vector3()

/** The middle finger lies on the piece beside its centre: behind it to press, before it to carry. */
function onTop(out: THREE.Vector3, { ahead, side }: Stroke, at: THREE.Vector3, depth: number, hold = 0, nose = 0, spread = 0) {
  lever
    .set(0, depth + PAD + spread, 0)
    .addScaledVector(ahead, THREE.MathUtils.lerp(-PAD_BACK, PAD_AHEAD, hold))
    .addScaledVector(side, PAD_SIDE)
  return out.copy(at).add(lever.applyAxisAngle(across.crossVectors(UP, ahead), nose))
}

const top = new THREE.Vector3()
const next = new THREE.Vector3()

function set(out: Reach, shape: Shape, next: Shape, blend: number, cock: number, hold: number, taken: boolean) {
  Object.assign(out, { shape, next, blend: ease(clamp01(blend)), cock, roll: 0, wide: 0, held: hold, taken })
}

/** Where the fingertips are and what the fingers do. Everything in the coordinates of the board. */
export function reachAt(s: Stroke, t: number, out: Reach) {
  const { marks: m, take, ahead, side } = s
  if (t < m.grab) {
    const first = onTop(top, s, take ? take.at : s.from, take ? take.depth : s.depth)
    const u = glide(span(t, 0, m.grab))
    /** Forward and outside out of the lap, not up: the head is coming down there. */
    c1.copy(s.start)
      .addScaledVector(UP, Math.max(0.7, 1.5 - s.start.y))
      .addScaledVector(ahead, 2.4)
      .addScaledVector(side, 2.6 + 0.5 * s.bow)
    c2.copy(first)
      .addScaledVector(UP, 1.7)
      .addScaledVector(ahead, -1.1)
      .addScaledVector(side, 1.4 * s.bow)
    bezier(out.at, s.start, c1, c2, first, u)
    return set(out, u < 0.6 ? 'rest' : 'open', u < 0.6 ? 'open' : 'pick', u < 0.6 ? u / 0.6 : (u - 0.6) / 0.4, 0.25 * Math.sin(Math.PI * u), 0, !!take)
  }
  if (take && t < m.laid) {
    poseTaken(s, t, posed)
    const hold = ease(span(t, m.lifted - 20, m.lifted + 60)) * (1 - ease(span(t, m.laying - 10, m.laid)))
    onTop(out.at, s, posed.position, take.depth, hold)
    set(
      out,
      'pick',
      t < m.laying ? 'hold' : 'strike',
      t < m.laying ? hold : 1 - hold,
      0,
      Math.min(1, span(t, m.grab, m.lifted)) * (1 - span(t, m.laying, m.laid)),
      true,
    )
    out.roll = hold
    return
  }
  if (take && t < m.touch) {
    const u = glide(span(t, m.laid, m.touch))
    onTop(top, s, take.rest, take.depth)
    onTop(next, s, s.from, s.depth)
    c1.copy(top).addScaledVector(UP, 1.3)
    c2.copy(next).addScaledVector(UP, 1.2).addScaledVector(ahead, -0.6)
    bezier(out.at, top, c1, c2, next, u)
    return set(out, 'open', 'pick', u, 0.2 * Math.sin(Math.PI * u), 0, false)
  }
  poseOwn(s, t, posed)
  const roll = s.turns && t < m.contact ? Math.PI * turnedAt(s, t) : 0
  const wide = Math.sin(roll)
  posed.position.y -= underAt(s.depth, roll)
  const hold = ease(span(t, m.lift - 30, m.lift + 70)) * (1 - ease(span(t, m.snap, m.contact)))
  onTop(out.at, s, posed.position, s.depth, hold, noseAt(s, t), wide * (s.width - s.depth / 2))
  if (t > m.straight) out.at.addScaledVector(UP, 0.35 * ease(span(t, m.straight, m.done))).addScaledVector(ahead, -0.2 * ease(span(t, m.straight, m.done)))
  const cock = ease(span(t, m.lift, m.hover)) * 0.45 + 0.55 * ease(span(t, m.hover - 40, m.snap))
  set(
    out,
    t < m.snap ? 'pick' : 'hold',
    t < m.snap ? 'hold' : 'strike',
    t < m.snap ? hold : span(t, m.snap, m.contact),
    cock * (1 - span(t, m.snap, m.contact)),
    Math.min(1, span(t, m.touch, m.lift)) * (1 - span(t, m.snap, m.contact)),
    false,
  )
  out.roll = hold
  out.wide = wide
}
