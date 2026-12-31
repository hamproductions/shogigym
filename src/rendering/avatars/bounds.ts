import * as THREE from 'three'
import { nextTask } from '@/utils/nextTask'

export type Sight = 'unknown' | 'inside' | 'outside'

const POINTS_PER_FRAME = 2000
const ROUNDS = 4

export async function animatedBounds(root: THREE.Object3D) {
  const point = new THREE.Vector3()
  const delta = new THREE.Vector3()
  const base = new THREE.Vector3()
  const extreme = new THREE.Vector3()
  const weights = new THREE.Vector4()
  const indices = new THREE.Vector4()
  const matrix = new THREE.Matrix4()
  const inverse = new THREE.Matrix4()
  const bounds = new THREE.Box3()
  const transformed = new THREE.Box3()
  const clip = new THREE.Vector4()
  const searched = { round: 0, mesh: 0, point: 0 }
  const meshes: { mesh: THREE.SkinnedMesh; bones: { bone: THREE.Bone; box: THREE.Box3 }[] }[] = []
  let deadline = performance.now() + 8
  const objects: THREE.Object3D[] = []
  root.traverse((object) => objects.push(object))
  for (const object of objects) {
    if (!(object instanceof THREE.SkinnedMesh)) {
      object.frustumCulled = true
      continue
    }
    const mesh = object
    const { position, skinIndex, skinWeight } = mesh.geometry.attributes
    const boxes = new Map<number, THREE.Box3>()
    const morphs = mesh.geometry.morphAttributes.position ?? []
    const reach = morphs.length ? new Float32Array(position.count * 3) : null
    for (const morph of morphs)
      for (let i = 0; i < position.count; i++) {
        delta.fromBufferAttribute(morph, i)
        if (!mesh.geometry.morphTargetsRelative) delta.sub(base.fromBufferAttribute(position, i))
        for (let axis = 0; axis < 3; axis++) reach![i * 3 + axis] += Math.abs(delta.getComponent(axis))
        if ((i & 255) === 255 && performance.now() >= deadline) {
          await nextTask()
          deadline = performance.now() + 8
        }
      }
    for (let i = 0; i < position.count; i++) {
      if ((i & 255) === 255 && performance.now() >= deadline) {
        await nextTask()
        deadline = performance.now() + 8
      }
      weights.fromBufferAttribute(skinWeight, i)
      indices.fromBufferAttribute(skinIndex, i)
      for (let j = 0; j < 4; j++) {
        if (weights.getComponent(j) <= 0) continue
        const index = indices.getComponent(j)
        let box = boxes.get(index)
        if (!box) boxes.set(index, (box = new THREE.Box3()))
        matrix.multiplyMatrices(mesh.skeleton.boneInverses[index], mesh.bindMatrix)
        point.fromBufferAttribute(position, i).applyMatrix4(matrix)
        if (!reach) {
          box.expandByPoint(point)
          continue
        }
        const e = matrix.elements
        const [x, y, z] = [reach[i * 3], reach[i * 3 + 1], reach[i * 3 + 2]]
        delta.set(
          Math.abs(e[0]) * x + Math.abs(e[4]) * y + Math.abs(e[8]) * z,
          Math.abs(e[1]) * x + Math.abs(e[5]) * y + Math.abs(e[9]) * z,
          Math.abs(e[2]) * x + Math.abs(e[6]) * y + Math.abs(e[10]) * z,
        )
        box.expandByPoint(extreme.copy(point).add(delta)).expandByPoint(extreme.copy(point).sub(delta))
      }
    }
    const bones = [...boxes].map(([index, box]) => ({ bone: mesh.skeleton.bones[index], box }))
    mesh.boundingSphere = new THREE.Sphere()
    mesh.frustumCulled = true
    meshes.push({ mesh, bones })
  }
  return {
    update: () => {
      root.updateWorldMatrix(true, true)
      for (const { mesh, bones } of meshes) {
        bounds.makeEmpty()
        inverse.copy(mesh.bindMode === THREE.AttachedBindMode ? mesh.matrixWorld : mesh.bindMatrix).invert()
        for (const { bone, box } of bones) {
          matrix.multiplyMatrices(inverse, bone.matrixWorld)
          bounds.union(transformed.copy(box).applyMatrix4(matrix))
        }
        bounds.expandByScalar(0.01).getBoundingSphere(mesh.boundingSphere!)
      }
    },
    restart: () => void Object.assign(searched, { round: 0, mesh: 0, point: 0 }),
    search: (view: THREE.Matrix4): Sight => {
      root.updateWorldMatrix(true, true)
      for (let left = POINTS_PER_FRAME; left > 0; left--) {
        const { mesh } = meshes[searched.mesh]
        mesh.getVertexPosition(searched.point, point).applyMatrix4(mesh.matrixWorld)
        const { x, y, w } = clip.set(point.x, point.y, point.z, 1).applyMatrix4(view)
        if (Math.max(Math.abs(x), Math.abs(y)) < w) return 'inside'
        if (++searched.point < mesh.geometry.attributes.position.count) continue
        searched.point = 0
        if (++searched.mesh < meshes.length) continue
        searched.mesh = 0
        if (++searched.round === ROUNDS) return 'outside'
      }
      return 'unknown'
    },
  }
}
