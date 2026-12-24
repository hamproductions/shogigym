import { MathUtils, Quaternion, Vector3, type PerspectiveCamera } from 'three'
import { calm } from '@/utils/calm'
import { HALF_D } from './dimensions'
import type { Pose } from './pose'
import type { SceneState } from './types'

/** What the player adds to the chosen view: turned around the board, lower or higher, closer, moved along the floor. */
type Offset = { turn: number; rise: number; closer: number; x: number; z: number }

const HOME: Offset = { turn: 0, rise: 0, closer: 1, x: 0, z: 0 }
const KEYS = Object.keys(HOME) as (keyof Offset)[]
const LOWEST = 1.46
const HIGHEST = 0.02
const LEAST = 7
const MOST = 0.55
const REACH = 11
const FOLLOWS = 16
const SLIP = { mouse: 6, finger: 10 }

const UP = new Vector3(0, 1, 0)
const SIDE = new Vector3(1, 0, 0)

export function createAround() {
  return { goal: { ...HOME }, now: { ...HOME }, busy: false, moved: false }
}

export type Around = ReturnType<typeof createAround>

const differs = (a: Offset, b: Offset) => KEYS.some((key) => Math.abs(a[key] - b[key]) > 0.0005)

export function goHome({ goal, now }: Around) {
  now.turn -= Math.round(now.turn / (2 * Math.PI)) * 2 * Math.PI
  Object.assign(goal, HOME)
}

const polarOf = ({ y, z }: Pose) => Math.atan2(z, y)
const liftOf = (pose: Pose, rise: number) => MathUtils.clamp(polarOf(pose) + rise, HIGHEST, LOWEST) - polarOf(pose)

export function stepAround(around: Around, dt: number, held = false) {
  const { goal, now } = around
  const share = calm() ? 1 : 1 - Math.exp(-dt * FOLLOWS)
  if (!held) for (const key of KEYS) now[key] += (goal[key] - now[key]) * share
  around.busy = differs(goal, now)
  if (!around.busy) Object.assign(now, goal)
  around.moved = differs(goal, HOME)
}

const turned = new Quaternion()
const lifted = new Quaternion()
const near = new Vector3()

/** Coming closer keeps your edge of the board where it is. */
export function applyAround(camera: PerspectiveCamera, pose: Pose, { now }: Around) {
  turned.setFromAxisAngle(UP, now.turn).multiply(lifted.setFromAxisAngle(SIDE, liftOf(pose, now.rise)))
  const edge = HALF_D * Math.sin(MathUtils.clamp(polarOf(pose) + now.rise, HIGHEST, LOWEST))
  near.set(Math.sin(now.turn) * edge, 0, Math.cos(now.turn) * edge)
  camera.position.set(pose.x, pose.y, pose.z).applyQuaternion(turned).sub(near).divideScalar(now.closer).add(near)
  camera.position.x += now.x
  camera.position.z += now.z
  camera.quaternion.copy(turned).multiply(lifted.setFromAxisAngle(SIDE, -pose.pitch))
}

type Finger = { x: number; y: number; fromX: number; fromY: number }

/** Drag looks around, two fingers or the right button move, wheel and pinch come closer. */
export function bindAround(s: SceneState) {
  const { around } = s
  const { goal } = around
  const fingers = new Map<number, Finger>()
  let doing: 'turn' | 'move' | null = null

  const pixel = () => {
    const { pose, frame } = s
    if (!pose || !frame) return 0
    return (Math.hypot(pose.y, pose.z) / goal.closer) * ((2 * pose.half) / frame.h)
  }
  const turn = (dx: number, dy: number) => {
    const { pose, frame } = s
    if (!pose || !frame) return
    const perPixel = Math.PI / Math.max(320, frame.h)
    goal.turn -= dx * perPixel
    goal.rise = MathUtils.clamp(polarOf(pose) + goal.rise - dy * perPixel, HIGHEST, LOWEST) - polarOf(pose)
  }
  const move = (dx: number, dy: number) => {
    const { pose } = s
    if (!pose) return
    const flat = Math.max(0.3, Math.cos(polarOf(pose) + liftOf(pose, goal.rise)))
    const across = -dx * pixel()
    const back = (-dy * pixel()) / flat
    goal.x += across * Math.cos(goal.turn) + back * Math.sin(goal.turn)
    goal.z += -across * Math.sin(goal.turn) + back * Math.cos(goal.turn)
    const far = Math.hypot(goal.x, goal.z)
    if (far > REACH) {
      goal.x *= REACH / far
      goal.z *= REACH / far
    }
  }
  const come = (factor: number) => {
    const { pose } = s
    if (pose) goal.closer = MathUtils.clamp(goal.closer * factor, MOST, Math.max(1, Math.hypot(pose.y, pose.z) / LEAST))
  }
  const between = () => {
    const [a, b] = [...fingers.values()]
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, apart: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) }
  }

  return {
    press: (event: PointerEvent) => {
      fingers.set(event.pointerId, { x: event.clientX, y: event.clientY, fromX: event.clientX, fromY: event.clientY })
      if (fingers.size === 2) doing = 'move'
      return fingers.size
    },
    /** True while the hand moves the camera. */
    drag: (event: PointerEvent, free: boolean) => {
      const finger = fingers.get(event.pointerId)
      if (!finger) return false
      if (fingers.size === 2) {
        const before = between()
        Object.assign(finger, { x: event.clientX, y: event.clientY })
        const after = between()
        come(after.apart / before.apart)
        move(after.x - before.x, after.y - before.y)
        return true
      }
      if (!doing) {
        const slip = event.pointerType === 'mouse' ? SLIP.mouse : SLIP.finger
        if (!free || Math.hypot(event.clientX - finger.fromX, event.clientY - finger.fromY) < slip) return false
        doing = event.buttons & 1 ? 'turn' : 'move'
      }
      const act = doing === 'turn' ? turn : move
      act(event.clientX - finger.x, event.clientY - finger.y)
      Object.assign(finger, { x: event.clientX, y: event.clientY })
      return true
    },
    /** True when the pointer moved the camera, so that its end is no tap. */
    release: (event: PointerEvent) => {
      const used = !!doing
      fingers.delete(event.pointerId)
      if (fingers.size === 1) doing = 'turn'
      if (!fingers.size) doing = null
      return used
    },
    wheel: (event: WheelEvent) => {
      event.preventDefault()
      const lines = event.deltaMode === 1 ? 16 : 1
      come(Math.exp(-event.deltaY * lines * (event.ctrlKey ? 0.01 : 0.0016)))
    },
  }
}
