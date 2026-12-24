import * as THREE from 'three'
import type { Footprint } from '@/rendering/board3d/furniture'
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
    const footprint = child.userData.footprint as Footprint | undefined
    if (footprint && child.scale.x)
      blocks.push({
        at: [child.position.x / UNIT, (child.position.y + footprint.y - floorY) / UNIT, child.position.z / UNIT],
        half: footprint.half.map((n) => (n * child.scale.x) / UNIT) as Footprint['half'],
        strength: 0.75,
      })
    else if (child.type === 'Group' && isCharacter(child))
      blocks.push({ at: [child.position.x / UNIT, 0.36, child.position.z / UNIT], half: [0.16, 0.36, 0.19], round: 0.06, strength: 0.85 })
  }
  return blocks
}
