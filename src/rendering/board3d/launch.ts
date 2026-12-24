import * as THREE from 'three'
import { Color, PieceType, Square, unpromotedPieceType, type ImmutablePosition, type Move } from 'tsshogi'
import { getSettings, playSound } from '@/appearance/settings'
import { planStroke, type Stroke } from '@/rendering/avatars/stroke'
import type { Pace } from '@/rendering/pace'
import { calm } from '@/utils/calm'
import { takesOff, touchesDown } from '@/utils/landings'
import { squareX, squareZ } from './dimensions'
import { backFlight, body, contactOf, moveFlight, takeFlight } from './flight'
import { handSpot } from './hand'
import { standCenter } from './layout'
import { disposePiece } from './piece'
import { scenePiece } from './scenePiece'
import type { Board3DProps, Flight, SceneState } from './types'

const TAKEN_FIRST = 60
const STILL_CLACK = 90
const HELD_OVER = 0.6
const UP = new THREE.Vector3(0, 1, 0)

export type Placing = { position: THREE.Vector3; quaternion: THREE.Quaternion }

export const squarePoint = (sq: Square) => new THREE.Vector3(squareX(sq.file), 0, squareZ(sq.rank))

const facing = (color: Color) => new THREE.Quaternion().setFromAxisAngle(UP, color === Color.WHITE ? Math.PI : 0)

type Launch = {
  mesh: THREE.Object3D
  at: Placing
  flight?: Flight
  stroke?: Stroke
  taken?: boolean
  mover?: boolean
  cut?: (() => void) | null
  flip?: THREE.Object3D
  land?: (() => void) | null
}

function launch(s: SceneState, { mesh, at, flip, ...rest }: Launch) {
  s.animations = s.animations.filter((animation) => animation.mesh !== mesh)
  s.animations.push({
    mesh,
    from: at.position.clone(),
    to: mesh.position.clone(),
    fromQ: at.quaternion.clone(),
    toQ: mesh.quaternion.clone(),
    start: performance.now(),
    flip,
    ...rest,
  })
  mesh.position.copy(at.position)
  mesh.quaternion.copy(at.quaternion)
  if (!flip) return
  flip.position.copy(at.position)
  flip.quaternion.copy(at.quaternion)
  mesh.visible = false
  s.pieces.add(flip)
}

export function showCheck(s: SceneState, { position, flipped }: Board3DProps, live: boolean) {
  const { environment, power } = getSettings()
  if (environment === 'battlefield') return
  if (live && position.checked && !power) s.check.play(position, flipped, true)
  else s.check.rest(position)
}

type Taken = { s: SceneState; position: ImmutablePosition; prev: ImmutablePosition; move: Move; previousHands: Set<THREE.Object3D>; seed?: number }

function takenPiece({ s, position, prev, move, previousHands, seed }: Taken) {
  const captured = prev.board.at(move.to)
  if (!captured) return null
  const type = unpromotedPieceType(captured.type)
  const arrived = s.handMeshes.find((mesh) => !previousHands.has(mesh) && mesh.userData.type === type && mesh.userData.color === move.color)
  const mesh = arrived ?? scenePiece(s, type, move.color, seed)
  if (!arrived) {
    mesh.position.copy(handSpot(position, move.color, type) ?? standCenter(move.color))
    mesh.userData.transient = true
    s.pieces.add(mesh)
  }
  const land = () => {
    playSound('komadai')
    if (arrived) return
    mesh.removeFromParent()
    disposePiece(mesh)
  }
  return { mesh, type, land, promoted: captured.type !== type, at: { position: squarePoint(move.to), quaternion: facing(captured.color) } }
}

type Played = Omit<Taken, 'position'> & { props: Board3DProps; mesh: THREE.Object3D; at?: Placing; placed: boolean; pace: Pace; gap: number }

