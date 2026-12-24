import * as THREE from 'three'
import { groundPath, type GroundObstacle } from '@/rendering/historical/navigation'
import { animateHistorical } from '@/rendering/historical/piece'
import { poseRevival, poseSpirit } from '@/rendering/historical/spirit'
import { handSurface } from './hand'
import { standCenter, standSize } from './layout'
import { disposePiece } from './piece'
import type { SceneState } from './types'

export function actorObstacle(mesh: THREE.Object3D): GroundObstacle {
  const sin = Math.abs(Math.sin(mesh.rotation.y))
  const cos = Math.abs(Math.cos(mesh.rotation.y))
  const x = 0.28 * cos + campDepth(mesh) * sin
  const z = 0.28 * sin + campDepth(mesh) * cos
  return { minX: mesh.position.x - x, maxX: mesh.position.x + x, minZ: mesh.position.z - z, maxZ: mesh.position.z + z }
}

function campDepth(mesh: THREE.Object3D) {
  if (mesh.userData.arriving) return 0.9
  const body = mesh.userData.figure.userData.spec.body as string
  return body.endsWith('cart') || body === 'chariot' ? 0.58 : body === 'horse' ? 0.62 : 0.36
}

export function campCollision(piece: THREE.Object3D, other: THREE.Object3D, x: number, z: number) {
  const a = piece.rotation.y
  const b = other.rotation.y
  const dx = other.position.x - x
  const dz = other.position.z - z
  for (const axis of [-a, Math.PI / 2 - a, -b, Math.PI / 2 - b]) {
    const radiusA = 0.32 * Math.abs(Math.cos(axis + a)) + campDepth(piece) * Math.abs(Math.sin(axis + a))
    const radiusB = 0.32 * Math.abs(Math.cos(axis + b)) + campDepth(other) * Math.abs(Math.sin(axis + b))
    if (Math.abs(dx * Math.cos(axis) + dz * Math.sin(axis)) >= radiusA + radiusB + 0.02) return false
  }
  return true
}

export function stepPatrols(s: SceneState, time: number) {
  for (const piece of s.pieces.children) {
    if (piece.userData.transient || piece.userData.arriving) continue
    if (s.animations.some((animation) => animation.mesh === piece || animation.flip === piece)) continue
    if (
      piece.userData.historical &&
      !piece.userData.square &&
      piece.userData.campX !== undefined &&
      !piece.userData.ready &&
      s.drag?.mesh !== piece &&
      !s.animations.some((animation) => animation.mesh === piece)
    ) {
      const body = piece.userData.figure.userData.spec.body as string
      const vehicle = body.endsWith('cart') || body === 'chariot' || body === 'horse'
      const center = standCenter(piece.userData.color)
      const { width, depth } = standSize()
      const margin = vehicle ? 0.7 : 0.55
      const neighbours = s.pieces.children.filter(
        (other) =>
          other !== piece &&
          (other.visible || other.userData.arriving) &&
          other.userData.historical &&
          !other.userData.transient &&
          other.userData.color === piece.userData.color &&
          (!other.userData.square || other.userData.motion?.plan),
      )
      const clear = (x: number, z: number) => {
        const sin = Math.abs(Math.sin(piece.rotation.y))
        const cos = Math.abs(Math.cos(piece.rotation.y))
        const extentX = 0.32 * cos + campDepth(piece) * sin + 0.05
        const extentZ = 0.32 * sin + campDepth(piece) * cos + 0.05
        if (Math.abs(x - center.x) + extentX > width / 2 || Math.abs(z - center.z) + extentZ > depth / 2) return false
        return !neighbours.some((other) => campCollision(piece, other, x, z))
      }
      const patrol = (piece.userData.patrol ??= {
        last: time,
        x: piece.position.x,
        z: piece.position.z,
        until: time + Math.abs(piece.userData.grainSeed % 1500),
        phase: 0,
        seed: piece.userData.grainSeed >>> 0,
      })
      const random = () => (patrol.seed = (Math.imul(patrol.seed, 1664525) + 1013904223) >>> 0) / 4294967296
      const dt = Math.min(0.05, Math.max(0, (time - patrol.last) / 1000))
      patrol.last = time
      if (time >= patrol.until) {
        patrol.x = center.x + (random() - 0.5) * Math.max(0, width - margin * 2)
        patrol.z = center.z + (random() - 0.5) * Math.max(0, depth - margin * 2)
        const bounds = {
          minX: center.x - width / 2 + margin,
          maxX: center.x + width / 2 - margin,
          minZ: center.z - depth / 2 + margin,
          maxZ: center.z + depth / 2 - margin,
        }
        const obstacles = neighbours.map(actorObstacle)
        patrol.path = groundPath(piece.position, new THREE.Vector3(patrol.x, handSurface(), patrol.z), bounds, obstacles, 0.28)?.slice(1) ?? []
        patrol.until = time + (patrol.path.length ? 15000 : 300 + random() * 500)
      }
      while (patrol.path?.length && piece.position.distanceTo(patrol.path[0]) < 0.08) patrol.path.shift()
      const waypoint = patrol.path?.[0]
      const dx = waypoint ? waypoint.x - piece.position.x : 0
      const dz = waypoint ? waypoint.z - piece.position.z : 0
      const distance = Math.hypot(dx, dz)
      let travel = 0
      if (distance > 0.08) {
        const heading = Math.atan2(-dx, -dz)
        const turn = Math.atan2(Math.sin(heading - piece.rotation.y), Math.cos(heading - piece.rotation.y))
        const previousYaw = piece.rotation.y
        piece.rotation.y += THREE.MathUtils.clamp(turn, -dt * 3, dt * 3)
        const canTurn = clear(piece.position.x, piece.position.z)
        if (!canTurn) piece.rotation.y = previousYaw
        const step = Math.min(distance, dt * (vehicle ? 0.55 : 0.8))
        const x = piece.position.x - Math.sin(piece.rotation.y) * step
        const z = piece.position.z - Math.cos(piece.rotation.y) * step
        const blocked = !clear(x, z)
        if ((Math.abs(turn) < 0.1 || !canTurn) && !blocked) {
          const moved = Math.hypot(x - piece.position.x, z - piece.position.z)
          piece.position.x = x
          piece.position.z = z
          patrol.phase += moved * 10
          travel = moved > 0.0001 ? 0.8 : 0
        } else if (blocked) patrol.until = Math.min(patrol.until, time + 200 + random() * 350)
      } else if (patrol.until > time + 1800) patrol.until = time + 300 + random() * 1200
      piece.position.y = handSurface()
      animateHistorical(piece, time, travel, -1, patrol.phase)
    } else animateHistorical(piece, time)
  }
}

