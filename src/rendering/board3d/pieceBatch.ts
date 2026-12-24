import * as THREE from 'three'
import { PieceMaterial } from './pieceMaterial'

const instanced = (geometry: THREE.BufferGeometry, name: string, capacity: number, size: number) => {
  const attribute = new THREE.InstancedBufferAttribute(new Float32Array(capacity * size), size).setUsage(THREE.DynamicDrawUsage)
  geometry.setAttribute(name, attribute)
  return attribute
}

const valuesOf = ({ cut, glyph, ink, inkUnder }: PieceMaterial) => [...cut, ...glyph, ink.r, ink.g, ink.b, inkUnder.r, inkUnder.g, inkUnder.b]

export function pieceBatch(source: THREE.Mesh, capacity: number) {
  const geometry = source.geometry.clone()
  const material = (source.material as PieceMaterial).clone()
  const face = material.part === 'face'
  const attributes = [instanced(geometry, 'cut', capacity, 4)]
  if (face) attributes.push(...(['glyph', 'ink', 'inkUnder'] as const).map((name) => instanced(geometry, name, capacity, name === 'glyph' ? 4 : 3)))
  const shown: (PieceMaterial | undefined)[] = []
  return {
    geometry,
    material,
    textures: [],
    update: (mesh: THREE.Mesh, index: number) => {
      const own = mesh.material as PieceMaterial
      if (shown[index] === own) return false
      shown[index] = own
      const values = valuesOf(own)
      let at = 0
      for (const attribute of attributes) {
        ;(attribute.array as Float32Array).set(values.slice(at, at + attribute.itemSize), index * attribute.itemSize)
        at += attribute.itemSize
      }
      return true
    },
    covers: (mesh: THREE.Mesh) => mesh.material instanceof PieceMaterial,
    upload: () => attributes.forEach((attribute) => (attribute.needsUpdate = true)),
    dispose: () => geometry.dispose(),
  }
}
