import * as THREE from 'three'
import { Color, Square, unpromotedPieceType, type Move } from 'tsshogi'
import { playSound } from '@/appearance/settings'
import { campEntrance, campWalls } from '@/rendering/historical/camp'
import { groundPath, groundPathLength, groundPathPoint, walkGroundPath } from '@/rendering/historical/navigation'
import { animateHistorical } from '@/rendering/historical/piece'
import { prepareRevival, prepareSpirit } from '@/rendering/historical/spirit'
import { HALF_D, HALF_W } from './dimensions'
import { handSurface } from './hand'
import { standCenter, standSize } from './layout'
import { actorObstacle, campCollision } from './patrol'
import { disposePiece } from './piece'
import { scenePiece } from './scenePiece'
import type { PieceAnimation, SceneState } from './types'

let spiritId = 0

function dropGroundPath(s: SceneState, mesh: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3, color: Color) {
  const { width, depth } = standSize()
  const center = standCenter(color)
  const exit = campEntrance(center.x, center.z, width, depth)
  const obstacles = s.pieces.children
    .filter((piece) => piece !== mesh && (piece.visible || piece.userData.arriving) && piece.userData.historical && !piece.userData.transient)
    .map(actorObstacle)
  for (const side of [Color.BLACK, Color.WHITE]) {
    const camp = standCenter(side)
    obstacles.push(...campWalls(camp.x, camp.z, width, depth))
  }
  const bounds = { minX: -HALF_W - width - 2, maxX: HALF_W + width + 2, minZ: -HALF_D - depth - 2, maxZ: HALF_D + depth + 2 }
  const path = [from.clone()]
  for (const destination of [exit.inside, exit.gate, exit.outside, to]) {
    const segment = groundPath(path.at(-1)!, destination, bounds, obstacles, 0.28)
    if (!segment) return null
    path.push(...segment.slice(1))
  }
  for (const point of path) point.y = Math.abs(point.x) <= HALF_W && Math.abs(point.z) <= HALF_D ? 0 : handSurface()
  return path
}

type March = {
  mesh: THREE.Object3D
  from: THREE.Vector3
  initial?: THREE.Quaternion
  move: Move
  promotes: boolean
  victim?: THREE.Object3D
  captureSeed?: number
  previousHands: Set<THREE.Object3D>
}

export function prepareMarch(s: SceneState, { mesh, from, initial, move, promotes, victim, captureSeed, previousHands }: March) {
  const distance = Math.hypot(mesh.position.x - from.x, mesh.position.z - from.z)
  const heading = distance > 0.02 ? Math.atan2(from.x - mesh.position.x, from.z - mesh.position.z) : mesh.rotation.y
  const initialDirection = initial ? new THREE.Vector3(0, 0, -1).applyQuaternion(initial) : null
  const destination = mesh.position.clone()
  const plan = !(move.from instanceof Square) ? () => dropGroundPath(s, mesh, from, destination, move.color) : undefined
  const path = plan?.()
  const motion = {
    turn: distance > 0.02 ? 110 : 0,
    walk: distance > 0.02 ? Math.min(1000, 420 + distance * 90) : 0,
    strike: move.capturedPieceType ? 300 : 0,
    defeat: victim ? 400 : 0,
    transfer: victim ? 1600 : 0,
    flights: s.spiritFlights,
    promote: promotes ? 360 : 0,
    back: distance > 0.02 ? 110 : 0,
    heading,
    initial: initialDirection ? Math.atan2(-initialDirection.x, -initialDirection.z) : mesh.rotation.y,
    facing: move.color === Color.WHITE ? Math.PI : 0,
    distance,
    path,
    plan,
    planAt: 0,
    effects: s.battlefieldFx,
    victim,
    spirit: victim ? scenePiece(s, victim.userData.type, victim.userData.color, captureSeed) : undefined,
    body: victim ? scenePiece(s, unpromotedPieceType(victim.userData.type), victim.userData.color, captureSeed) : undefined,
    camp: victim
      ? s.handMeshes.find(
          (piece) => !previousHands.has(piece) && piece.userData.type === unpromotedPieceType(move.capturedPieceType!) && piece.userData.color === move.color,
        )
      : undefined,
  }
  if (victim) {
    victim.userData.transient = true
    delete victim.userData.square
    s.pieces.add(victim)
    if (motion.spirit) {
      prepareSpirit(motion.spirit)
      motion.spirit.userData.transient = true
      motion.spirit.visible = false
      s.pieces.add(motion.spirit)
    }
    if (motion.camp) {
      motion.camp.visible = false
      motion.camp.userData.arriving = true
      const center = standCenter(move.color)
      const { width, depth } = standSize()
      const candidates: THREE.Vector3[] = []
      for (let x = center.x - width / 2 + 0.95; x <= center.x + width / 2 - 0.95; x += 0.35)
        for (let z = center.z - depth / 2 + 0.95; z <= center.z + depth / 2 - 0.95; z += 0.35) candidates.push(new THREE.Vector3(x, handSurface(), z))
      candidates.sort((a, b) => a.distanceToSquared(motion.camp!.position) - b.distanceToSquared(motion.camp!.position))
      const landing = candidates.find((point) => !s.handMeshes.some((other) => other !== motion.camp && campCollision(motion.camp!, other, point.x, point.z)))
      if (landing) motion.camp.position.copy(landing)
      if (motion.body) {
        motion.body.userData.transient = true
        motion.body.visible = false
        prepareRevival(motion.body, motion.camp)
        s.pieces.add(motion.body)
      }
    }
  }
  mesh.userData.motion = motion
  mesh.userData.stepAt = -1
  mesh.userData.impactPlayed = false
  mesh.userData.promotionPlayed = false
  return Math.max(1, motion.turn + motion.walk + motion.strike + motion.defeat + motion.promote + motion.back)
}

