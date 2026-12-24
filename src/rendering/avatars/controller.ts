import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm'
import { Color } from 'tsshogi'
import { calm } from '@/utils/calm'
import { TABLE_H } from '@/utils/roomMetrics'
import { UNITS_PER_M, createCharacter, type Character, type HandPose, type Seat } from './character'
import { newHand, poseFingers } from './fingers'
import { bezier, reachAt, type Reach, type Stroke } from './stroke'
import { damp, ease } from './ik'
import { AT_TABLE, PLACES } from './hands'
import { inspectActor } from './inspect'
import { DEEPEST, createPosture, type Posture } from './posture'
import { decodeEmbeddedImages, loadVrm, type Fade } from './model'
import { animatedBounds, type Sight } from './bounds'
import { AVATAR_MODELS, type AvatarController, type AvatarCues, type AvatarOptions, type Across, type OwnBody } from '.'

const mm = (n: number) => n / 35.2
const UP = new THREE.Vector3(0, 1, 0)
const HOME = 0.46
const HOME_PER_UNIT = 0.02
const WAIT = 0.34
const WAKE_STEPS = 4
const SETTLE = 2
/** How far a thinking player leans in, in degrees, and which part of it stays while waiting across from your own eyes. */
const LEAN = 24
const WAITING = 0.55
/** Seconds of rest before a bow. */
const BOW_AFTER = 0.35
const FADE = 0.16
const DOOR_X = 6
const DOOR_Y = 1.2

type Way = { from: THREE.Vector3; t: number }
type Action = ({ kind: 'stroke'; stroke: Stroke } | { kind: 'wait'; to: THREE.Vector3 } | { kind: 'home'; lasts: number }) & Way

type Actor = {
  color: Color
  char: Character
  casters: THREE.Mesh[]
  outlines: { material: THREE.Material; visible: boolean }[]
  bounds: ReturnType<typeof animatedBounds>
  uniforms: Fade
  cut: boolean
  /** How far the character is cut away for the camera. It only rests at 0 or 1. */
  near: number
  still: number
  rested: number
  sight: Sight
  posture: Posture
  action: Action | null
  hand: HandPose
  tip: THREE.Vector3
  sway: THREE.Vector3
  focus: THREE.Vector3
  nod: number
}

function seats(options: AvatarOptions): Record<Color, Seat> {
  const { environment, dims } = options
  if (environment === 'casual') {
    const floor = -dims.thick - TABLE_H
    const z = mm(400) + mm(220) - 2 + 0.6
    const seat = (sign: number): Seat => ({
      places: sign > 0 ? AT_TABLE.she : AT_TABLE.he,
      x: 0,
      z: sign * z,
      floor: floor + mm(440) + 0.75,
      style: 'chair',
      tableY: -dims.thick,
      tableEdge: mm(400),
    })
    return { [Color.BLACK]: seat(1), [Color.WHITE]: seat(-1) }
  }
  const floor = -dims.thick - dims.leg + 1.2
  const seat = (sign: number): Seat => ({
    places: sign > 0 ? PLACES.she : PLACES.he,
    x: 0,
    z: sign * (dims.halfD + 12.5),
    floor,
    style: 'seiza',
    tableY: 0,
    tableEdge: dims.halfD,
  })
  return { [Color.BLACK]: seat(1), [Color.WHITE]: seat(-1) }
}

/** The first picture already shows the resting pose, with the hair hanging still. */
function settleIn(char: Character) {
  char.update(1)
  char.settle()
  for (let i = 0; i < 8; i++) char.update(1 / 20)
}

