import * as THREE from 'three'
import { STAND, STAND_SLAB } from '@/rendering/board3d/dimensions'
import { UNIT } from '../kit'
import type { Block } from '../material'

const seated = new WeakMap<THREE.Object3D, boolean>()

function isCharacter(object: THREE.Object3D) {
  let known = seated.get(object)
  if (known === undefined) {
    known = false
    object.traverse((child) => {
      if ((child as THREE.SkinnedMesh).isSkinnedMesh) known = true
    })
    if (object.children.length) seated.set(object, known)
  }
  return known
}

export function movingShadows(root: THREE.Group, floorY: number): Block[] {
  const blocks: Block[] = []
  for (const child of root.children) {
    if (!child.visible) continue
    const mesh = child as THREE.Mesh<THREE.BoxGeometry>
    const height = mesh.geometry?.parameters?.height
    if (child.userData.armCollider && height !== undefined && Math.abs(height - STAND_SLAB) < 1e-4)
      blocks.push({
        at: [child.position.x / UNIT, (child.position.y - floorY) / UNIT, child.position.z / UNIT],
        half: [(child.scale.x * STAND) / 2 / UNIT, (child.scale.y * STAND_SLAB) / 2 / UNIT, (child.scale.z * STAND) / 2 / UNIT],
        strength: 0.75,
      })
    else if (child.type === 'Group' && isCharacter(child))
      blocks.push({ at: [child.position.x / UNIT, 0.24, child.position.z / UNIT], half: [0.16, 0.24, 0.19], round: 0.06, strength: 0.7 })
  }
  return blocks
}