export function launchMove({ s, props, prev, move, mesh, at, placed, previousHands, pace, gap, seed }: Played) {
  const { position } = props
  const land = s.onLand
  s.onLand = null
  const touch = () => {
    land?.()
    touchesDown()
  }
  const arrive = () => {
    touch()
    showCheck(s, props, true)
  }
  if (calm()) {
    if (land && move.capturedPieceType) setTimeout(() => playSound('komadai'), STILL_CLACK)
    return arrive()
  }
  if (land) takesOff()
  const drop = !(move.from instanceof Square)
  const above = { position: mesh.position.clone().setY(HELD_OVER), quaternion: mesh.quaternion.clone() }
  const near = !!at && at.position.distanceTo(mesh.position) < 1
  const from = (placed && !near ? above : at) ?? {
    position: move.from instanceof Square ? squarePoint(move.from) : (handSpot(prev, move.color, move.from) ?? standCenter(move.color)),
    quaternion: facing(move.color),
  }
  const flip = move.promote ? scenePiece(s, move.pieceType, move.color, mesh.userData.grainSeed as number) : undefined
  const taken = move.capturedPieceType ? takenPiece({ s, position, prev, move, previousHands, seed }) : null
  const landed = () => {
    if (move.promote && pace === 'full') s.gleam.play(mesh, move.pieceType)
    arrive()
  }
  if (!placed && pace === 'full' && s.avatars?.ready()) {
    const stroke = planStroke({
      ...body(move.pieceType),
      color: move.color,
      from: from.position.clone(),
      to: mesh.position.clone(),
      fromQ: from.quaternion.clone(),
      toQ: mesh.quaternion.clone(),
      turns: move.promote,
      drop,
      ready: s.avatars.waits(move.color),
      gap,
      random: Math.random,
      mesh: flip ?? mesh,
      takenMesh: taken?.mesh,
      take: taken
        ? {
            at: taken.at.position,
            rest: taken.mesh.position.clone(),
            fromQ: taken.at.quaternion,
            toQ: taken.mesh.quaternion.clone(),
            promoted: taken.promoted,
            depth: body(taken.type).depth,
            big: taken.type === PieceType.ROOK || taken.type === PieceType.BISHOP,
          }
        : undefined,
    })
    if (taken) launch(s, { mesh: taken.mesh, at: taken.at, stroke, taken: true, land: taken.land })
    launch(s, { mesh, at: from, flip, stroke, mover: true, cut: touch, land: landed })
    s.avatars.playMove(stroke)
    return
  }
  s.avatars?.rest()
  const flight = moveFlight({
    from: from.position,
    to: mesh.position,
    type: move.pieceType,
    pace,
    turns: move.promote,
    drop,
    placed,
    wait: taken && !placed && pace === 'full' ? TAKEN_FIRST : 0,
  })
  if (taken)
    launch(s, {
      mesh: taken.mesh,
      at: taken.at,
      flight: takeFlight({ from: taken.at.position, to: taken.mesh.position, type: taken.type, pace, promoted: taken.promoted, contact: contactOf(flight) }),
      land: taken.land,
    })
  launch(s, { mesh, at: from, flip, flight, mover: true, cut: pace === 'full' ? touch : touchesDown, land: landed })
}

type Undone = { s: SceneState; undone: Move; transforms: Map<THREE.Object3D, Placing>; previousHands: Set<THREE.Object3D>; pace: Pace }

export function launchBack({ s, undone, transforms, previousHands, pace }: Undone) {
  s.avatars?.rest()
  if (calm()) return
  const { from } = undone
  const returning = (square: Square) => s.pieces.children.find((mesh) => (mesh.userData.square as Square | undefined)?.equals(square))
  const back = from instanceof Square ? returning(from) : s.handMeshes.find((mesh) => !previousHands.has(mesh) && mesh.userData.type === from)
  const restored = undone.capturedPieceType ? returning(undone.to) : undefined
  for (const [mesh, height] of [
    [back, 0.45],
    [restored, 1],
  ] as const) {
    const at = mesh && transforms.get(mesh)
    if (!mesh || !at) continue
    launch(s, { mesh, at, flight: backFlight({ from: at.position, to: mesh.position, type: mesh.userData.type, pace }, height) })
  }
}