export async function createAvatars(options: AvatarOptions): Promise<AvatarController> {
  const loader = new GLTFLoader()
  loader.register(decodeEmbeddedImages)
  loader.register((parser) => new VRMLoaderPlugin(parser))
  const { root, camera } = options
  const random = options.random ?? Math.random
  let clock = 0
  const uniforms = AVATAR_MODELS.map((): Fade => ({
    fade: { value: new THREE.Vector2() },
    band: { value: new THREE.Vector4() },
    board: { value: new THREE.Vector4() },
    arms: { value: Array.from({ length: 8 }, () => new THREE.Vector3()) },
  }))
  const vrms = await Promise.all(AVATAR_MODELS.map((m, i) => loadVrm(loader, `${options.base}${m.file}`, uniforms[i])))
  const seat = seats(options)
  const boardHalf = new THREE.Vector2(options.dims.halfW + 1.2, options.dims.halfD + 1.2)
  const actors: Actor[] = AVATAR_MODELS.map((m, i) => {
    const char = createCharacter(vrms[i], seat[m.color], root, m.height, random)
    const casters: THREE.Mesh[] = []
    char.vrm.scene.traverse((o) => (o as THREE.Mesh).isMesh && casters.push(o as THREE.Mesh))
    return {
      color: m.color,
      char,
      casters,
      outlines: [...new Set(casters.flatMap((mesh) => (Array.isArray(mesh.material) ? mesh.material : [mesh.material])))]
        .filter((material) => (material as { isOutline?: boolean }).isOutline)
        .map((material) => ({ material, visible: material.visible })),
      bounds: animatedBounds(char.vrm.scene),
      uniforms: uniforms[i],
      cut: false,
      near: -1,
      still: 0,
      rested: 0,
      sight: 'unknown',
      posture: createPosture(m.color, random),
      action: null,
      hand: newHand(),
      tip: new THREE.Vector3(),
      sway: new THREE.Vector3(),
      focus: new THREE.Vector3(),
      nod: 0,
    }
  })
  for (const a of actors) {
    a.char.state.lookAt.copy(root.localToWorld(new THREE.Vector3(0, 0, 0)))
    settleIn(a.char)
    a.bounds.update()
  }
  let cues: AvatarCues = { turn: null, resigned: null, bowKey: '', nodKey: '', nodColor: null, moodKey: '', moods: [] }
  const actorOf = (color: Color) => actors.find((a) => a.color === color)!
  const world = (p: THREE.Vector3) => root.localToWorld(p.clone())

  const flatWay = new THREE.Vector3()
  const goalAt = new THREE.Vector3()
  const moved = new THREE.Vector3()
  const c1 = new THREE.Vector3()
  const c2 = new THREE.Vector3()
  const lap = new THREE.Vector3()
  const reach: Reach = { at: new THREE.Vector3(), shape: 'rest', next: 'rest', blend: 0, cock: 0, roll: 0, wide: 0, held: 0, taken: false }

  const aim = (actor: Actor, at: THREE.Vector3, dt: number) => {
    const g = actor.char.state.reach
    const forward = actor.char.forward()
    const right = actor.char.right()
    actor.char.shoulder(flatWay).sub(at).negate().setY(0)
    const near = 1 - THREE.MathUtils.smoothstep(flatWay.dot(forward), 2, 7)
    flatWay.normalize().lerp(forward, Math.max(0.2, near)).normalize()
    if (dt > 0) actor.sway.lerp(moved.subVectors(at, actor.tip).divideScalar(dt).clampLength(0, 26), 1 - Math.exp(-dt * 14))
    actor.tip.copy(at)
    g.at.copy(at)
    g.finger
      .copy(flatWay)
      .addScaledVector(UP, -0.2 + 0.2 * reach.cock)
      .addScaledVector(actor.sway, -0.008)
      .normalize()
    g.palm
      .copy(UP)
      .negate()
      .addScaledVector(flatWay, -0.12)
      .addScaledVector(right, 0.05 + 0.5 * reach.roll)
      .normalize()
    g.curl = 0.3
    g.grip = true
    g.hand = poseFingers(actor.hand, reach)
  }

  /** Without a body the hand comes and goes through the lower edge of the picture. */
  const homeOf = (actor: Actor) => {
    actor.char.lap(lap)
    if (!actor.cut) return lap
    const side = actor.color === Color.BLACK ? 1 : -1
    root.worldToLocal(lap)
    const near = lap.z * side
    const eye = root.worldToLocal(goalAt.copy(camera.position))
    const ray = root.worldToLocal(moved.set(0.3, -1.3, 0.5).applyMatrix4(camera.projectionMatrixInverse).applyMatrix4(camera.matrixWorld)).sub(eye)
    if (ray.y > -1e-3) return root.localToWorld(lap)
    const { x, z } = eye.addScaledVector(ray, (DOOR_Y - eye.y) / ray.y)
    lap.set(THREE.MathUtils.clamp(x, -DOOR_X, DOOR_X), DOOR_Y, side * THREE.MathUtils.clamp(z * side, near - 2, near + 4))
    return root.localToWorld(lap)
  }

  const go = (actor: Actor, next: Action | null) => {
    actor.action = next
    if (!next) return
    const resting = actor.char.state.reachW < 0.02
    if (resting) actor.sway.set(0, 0, 0)
    next.from.copy(resting && actor.cut ? homeOf(actor) : actor.char.pinch())
    if (actor.cut) actor.char.state.reachW = 1
    actor.tip.copy(next.from)
    if (next.kind === 'home') next.lasts = HOME + HOME_PER_UNIT * Math.max(0, next.from.distanceTo(homeOf(actor)) - 8)
    if (next.kind === 'stroke') next.stroke.start.copy(root.worldToLocal(next.from))
  }

  const swing = (actor: Actor, from: THREE.Vector3, to: THREE.Vector3, u: number, out: number) => {
    const right = actor.char.right()
    const high = Math.max(from.y, to.y) + 1.5
    c1.copy(from).setY(high).addScaledVector(right, out)
    c2.copy(to)
      .setY(high)
      .addScaledVector(right, out * 0.6)
      .addScaledVector(actor.char.forward(), -1.4)
    bezier(reach.at, from, c1, c2, to, u)
  }

  const stepAction = (actor: Actor, dt: number) => {
    const { action, char } = actor
    const st = char.state
    st.plan = null
    st.follows = 1
    st.leaves = action?.kind === 'home'
    if (!action) {
      st.reachW = 0
      return
    }
    action.t += dt
    if (action.kind === 'stroke') {
      const { stroke } = action
      if (stroke.live) action.t = stroke.now / 1000
      const t = action.t * 1000
      reachAt(stroke, t, reach)
      st.plan = goalAt.copy(world(stroke.take && t < stroke.marks.laying ? stroke.take.at : t < stroke.marks.touch ? stroke.from : stroke.to))
      st.reachW = Math.max(st.reachW, ease(t / (stroke.marks.grab * 0.4)))
      actor.focus.copy(reach.at)
      aim(actor, root.localToWorld(reach.at), dt)
      st.follows = ease(t / (stroke.marks.grab * 0.62))
      if (t >= stroke.marks.done) go(actor, { kind: 'home', lasts: HOME, from: new THREE.Vector3(), t: 0 })
      return
    }
    reach.cock = reach.roll = reach.wide = reach.held = 0
    if (action.kind === 'wait') {
      const u = ease(action.t / WAIT)
      swing(actor, action.from, goalAt.copy(world(action.to)), u, 0.3)
      Object.assign(reach, { shape: 'rest', next: 'open', blend: u * 0.6 })
      reach.at.y += 0.04 * Math.sin(clock * 1.7) * u
      st.reachW = Math.max(st.reachW, ease(u * 2))
      aim(actor, reach.at, dt)
      return
    }
    const u = action.t / action.lasts
    if (u >= 1) {
      st.reachW = 0
      actor.action = null
      return
    }
    swing(actor, action.from, homeOf(actor), ease(u), actor.cut ? 0.6 : 2.2)
    Object.assign(reach, { shape: 'strike', next: 'rest', blend: ease(u * 1.6) })
    st.plan = lap
    aim(actor, reach.at, dt)
    if (!actor.cut) st.reachW = Math.min(st.reachW, 1 - ease((u - 0.45) / 0.55))
  }

  const stray = new THREE.Vector3()
  const stick = (actor: Actor) => {
    const { action } = actor
    if (action?.kind !== 'stroke' || !reach.held) return
    const { stroke } = action
    const mesh = reach.taken ? stroke.takenMesh : stroke.mesh
    if (!mesh?.parent || !stroke.live) return
    root.worldToLocal(stray.copy(actor.char.pinch())).sub(root.worldToLocal(goalAt.copy(actor.tip)))
    if (stray.length() < 2.4) mesh.position.addScaledVector(stray, reach.held)
  }

  const playMove = (stroke: Stroke) => {
    const actor = actorOf(stroke.color)
    go(actor, { kind: 'stroke', stroke, from: new THREE.Vector3(), t: 0 })
    for (const one of actors) {
      one.posture.sees(stroke.to)
      one.posture.hurry()
      if (one !== actor && stroke.take?.big) one.posture.feel('loss')
    }
  }

  const rest = () => {
    for (const actor of actors) if (actor.action && actor.action.kind !== 'home') go(actor, { kind: 'home', lasts: HOME, from: new THREE.Vector3(), t: 0 })
  }

  let waiting: THREE.Object3D | null = null
  const wait = (piece: THREE.Object3D | null) => {
    if (piece === waiting) return
    waiting = piece
    if (piece) for (const actor of actors) actor.posture.hurry()
    for (const actor of actors) {
      if (actor.action?.kind === 'stroke') continue
      if (piece && piece.userData.color === actor.color) {
        const near = actor.color === Color.BLACK ? 1 : -1
        const to = new THREE.Vector3(piece.position.x * 0.45 + near * 2.4, 0.9, near * (options.dims.halfD + 0.7))
        go(actor, { kind: 'wait', to, from: new THREE.Vector3(), t: 0 })
      } else if (actor.action?.kind === 'wait') go(actor, { kind: 'home', lasts: HOME, from: new THREE.Vector3(), t: 0 })
    }
  }

  let body: OwnBody = 'full'
  let across: Across | null = null
  const ownBody = (mode: OwnBody, next: Across | null = null) => {
    body = mode
    across = next
  }

  const ready = (color: Color) => {
    const { action } = actorOf(color)
    return action?.kind === 'wait' && action.t > WAIT * 0.5
  }

  let bowIn = 0
  let bowed = ''
  const cue = (next: AvatarCues) => {
    if (next.bowKey && next.bowKey !== bowed) {
      bowed = next.bowKey
      if (!calm()) bowIn = next.moods.length > 1 ? 0.01 : BOW_AFTER
    }
    if (!next.bowKey) bowIn = 0
    if (next.nodKey && next.nodKey !== cues.nodKey && next.nodColor !== null) {
      const a = actorOf(next.nodColor)
      a.nod = 0.9
      a.posture.smiles()
    }
    if (next.moodKey && next.moodKey !== cues.moodKey) for (const [color, mood] of next.moods) actorOf(color).posture.feel(mood)
    cues = next
  }

  const hurry = () => {
    for (const actor of actors) actor.posture.hurry()
  }
  document.addEventListener('pointerdown', hurry, { capture: true, passive: true })
  document.addEventListener('keydown', hurry, { capture: true, passive: true })

  /** What the other one is doing: the moving hand, or the piece that was chosen. */
  const watched = (actor: Actor) => {
    const other = actors.find((a) => a !== actor)
    if (other?.action?.kind === 'stroke') return other.focus
    return other?.action?.kind === 'wait' && waiting ? waiting.position : null
  }

  const target = new THREE.Vector3()
  const rootAt = new THREE.Vector3()
  const camAt = new THREE.Vector3()
  const view = new THREE.Matrix4()
  const boardView = new THREE.Matrix4()
  const lastView = new THREE.Matrix4()
  let preparedFrames = 0
  const wake = (actor: Actor) => {
    if (!actor.rested) return
    for (let i = 0; i < WAKE_STEPS; i++) actor.char.update(actor.rested / WAKE_STEPS)
    actor.rested = 0
  }
  const update = (dt: number, flip: number, orbit: boolean, prepared = true, staged = false) => {
    const flinch = flip !== 0
    if (prepared && preparedFrames < 2) preparedFrames++
    const mayRest = preparedFrames > 1 && !staged && !flinch
    clock += dt
    if (bowIn && actors.every(({ action }) => !action) && (bowIn -= dt) <= 0) {
      bowIn = 0
      for (const actor of actors) actor.posture.bow()
    }
    if (flinch) for (const actor of actors) actor.action = null
    root.updateWorldMatrix(true, false)
    root.getWorldPosition(rootAt)
    camera.updateMatrixWorld()
    view.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    const viewMoved = !boardView.multiplyMatrices(view, root.matrixWorld).equals(lastView)
    lastView.copy(boardView)
    const distance = camera.position.distanceTo(rootAt)
    const cam = root.worldToLocal(camAt.copy(camera.position))
    for (const actor of actors) {
      const side = actor.color === Color.BLACK ? 1 : -1
      actor.char.headPosition(target)
      const proximity = 1 - THREE.MathUtils.smoothstep(camera.position.distanceTo(target), 0.4 * UNITS_PER_M, 1.2 * UNITS_PER_M)
      /** Looked at from the side both players are there. Only a body between the camera and the board goes. */
      const facing = orbit
        ? THREE.MathUtils.smoothstep((cam.z * side) / Math.max(1e-3, Math.hypot(cam.x, cam.z)), 0.45, 0.6)
        : THREE.MathUtils.smoothstep((cam.z * side) / Math.max(1e-3, cam.length()), 0, 0.012)
      actor.cut = (orbit && body === 'full' ? proximity : Math.max(proximity, facing)) > (actor.cut ? 0.35 : 0.65)
      const goal = actor.cut ? 1 : 0
      actor.near = actor.near < 0 ? goal : actor.near + THREE.MathUtils.clamp(goal - actor.near, -dt / FADE, dt / FADE)
      const { near } = actor
      for (const { material, visible } of actor.outlines) material.visible = visible && near <= 0.5
      actor.uniforms.fade.value.set(distance * 0.22, distance * 0.34)
      const top = orbit ? 0 : THREE.MathUtils.smoothstep(cam.y / Math.max(1e-3, cam.length()), 0.78, 0.9)
      actor.uniforms.band.value.set(top, rootAt.y + 0.16 * UNITS_PER_M, near, actor.char.state.reachW > 0.02 ? 0.085 * UNITS_PER_M : 0)
      actor.uniforms.board.value.set(rootAt.x - boardHalf.x, rootAt.x + boardHalf.x, rootAt.z - boardHalf.y, rootAt.z + boardHalf.y)
      const shadows = near < 0.5 && top < 0.5
      if (actor.casters[0]?.castShadow !== shadows) for (const m of actor.casters) m.castShadow = shadows
      const st = actor.char.state
      const { posture } = actor
      if (!mayRest || actor.action || posture.restless()) wake(actor)
      st.flinchTarget = flinch ? ((actor.color === Color.BLACK) === flip > 0 ? 0.4 : 1) : 0
      stepAction(actor, dt)
      const busy = !!actor.action && actor.action.kind !== 'home'
      const bearing = posture.step(dt, {
        turn: cues.turn === null ? null : cues.turn === actor.color ? 'mine' : 'theirs',
        busy,
        chair: options.environment === 'casual',
        still: calm(),
        watched: watched(actor),
      })
      const bent = actor.cut || flinch ? null : across
      const most = THREE.MathUtils.degToRad(Math.min(bent?.lean ?? LEAN, DEEPEST[actor.color].lean))
      st.poise = damp(st.poise, bent ? most * THREE.MathUtils.lerp(WAITING, 1, bearing.lean) : most * bearing.lean, 6, dt)
      st.close = damp(st.close, bent?.close ?? 0, 6, dt)
      st.low = damp(st.low, busy ? 0 : Math.min(bent?.low ?? 0, DEEPEST[actor.color].low), busy ? 10 : 3, dt)
      const resigned = cues.resigned === actor.color ? 0.7 : 0
      Object.assign(st, { roll: bearing.roll, turn: bearing.turn, tilt: bearing.tilt, settle: bearing.settle, bow: bearing.bow, breathes: !calm() })
      st.rests.right = bearing.right
      st.rests.left = bearing.left
      st.slump = damp(st.slump, Math.max(resigned, bearing.slump), 3, dt)
      st.sad = damp(st.sad, Math.max(resigned, bearing.slump), 3, dt)
      st.happy = bearing.smile
      if (actor.nod > 0) {
        actor.nod = Math.max(0, actor.nod - dt)
        const u = 1 - actor.nod / 0.9
        st.nod = Math.max(0, Math.sin(u * Math.PI * 2)) * (1 - u * 0.5)
      } else st.nod = 0
      const opponent = actors.find((a) => a !== actor)
      if (busy) target.copy(world(actor.focus))
      else if (bearing.meets && opponent && !resigned) {
        if (opponent.cut) target.copy(camera.position)
        else opponent.char.headPosition(target)
      } else {
        target.copy(bearing.gaze)
        if (bent) target.z = THREE.MathUtils.lerp(target.z, -side * bent.gaze, 0.5)
        root.localToWorld(target)
      }
      st.lookAt.lerp(target, 1 - Math.exp(-dt * 8))
      const { scene } = actor.char.vrm
      const quiet = mayRest && !actor.action && st.reachW < 0.001 && !shadows
      const posing = actor.nod > 0 || posture.restless()
      if (viewMoved || posing) {
        actor.sight = 'unknown'
        actor.bounds.restart()
      }
      if (quiet && near < 1 && actor.sight === 'unknown') actor.sight = actor.bounds.search(view)
      actor.still = quiet ? actor.still + dt : 0
      scene.visible = !(actor.still > SETTLE && (near === 1 || actor.sight === 'outside'))
      if (!scene.visible) {
        actor.rested += dt
        continue
      }
      wake(actor)
      actor.char.update(dt)
      actor.bounds.update()
      actor.char.arms(actor.uniforms.arms.value)
      stick(actor)
      for (const v of actor.uniforms.arms.value.slice(4)) v.setScalar(1e6)
    }
  }

  const dispose = () => {
    document.removeEventListener('pointerdown', hurry, { capture: true })
    document.removeEventListener('keydown', hurry, { capture: true })
    for (const actor of actors) {
      actor.char.dispose()
      VRMUtils.deepDispose(actor.char.vrm.scene)
    }
  }

  const reset = () => {
    clock = 0
    for (const actor of actors) {
      actor.bounds.restart()
      Object.assign(actor, {
        still: 0,
        rested: 0,
        sight: 'unknown',
        action: null,
        nod: 0,
        posture: createPosture(actor.color, random),
      })
      actor.char.reset()
      actor.char.state.lookAt.copy(root.localToWorld(new THREE.Vector3(0, 0, 0)))
      settleIn(actor.char)
      actor.bounds.update()
    }
  }

  const inspect = () => actors.map((actor) => inspectActor(actor, world))

  const walls = () => actors.map((a) => a.char.wall(a.color === Color.WHITE ? 1 : 0.4))

  const swap = (from: THREE.Object3D, to: THREE.Object3D) => {
    for (const { action } of actors) if (action?.kind === 'stroke' && action.stroke.mesh === from) action.stroke.mesh = to
  }

  return { ownBody, playMove, rest, wait, ready, cue, update, walls, swap, reset, inspect, dispose }
}
