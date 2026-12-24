import * as THREE from 'three'
import { Color } from 'tsshogi'
import type { Rest } from './hands'
import { damp, ease } from './ik'

export type Mood = 'check' | 'loss' | 'won' | 'lost'

/** What is going on around a player. Places are in the coordinates of the board. */
export type Scene = {
  turn: 'mine' | 'theirs' | null
  /** The hand is at work. */
  busy: boolean
  chair: boolean
  still: boolean
  /** The piece or hand the other one is moving right now. */
  watched: THREE.Vector3 | null
}

export type Bearing = {
  /** How far the body leans in, from 0 (upright) to 1 (over the board). */
  lean: number
  roll: number
  turn: number
  tilt: number
  settle: number
  bow: number
  slump: number
  smile: number
  right: Rest
  left: Rest
  /** Eye to eye with the other player. */
  meets: boolean
  gaze: THREE.Vector3
}

type Attitude = { lean: number; right: Rest; left: Rest; tilt?: number; lasts: [number, number] }

const BOW = 1.2
const CHANGES = 1.8
/** On a chair the table is in the way of a deep lean. */
const AT_TABLE = 0.6
/** Across from you: how far the body leans, in degrees, and how low it sits before an arm meets the board. */
export const DEEPEST: Record<Color, { lean: number; low: number }> = { [Color.BLACK]: { lean: 38, low: 3 }, [Color.WHITE]: { lean: 44, low: 5 } }
const HANDS: Record<Color, [Rest, Rest]> = { [Color.BLACK]: ['laid', 'laid'], [Color.WHITE]: ['fist', 'fist'] }
const SIDE: Record<Color, { turn: number; roll: number }> = { [Color.BLACK]: { turn: -0.05, roll: 0.012 }, [Color.WHITE]: { turn: 0.045, roll: -0.016 } }

const THINKING: Record<Color, Attitude[]> = {
  [Color.BLACK]: [
    { lean: 0.8, right: 'laid', left: 'laid', lasts: [3, 6] },
    { lean: 0.95, right: 'chin', left: 'fist', tilt: 0.09, lasts: [4, 8] },
    { lean: 1, right: 'fist', left: 'fist', lasts: [4, 7] },
    { lean: 0.55, right: 'chin', left: 'laid', tilt: -0.05, lasts: [3, 6] },
  ],
  [Color.WHITE]: [
    { lean: 0.8, right: 'fist', left: 'fist', lasts: [3, 6] },
    { lean: 0.9, right: 'chin', left: 'fist', tilt: -0.08, lasts: [4, 8] },
    { lean: 1.1, right: 'fist', left: 'fist', lasts: [4, 7] },
    { lean: 0.6, right: 'chin', left: 'fist', tilt: 0.06, lasts: [3, 6] },
  ],
}

const between = (random: () => number, [from, to]: readonly [number, number]) => from + (to - from) * random()

export type Posture = ReturnType<typeof createPosture>

