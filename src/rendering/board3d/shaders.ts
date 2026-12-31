import * as THREE from 'three'
import type { SceneState } from './types'
import { dropUploaded } from './uploads'
import { warmUp } from './warm'

export function shaderKeeper({ renderer, scene, camera, instances, pieces }: SceneState, live: () => boolean) {
  const compiled = new WeakMap<THREE.Material, number>()
  const fresh = new Set<THREE.Material>()
  let compiling = false
  let uploading = false
  let cleanup = Promise.resolve()
  const collectFresh = (object: THREE.Object3D) => {
    const { material } = object as THREE.Mesh
    if (Array.isArray(material)) {
      for (const item of material) if (compiled.get(item) !== item.version) fresh.add(item)
    } else if (material && compiled.get(material) !== material.version) fresh.add(material)
  }
  const markCompiled = (object: THREE.Object3D) => {
    const { material } = object as THREE.Mesh
    if (Array.isArray(material)) for (const item of material) compiled.set(item, item.version)
    else if (material) compiled.set(material, material.version)
  }
  return {
    ready: () => {
      if (compiling) return false
      fresh.clear()
      scene.traverseVisible(collectFresh)
      if (!fresh.size) return true
      compiling = true
      const compilation = instances.compile(pieces, () => warmUp(renderer, scene, camera, live))
      const pending = new Map([...fresh].map((material) => [material, material.version]))
      void compilation
        .catch((error) => console.warn('board not prepared ahead', error))
        .then(() => {
          if (!live()) return
          pending.forEach((version, material) => compiled.set(material, version))
          compiling = false
          uploading = true
        })
      return false
    },
    drawn: () => {
      scene.traverseVisible(markCompiled)
      if (uploading) cleanup = cleanup.then(() => dropUploaded(renderer, scene, live)).catch((error) => console.warn('uploaded pixels not released', error))
      uploading = false
    },
  }
}
