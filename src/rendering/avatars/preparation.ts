import * as THREE from 'three'
import { nextTask } from '@/utils/nextTask'

export async function prepareBounds(root: THREE.Object3D) {
  root.updateWorldMatrix(true, true)
  const meshes: THREE.SkinnedMesh[] = []
  root.traverse((object) => {
    if (object instanceof THREE.SkinnedMesh && object.boundingBox === null) meshes.push(object)
  })
  const point = new THREE.Vector3()
  let until = performance.now() + 8
  for (const mesh of meshes) {
    const box = new THREE.Box3()
    for (let i = 0; i < mesh.geometry.attributes.position.count; i++) {
      mesh.getVertexPosition(i, point)
      box.expandByPoint(point)
      if ((i & 255) === 255 && performance.now() >= until) {
        await nextTask()
        until = performance.now() + 8
      }
    }
    mesh.boundingBox = box
  }
}
