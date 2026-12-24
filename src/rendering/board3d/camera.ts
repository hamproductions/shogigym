import { Box3, Vector3, type Object3D } from 'three'
import { calm } from '@/utils/calm'
import { applyAround, goHome, stepAround } from './around'
import { kindOfSeat, mixPose, poseAbove, poseSeat, type Angle, type Pose } from './pose'
import { aim } from './stage'
import type { Board3DProps, SceneState } from './types'

const GLIDE = 0.35
const NEAR_BY = { half: Math.tan(Math.PI / 6.5), shift: 0 }

const ease = (dt: number, rate: number) => 1 - Math.exp(-dt * rate)
const soft = (t: number) => t * t * (3 - 2 * t)

const angleOf = ({ seated, tilted }: Board3DProps): Angle => (seated ? 'seat' : tilted ? 'tilted' : 'above')

function setLens(s: SceneState, { half, shift }: Pick<Pose, 'half' | 'shift'>) {
  const { frame, lens } = s
  if (!frame || (lens?.frame === frame && lens.half === half && lens.shift === shift)) return
  s.lens = { half, shift, frame }
  aim(s.camera, frame, s.lens)
}

/** The chosen view, or the short way to it after the button. */
function stepPose(s: SceneState, props: Board3DProps, dt: number) {
  const { frame } = s
  const angle = angleOf(props)
  const seat = angle === 'seat' && frame ? kindOfSeat(frame) : null
  if (s.angle !== angle || s.seat !== seat) {
    s.glide = s.pose && !s.held && !calm() ? { from: s.pose, t: 0 } : null
    if (s.angle !== angle) {
      goHome(s.around)
      s.tilePov = null
    }
    s.angle = angle
    s.seat = seat
  }
  if (s.glide && (s.glide.t += dt / GLIDE) >= 1) s.glide = null
  const goal = frame && angle === 'seat' ? poseSeat(frame) : poseAbove(frame ? frame.w / frame.h : s.camera.aspect, angle === 'tilted', props.sideRoom ?? 0)
  s.pose = s.glide ? mixPose(s.glide.from, goal, soft(s.glide.t)) : goal
  return s.pose
}

const size = new Vector3()
const eye = new Vector3()
const ahead = new Vector3()

function lookFromPiece(s: SceneState, tile: Object3D) {
  const { camera, around } = s
  if (!s.tileSize) s.tileSize = new Box3().setFromObject(tile).getSize(new Vector3())
  size.copy(s.tileSize)
  tile.updateWorldMatrix(true, false)
  camera.position.copy(tile.localToWorld(eye.set(0, size.y + size.z * 0.4, size.z)))
  camera.lookAt(tile.localToWorld(ahead.set(0, size.y + size.z * 0.15, -size.z * 4)))
  camera.rotateOnWorldAxis(camera.up, around.now.turn)
  camera.rotateX(Math.max(-1, Math.min(0.7, around.now.rise)))
}

function clip({ camera }: SceneState, near: number) {
  if (camera.near === near && camera.far === 400) return
  camera.near = near
  camera.far = 400
  camera.updateProjectionMatrix()
}

export function updateView(s: SceneState, props: Board3DProps, dt: number) {
  const { camera, around } = s
  s.tilt = props.tilted ? 1 : 0
  const flip = props.flipped ? Math.PI : 0
  if (s.snapKey !== props.snapKey) {
    s.snapKey = props.snapKey
    s.settled = false
  }
  if (!s.settled || s.held) {
    s.root.rotation.y = flip
    s.settled = true
  }
  s.root.rotation.y += (flip - s.root.rotation.y) * ease(dt, 12)
  if (Math.abs(flip - s.root.rotation.y) < 0.002) s.root.rotation.y = flip
  const pose = stepPose(s, props, dt)
  stepAround(around, dt, s.held)
  if (s.tilePov && !s.pieces.children.includes(s.tilePov)) {
    s.tilePov = null
    goHome(around)
  }
  if (!s.tilePov) s.tileSize = null
  if (s.pilot) {
    camera.position.copy(s.pilot.eye)
    camera.lookAt(s.pilot.at)
    clip(s, 0.1)
    return setLens(s, { half: Math.tan((s.pilot.lens * Math.PI) / 360), shift: 0 })
  }
  if (s.tilePov) {
    lookFromPiece(s, s.tilePov)
    clip(s, 0.05)
    return setLens(s, NEAR_BY)
  }
  applyAround(camera, pose, around)
  clip(s, Math.max(0.1, camera.position.length() - 45))
  setLens(s, pose)
}
