import * as THREE from 'three'
import type { MToonMaterial, VRM } from '@pixiv/three-vrm'

export function prepareTrousers(vrm: VRM) {
  const seen = new Set<THREE.BufferGeometry>()
  vrm.scene.traverse((object) => {
    if (!(object instanceof THREE.SkinnedMesh)) return
    const materials = Array.isArray(object.material) ? object.material : [object.material]
    for (const source of materials) {
      const material = source as MToonMaterial
      if (!material.isOutline || !/Bottoms_01_CLOTH/.test(material.name)) continue
      material.polygonOffset = true
      material.polygonOffsetFactor = 8
      material.polygonOffsetUnits = 8
    }
    if (!materials.every((material) => /Body_00_SKIN/.test(material.name))) return
    const geometry = object.geometry
    const index = geometry.index
    if (!index || seen.has(geometry)) return
    seen.add(geometry)
    const position = geometry.getAttribute('position')
    const joints = geometry.getAttribute('skinIndex')
    const weights = geometry.getAttribute('skinWeight')
    const legs = object.skeleton.bones.map((bone) => /J_Bip_[LR]_(Upper|Lower)Leg$/.test(bone.name))
    const covered = Array.from({ length: position.count }, (_, vertex) => {
      const height = position.getY(vertex)
      if (height <= 0.4 || height >= 0.8) return false
      for (let slot = 0; slot < 4; slot++) if (weights.getComponent(vertex, slot) > 0 && !legs[joints.getComponent(vertex, slot)]) return false
      return true
    })
    const kept: number[] = []
    const starts = new Uint32Array(index.count + 1)
    for (let offset = 0; offset < index.count; offset += 3) {
      const triangle = [index.getX(offset), index.getX(offset + 1), index.getX(offset + 2)]
      starts[offset] = kept.length
      if (!triangle.every((vertex) => covered[vertex])) kept.push(...triangle)
    }
    starts[index.count] = kept.length
    if (kept.length === index.count) return
    for (const group of geometry.groups) {
      const end = starts[group.start + group.count]
      group.start = starts[group.start]
      group.count = end - group.start
    }
    geometry.setIndex(kept)
  })
}
