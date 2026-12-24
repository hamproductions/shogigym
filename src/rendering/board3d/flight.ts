import * as THREE from 'three'
import type { PieceType } from 'tsshogi'
import type { Pace } from '@/rendering/pace'
import { komaDepth, komaWidth, pieceScale } from './dimensions'
import { disposePiece } from './piece'
import type { Flight, PieceAnimation } from './types'

const NEAR = 250
const PER_SQUARE = 24
const FAR = 400
const DROP = 330
const SET_DOWN = 70
const TAKE = 400
const BEHIND = 90
const QUICK = 100
const SLAP = 46
const SETTLE = 130
const UP = new THREE.Vector3(0, 1, 0)

const heading = new THREE.Vector3()
const base = new THREE.Quaternion()
const roll = new THREE.Quaternion()
const Z = new THREE.Vector3(0, 0, 1)

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (x: number) => x * x * (3 - 2 * x)

type Course = { from: THREE.Vector3; to: THREE.Vector3; type: PieceType; pace: Pace }

export const body = (type: PieceType) => {
  const scale = pieceScale(type)
  return { half: scale / 2, width: komaWidth(scale) / 2, depth: komaDepth(scale) }
}

function axisOf(from: THREE.Vector3, to: THREE.Vector3) {
  heading.subVectors(to, from).setY(0)
  if (heading.lengthSq() < 1e-6) heading.set(0, 0, -1)
  return new THREE.Vector3().crossVectors(UP, heading.normalize())
}

const still = { wait: 0, height: 0, lean: 0, roll: [0, 0] as [number, number], settle: SETTLE }

export function moveFlight({
  from,
  to,
  type,
  pace,
  turns,
  drop,
  placed,
  wait,
}: Course & { turns: boolean; drop: boolean; placed: boolean; wait: number }): Flight {
  const distance = Math.hypot(to.x - from.x, to.z - from.z)
  const flight = { ...still, ...body(type), kind: 'move' as const, axis: axisOf(from, to) }
  if (placed) return turns ? { ...flight, air: NEAR, height: 0.8, lean: 0.2, roll: [0, Math.PI] } : { ...flight, air: SET_DOWN, lean: 0.1 }
  if (pace === 'quick') return { ...flight, air: QUICK, height: 0.25, settle: 0, roll: turns ? [0, Math.PI] : [0, 0] }
  const air = drop ? DROP : Math.min(FAR, NEAR + PER_SQUARE * Math.max(0, distance - 1)) + (turns ? 40 : 0)
  return {
    ...flight,
    wait,
    air,
    height: (drop ? 1.25 : Math.min(1, 0.55 + 0.06 * distance)) + (turns ? 0.35 : 0),
    lean: drop ? 0.36 : 0.27,
    roll: turns ? [0, Math.PI] : [0, 0],
  }
}

export function takeFlight({ from, to, type, pace, promoted, contact }: Course & { promoted: boolean; contact: number }): Flight {
  const flight = { ...still, ...body(type), kind: 'take' as const, axis: axisOf(from, to), roll: [promoted ? Math.PI : 0, 0] as [number, number] }
  return pace === 'quick' ? { ...flight, air: QUICK, height: 0.6, settle: 0 } : { ...flight, air: Math.max(TAKE, contact + BEHIND), height: 2.2, lean: 0.16 }
}

export const backFlight = ({ from, to, type, pace }: Course, height: number): Flight => ({
  ...still,
  ...body(type),
  kind: 'back',
  axis: axisOf(from, to),
  air: pace === 'quick' ? QUICK : 200,
  height,
  settle: 0,
})

export const contactOf = (flight: Flight) => flight.wait + flight.air

const travel = (flight: Flight, u: number) =>
  flight.kind === 'back' ? smooth(u) : flight.kind === 'take' ? smooth(clamp01((u - 0.16) / 0.84)) : Math.pow(u, 1.6) * (1.6 - 0.6 * u)

function rise(flight: Flight, u: number) {
  if (flight.kind === 'back') return Math.sin(Math.PI * u)
  const top = flight.kind === 'take' ? 0.42 : 0.38
  return u < top ? 1 - (1 - u / top) ** 2.2 : 1 - ((u - top) / (1 - top)) ** 2.3
}

function leanAt({ lean: most }: Flight, u: number) {
  if (u < 0.3) return -0.7 * most * smooth(u / 0.3)
  return most * (-0.7 + 1.7 * smooth(clamp01((u - 0.3) / 0.62)))
}

function settled(flight: Flight, after: number) {
  if (after >= flight.settle) return 0
  if (after < SLAP) return flight.lean * (1 - (after / SLAP) ** 2)
  const u = (after - SLAP) / (flight.settle - SLAP)
  return -0.045 * Math.sin(Math.PI * u) * (1 - u)
}

function pose(anim: PieceAnimation, flight: Flight, mesh: THREE.Object3D, angle: number, turned: number, q: number) {
  if (anim.fromQ && anim.toQ) base.slerpQuaternions(anim.fromQ, anim.toQ, q)
  else base.copy(anim.toQ!)
  mesh.quaternion.setFromAxisAngle(flight.axis, angle).multiply(base).multiply(roll.setFromAxisAngle(Z, turned))
  const under = Math.abs(Math.sin(turned)) * flight.width + Math.max(0, -Math.cos(turned)) * flight.depth
  mesh.position.y += under + flight.half * Math.abs(Math.sin(angle))
}

export function stepFlight(anim: PieceAnimation, time: number) {
  const flight = anim.flight!
  const elapsed = Math.max(0, time - anim.start)
  const u = clamp01((elapsed - flight.wait) / flight.air)
  const after = elapsed - contactOf(flight)
  const landed = after >= 0
  const lifted = flight.wait ? 0.14 * smooth(clamp01(elapsed / flight.wait)) * (1 - u) : 0
  const angle = landed ? settled(flight, after) : leanAt(flight, u)
  const turn = flight.roll[0] + (flight.roll[1] - flight.roll[0]) * smooth(clamp01((u - 0.12) / 0.7))
  anim.mesh.position.lerpVectors(anim.from, anim.to, travel(flight, u))
  anim.mesh.position.y += flight.height * rise(flight, u) + lifted
  const shown = anim.flip && !landed ? anim.flip : anim.mesh
  if (anim.flip) {
    anim.flip.visible = !landed
    anim.flip.position.copy(anim.mesh.position)
    anim.mesh.visible = landed
  }
  pose(anim, flight, shown, angle, landed && anim.flip ? 0 : turn, smooth(clamp01(u * 1.25)))
  if (landed && anim.land) {
    const { land } = anim
    anim.land = null
    land()
  }
  if (after < flight.settle) return false
  anim.mesh.position.copy(anim.to)
  anim.mesh.quaternion.copy(anim.toQ!)
  anim.mesh.visible = true
  if (anim.flip) {
    anim.flip.removeFromParent()
    disposePiece(anim.flip)
  }
  return true
}