export function stepSpirits(s: SceneState, time: number) {
  for (const flight of [...s.spiritFlights]) {
    const progress = THREE.MathUtils.clamp((time - flight.start) / flight.duration, 0, 1)
    const revival = THREE.MathUtils.clamp((time - flight.start - flight.duration) / flight.revive, 0, 1)
    const arriving = flight.camp.userData.arrivalToken === flight.id && flight.camp.parent === s.pieces && !flight.camp.userData.square
    if (arriving) flight.to.copy(flight.camp.position)
    if (flight.body) {
      if (arriving) {
        flight.body.visible = true
        animateHistorical(flight.body, time)
        poseRevival(flight.body, flight.to, flight.camp.rotation.y, revival)
      } else {
        flight.body.removeFromParent()
        disposePiece(flight.body)
        flight.body = undefined
      }
    }
    animateHistorical(flight.mesh, time)
    poseSpirit(flight.mesh, flight.from, flight.to, progress)
    if (flight.mesh.visible && time >= (flight.lastWisp ?? 0)) {
      s.battlefieldFx?.burst('spirit', flight.mesh.position, time)
      flight.lastWisp = time + 100
    }
    if (progress === 1 && !flight.merged) {
      if (arriving) s.battlefieldFx?.burst('spirit', flight.to, time)
      flight.merged = true
    }
    if (revival < 1) continue
    if (flight.camp.userData.arrivalToken === flight.id) {
      if (flight.camp.parent === s.pieces && !flight.camp.userData.square) {
        flight.camp.visible = true
        s.battlefieldFx?.burst('spirit', flight.camp.position, time)
      }
      delete flight.camp.userData.arriving
      delete flight.camp.userData.arrivalToken
    }
    flight.mesh.removeFromParent()
    disposePiece(flight.mesh)
    if (flight.body) {
      flight.body.removeFromParent()
      disposePiece(flight.body)
    }
    s.spiritFlights.splice(s.spiritFlights.indexOf(flight), 1)
  }
  s.battlefieldFx?.update(time)
}
