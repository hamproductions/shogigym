import * as THREE from 'three'
import { Color } from 'tsshogi'
import type { BoardStyle } from '@/appearance/settings'
import { CASUAL, LEG, STAND_TOP, THICK } from '../dimensions'
import { standCenter, standSize } from '../layout'
import { environmentMap } from '../materials'
import type { Stand } from '../types'
import { boardGeometry, boardSides, legSurface, legsGeometry } from './board'
import { standGeometry, standHeight, standSlab, supportGeometry, type StandShape } from './stands'
import { mulberryTexture, woodSurface } from './wood'

export { WOOD, quiet } from './wood'
export { standGeometry, standSlab } from './stands'

export type Footprint = { half: [number, number, number]; y: number }

export const standSurface = (envMap = environmentMap()) => woodSurface(mulberryTexture(), envMap, { roughness: 0.46, clearcoat: 0.3 })

function solid(mesh: THREE.Mesh, root: THREE.Group) {
  mesh.castShadow = true
  mesh.receiveShadow = true
  root.add(mesh)
  return mesh
}

export function furnishBoard(root: THREE.Group, style: BoardStyle, top: THREE.Material) {
  const board = solid(new THREE.Mesh<THREE.BufferGeometry, THREE.Material[]>(boardGeometry(style), [boardSides(), top]), root)
  board.position.y = -THICK / 2
  board.userData.armCollider = true
  return board
}

export function furnishLegs(root: THREE.Group) {
  if (CASUAL) return []
  const legs = solid(new THREE.Mesh(legsGeometry(), legSurface()), root)
  legs.position.y = -THICK - LEG / 2
  return [legs]
}

export function furnishStands(root: THREE.Group) {
  const material = standSurface()
  const stands: Stand[] = [1, -1].map((side) => {
    const stand = solid(new THREE.Mesh(new THREE.BufferGeometry(), material), root)
    stand.userData.armCollider = true
    return { stand, side, legs: [solid(new THREE.Mesh(new THREE.BufferGeometry(), material), root)] }
  })
  let shaped = ''
  const reshape = (shape: StandShape) => {
    const key = `${shape.width}|${shape.depth}|${shape.low}`
    if (key === shaped) return
    shaped = key
    for (const mesh of stands.flatMap(({ stand, legs }) => [stand, ...legs])) mesh.geometry.dispose()
    const slab = standGeometry(shape)
    const support = supportGeometry(shape) ?? new THREE.BufferGeometry()
    const half: Footprint['half'] = [shape.width / 2, standSlab(shape) / 2, shape.depth / 2]
    for (const { stand, legs } of stands) {
      stand.geometry = slab
      legs[0].geometry = support
      stand.userData.footprint = { half, y: 0 } satisfies Footprint
      legs[0].userData.footprint = support.boundingBox ? footprint(support.boundingBox) : undefined
    }
  }
  const placeStands = () => {
    const { width, depth } = standSize()
    const shown = width > 0 && depth > 0
    if (shown) reshape({ width, depth, low: CASUAL })
    stands.forEach(({ stand, side, legs }) => {
      const c = standCenter(side === 1 ? Color.BLACK : Color.WHITE)
      const slab = CASUAL ? standSlab({ width, depth, low: true }) : standSlab({ width, depth, low: false })
      stand.scale.setScalar(shown ? 1 : 0)
      stand.position.set(c.x, STAND_TOP - slab / 2, c.z)
      legs[0].visible = shown && !CASUAL
      legs[0].position.set(c.x, STAND_TOP - slab - standHeight() / 2, c.z)
    })
  }
  placeStands()
  return { stands, placeStands }
}

function footprint(box: THREE.Box3): Footprint {
  const thick = 0.25
  return { half: [box.max.x, thick, box.max.z], y: box.min.y + thick }
}