export function createPosture(color: Color, random: () => number) {
  const ahead = color === Color.BLACK ? -1 : 1
  const [right, left] = HANDS[color]
  const bearing: Bearing = { lean: 0, roll: 0, turn: 0, tilt: 0, settle: 0, bow: 0, slump: 0, smile: 0, right, left, meets: false, gaze: new THREE.Vector3() }
  const moved = new THREE.Vector3(0, 0, 0)
  const spot = new THREE.Vector3(0, 0, -ahead * 1.2)
  let clock = random() * 20
  let since = 0
  let turn: Scene['turn'] = null
  let attitude: Attitude | null = null
  let attitudeFor = 0
  let next = 0
  let dwell = 0
  let looks = 0
  let glance = 0
  let nextGlance = between(random, [9, 18])
  let nextSettle = between(random, [14, 26])
  let settling = 0
  let mood: { kind: Mood; for: number } | null = null
  let bow = 0
  let changed = 0
  let hurried = false

  const look = (x: number, z: number) => spot.set(THREE.MathUtils.clamp(x, -4.4, 4.4), 0, THREE.MathUtils.clamp(z, -4.8, 4.8))
  const near = (spread: number) => look(moved.x + (random() - 0.5) * spread, moved.z + (random() - 0.5) * spread)

  /** The moved piece first, then what is around it, both camps and the pieces in hand. */
  const read = () => {
    looks++
    if (looks === 1) return near(0)
    const r = random()
    if (r < 0.45) return near(4)
    if (r < 0.7) return look((random() - 0.5) * 8, -ahead * (2 + random() * 2.6))
    if (r < 0.92) return look((random() - 0.5) * 8, ahead * (2 + random() * 2.6))
    return spot.set(-ahead * 6, 0, -ahead * 3.6)
  }

  const step = (dt: number, { turn: now, busy, chair, still, watched }: Scene) => {
    clock += dt
    since += dt
    changed = Math.max(0, changed - dt)
    if (now !== turn) {
      turn = now
      changed = CHANGES
      since = looks = dwell = 0
      attitude = null
      next = 0.5 + random() * 0.6
    }
    const thinks = turn === 'mine' && !busy
    if (thinks && !still && since > next && (attitudeFor -= dt) <= 0) {
      const choices = THINKING[color].filter((one) => one !== attitude)
      attitude = choices[Math.floor(random() * choices.length)]
      attitudeFor = between(random, attitude.lasts)
      changed = CHANGES
    }
    if (!thinks) attitudeFor = 0
    const pose = thinks ? attitude : null

    if ((dwell -= dt) <= 0) {
      if (turn === 'mine') read()
      else if (looks++ < 1) near(0)
      else near(5)
      dwell = turn === 'mine' ? (looks === 1 ? 1.1 : between(random, [0.5, 1.7])) : looks === 1 ? 1.8 : between(random, [2.2, 4.6])
    }
    if (!busy && turn !== 'mine' && !watched && (nextGlance -= dt) < 0) {
      glance = between(random, [1, 1.7])
      nextGlance = between(random, [15, 30])
    }
    glance = Math.max(0, glance - dt)
    if (watched) glance = 0

    if (!still && !busy && (nextSettle -= dt) < 0) {
      settling = 1.4
      nextSettle = between(random, [22, 45])
    }
    settling = Math.max(0, settling - dt)
    if (mood && (mood.for -= dt) < 0) mood = null
    if (bow > 0) {
      bow = Math.max(0, bow - dt * (hurried ? 6 : 1))
      if (still) bow = 0
    }
    const u = 1 - bow / BOW

    const own = SIDE[color]
    const sway = still ? 0 : 1
    const drift = Math.sin(clock * 0.37) * 0.6 + Math.sin(clock * 0.23 + 1.3) * 0.4
    const hands: readonly [Rest, Rest] = bow > 0 && !chair ? ['laid', 'laid'] : pose ? [pose.right, pose.left] : chair ? ['table', 'table'] : [right, left]
    bearing.right = hands[0]
    bearing.left = chair ? 'table' : hands[1]
    if (chair && hands[0] !== 'chin') bearing.right = 'table'
    const leans = (pose?.lean ?? (thinks ? 0.5 : 0)) + (mood?.kind === 'check' ? 0.25 : 0)
    bearing.lean = damp(bearing.lean, chair ? leans * AT_TABLE : leans, 2.6, dt)
    bearing.roll = own.roll + sway * (0.016 * drift + 0.03 * Math.sin((Math.PI * settling) / 1.4))
    bearing.turn = damp(bearing.turn, own.turn + sway * 0.025 * Math.sin(clock * 0.19 + 2), 3, dt)
    bearing.tilt = damp(bearing.tilt, (pose?.tilt ?? 0) + sway * 0.02 * Math.sin(clock * 0.31), 3, dt)
    bearing.settle = Math.sin((Math.PI * settling) / 1.4) ** 2
    bearing.bow = bow > 0 ? (u < 0.36 ? ease(u / 0.36) : 1 - ease((u - 0.5) / 0.5)) : 0
    bearing.slump = damp(bearing.slump, mood?.kind === 'lost' ? 0.55 : mood?.kind === 'loss' ? 0.4 : 0, 3, dt)
    bearing.smile = damp(bearing.smile, mood?.kind === 'won' ? 0.7 : 0, 4, dt)
    bearing.meets = bow > 0 ? u > 0.8 : glance > 0 && mood?.kind !== 'lost'
    bearing.gaze.copy(watched ?? spot)
    return bearing
  }

  return {
    bearing,
    step,
    /** A piece has been moved there. */
    sees: (at: THREE.Vector3) => {
      moved.copy(at)
      looks = dwell = 0
    },
    feel: (kind: Mood) => {
      mood = { kind, for: kind === 'check' ? 1.8 : kind === 'loss' ? 2.6 : kind === 'won' ? 5 : 9 }
      dwell = looks = 0
      changed = CHANGES
    },
    smiles: () => {
      if (!mood) mood = { kind: 'won', for: 1.4 }
    },
    bow: () => {
      bow = BOW
      hurried = false
    },
    /** The first tap ends the bow. */
    hurry: () => {
      hurried = true
    },
    /** The pose is changing, so where the body is seen has to be found again. */
    restless: () => bow > 0 || changed > 0,
  }
}