export function stepMarch(anim: PieceAnimation, time: number) {
  const motion = anim.mesh.userData.motion
  if (motion.plan && !motion.path) {
    animateHistorical(anim.mesh, time)
    if (time < motion.planAt) return false
    motion.path = motion.plan()
    motion.planAt = time + 400
    anim.start = time
    if (!motion.path) return false
  }
  if (motion.path && !motion.pathReady) {
    motion.distance = groundPathLength(motion.path)
    motion.walk = Math.min(2400, Math.max(450, motion.distance * 110))
    motion.heading = groundPathPoint(motion.path, 0).heading
    motion.pathReady = true
    anim.duration = motion.turn + motion.walk + motion.strike + motion.defeat + motion.promote + motion.back
  }
  let elapsed = Math.max(0, time - anim.start)
  if (motion.path) {
    motion.walker ??= { position: anim.from.clone(), heading: motion.heading, index: 1, distance: 0 }
    motion.routeMoved = 0
    if (elapsed >= motion.turn && motion.routeEnd === undefined) {
      const dt = Math.min(0.05, Math.max(0, time - (motion.routeTime ?? anim.start + motion.turn)) / 1000)
      const step = walkGroundPath(motion.walker, motion.path, dt, motion.distance / Math.max(0.001, motion.walk / 1000))
      motion.routeMoved = step.moved
      if (step.complete) motion.routeEnd = time
    }
    motion.routeTime = time
    if (elapsed >= motion.turn)
      elapsed =
        motion.turn +
        motion.walk * (motion.routeEnd === undefined ? motion.walker.distance / Math.max(0.001, motion.distance) : 1) +
        (motion.routeEnd === undefined ? 0 : time - motion.routeEnd)
  }
  const progress = motion.walk ? THREE.MathUtils.clamp((elapsed - motion.turn) / motion.walk, 0, 1) : 1
  const eased = motion.path ? progress : progress * progress * (3 - 2 * progress)
  const afterWalk = elapsed - motion.turn - motion.walk
  const attack = motion.strike && afterWalk >= 0 && afterWalk < motion.strike ? afterWalk / motion.strike : -1
  const afterCapture = afterWalk - motion.strike - motion.defeat
  const promote = motion.promote ? THREE.MathUtils.clamp(afterCapture / motion.promote, 0, 1) : 1
  const returning = THREE.MathUtils.clamp((afterCapture - motion.promote) / Math.max(1, motion.back), 0, 1)
  const turning = motion.turn ? THREE.MathUtils.smoothstep(elapsed / motion.turn, 0, 1) : 1
  const angle = (from: number, to: number, amount: number) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * amount
  const route = motion.path ? motion.walker : null
  anim.mesh.rotation.y =
    elapsed < motion.turn
      ? angle(motion.initial, motion.heading, turning)
      : angle(route?.heading ?? motion.heading, motion.facing, THREE.MathUtils.smoothstep(returning, 0, 1))
  if (route) {
    anim.mesh.position.copy(route.position)
  } else anim.mesh.position.lerpVectors(anim.from, anim.to, eased)
  if (motion.victim) {
    const defeat = THREE.MathUtils.clamp((afterWalk - motion.strike * 0.48) / (motion.strike * 0.52 + motion.defeat), 0, 1)
    const approach = new THREE.Vector3()
      .subVectors(anim.from, anim.to)
      .normalize()
      .multiplyScalar(0.42 * (1 - defeat))
    anim.mesh.position.addScaledVector(approach, eased)
    const victim = motion.victim as THREE.Object3D
    victim.rotation.x = (-defeat * Math.PI) / 2
    victim.position.y = -0.08 * defeat
    victim.visible = defeat < 1
    if (motion.spirit && motion.camp && afterCapture >= 0) {
      const id = ++spiritId
      motion.camp.userData.arrivalToken = id
      motion.flights.push({
        id,
        mesh: motion.spirit,
        body: motion.body,
        camp: motion.camp,
        from: anim.to.clone(),
        to: motion.camp.position.clone(),
        start: anim.start + motion.turn + motion.walk + motion.strike + motion.defeat,
        duration: motion.transfer,
        revive: 500,
      })
      motion.spirit = undefined
      motion.body = undefined
      motion.camp = undefined
    }
  }
  const walking = elapsed >= motion.turn && progress < 1 && (!motion.path || motion.routeMoved > 0.0001) ? Math.min(1, progress * 6, (1 - progress) * 6) : 0
  if (attack >= 0) anim.mesh.userData.readiness = 1
  animateHistorical(anim.mesh, time, walking, attack, eased * motion.distance * 10)
  if (walking) {
    const step = Math.floor(eased * Math.min(6, Math.max(2, motion.distance * 1.5)))
    if (step !== anim.mesh.userData.stepAt) {
      anim.mesh.userData.stepAt = step
      const body = anim.mesh.userData.figure.userData.spec.body as string
      motion.effects?.burst('step', anim.mesh.position, time)
      playSound('move', body === 'horse' ? 'horse' : body.endsWith('cart') || body === 'chariot' ? 'cart' : 'foot')
    }
  }
  if (motion.strike && afterWalk >= motion.strike * 0.48 && !anim.mesh.userData.impactPlayed) {
    anim.mesh.userData.impactPlayed = true
    playSound('capture')
    motion.effects?.burst('hit', anim.to, time)
    anim.impact?.()
  }
  if (motion.promote && afterCapture >= 0 && !anim.mesh.userData.promotionPlayed) {
    anim.mesh.userData.promotionPlayed = true
    motion.effects?.burst('promotion', anim.to, time)
  }
  if (anim.flip) {
    anim.flip.position.copy(anim.mesh.position)
    anim.flip.rotation.y = anim.mesh.rotation.y
    anim.flip.scale.setScalar(Math.max(0.001, 1 - promote * 2))
    anim.mesh.visible = promote > 0.35
    anim.mesh.scale.setScalar(Math.max(0.001, Math.min(1, (promote - 0.35) / 0.65)))
    animateHistorical(anim.flip, time, walking, attack, eased * motion.distance * 10)
  }
  if (elapsed < (anim.duration ?? 0)) return false
  for (const transient of [motion.victim, motion.spirit, motion.body])
    if (transient) {
      transient.removeFromParent()
      disposePiece(transient)
    }
  if (motion.camp) delete motion.camp.userData.arriving
  anim.mesh.position.copy(anim.to)
  anim.mesh.rotation.y = motion.facing
  anim.mesh.scale.setScalar(1)
  anim.mesh.visible = true
  delete anim.mesh.userData.motion
  delete anim.mesh.userData.striking
  delete anim.mesh.userData.stepAt
  delete anim.mesh.userData.impactPlayed
  delete anim.mesh.userData.promotionPlayed
  if (anim.flip) {
    anim.flip.removeFromParent()
    disposePiece(anim.flip)
  }
  return true
}
