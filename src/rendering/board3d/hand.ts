import * as THREE from 'three'
import type { Color, ImmutablePosition, PieceType } from 'tsshogi'
import { handCenter, handSurface, type HandSpot } from './handArrangement'
import { pieceMesh } from './piece'

export { handArrangement, handLayout, handSurface, type HandMode, type HandSpot } from './handArrangement'

export function handSpot(position: ImmutablePosition, color: Color, type: PieceType) {
  const point = handCenter(position, color, type)
  return point ? new THREE.Vector3(point.x, point.y, point.z) : null
}

export function handPieceMesh(spot: HandSpot, color: Color, seed = 1, envMap?: THREE.Texture) {
  const mesh = pieceMesh(spot.type, color, seed, 64, undefined, envMap)
  mesh.rotation.y += spot.rot
  mesh.rotation.z = spot.roll ?? 0
  mesh.scale.setScalar(mesh.userData.historical ? 1 : 0.96)
  mesh.position.set(spot.x, handSurface() + (spot.lift ?? 0), spot.z)
  return mesh
}
