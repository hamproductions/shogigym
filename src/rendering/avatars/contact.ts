import * as THREE from 'three'
import type { VRM } from '@pixiv/three-vrm'
import { contactIndex } from './contactIndex'

const M = 1000 / 35.2
const SPACING = 0.018
const BESIDE = 0.016 * M
const DEEP = 0.1 * M
const GAP = 0.005 * M
const BODY = /Tops|Bottoms|Body_00_SKIN|Face_00_SKIN/
const LEG = /UpperLeg|LowerLeg/
/** How much the side of a skirt pushes sideways. More would push a hand off the thigh. */
const SLOPE = 0.35
const CALF = /LowerLeg/
const SKIRT = /Skirt/
const ARM = /UpperArm|LowerArm|_Hand|Thumb|Index|Middle|Ring|Little/

export type Bead = { at: THREE.Vector3; r: number }

type Disc = { order: number; at: THREE.Vector3; normal: THREE.Vector3; bones: number[]; weights: number[]; now: THREE.Vector3; out: THREE.Vector3 }

const v = new THREE.Vector3()
const n = new THREE.Vector3()
const from = new THREE.Vector3()

const mainBone = (mesh: THREE.SkinnedMesh, i: number) => {
  const { skinIndex, skinWeight } = mesh.geometry.attributes
  let best = 0
  for (let k = 1; k < 4; k++) if (skinWeight.getComponent(i, k) > skinWeight.getComponent(i, best)) best = k
  return mesh.skeleton.bones[skinIndex.getComponent(i, best)]
}

const shownVertices = ({ geometry }: THREE.SkinnedMesh) => {
  const count = geometry.groups[0]?.count ?? geometry.index!.count
  const used = new Set<number>()
  for (let i = 0; i < count; i++) used.add(geometry.index!.getX(i))
  return used
}

const meshesOf = (vrm: VRM, wanted: RegExp) => {
  const found: THREE.SkinnedMesh[] = []
  vrm.scene.traverse((node) => {
    const mesh = node as THREE.SkinnedMesh
    if (mesh.isSkinnedMesh && wanted.test([mesh.material].flat()[0].name)) found.push(mesh)
  })
  return found
}

/** How thick the flesh round a bone is, from the bone towards the next one. In world units. */
export function fleshOf(vrm: VRM, scale: number) {
  const thick = new Map<string, number[]>()
  const tail = new THREE.Vector3()
  for (const mesh of meshesOf(vrm, /Body_00_SKIN/)) {
    const { position } = mesh.geometry.attributes
    for (const i of shownVertices(mesh)) {
      const bone = mainBone(mesh, i)
      if (!ARM.test(bone.name)) continue
      const a = vrm.scene.worldToLocal(bone.getWorldPosition(from))
      const next = bone.children[0] ? vrm.scene.worldToLocal(bone.children[0].getWorldPosition(tail)) : tail.copy(a)
      v.fromBufferAttribute(position, i).sub(a)
      next.sub(a)
      const along = THREE.MathUtils.clamp(v.dot(next) / Math.max(1e-9, next.lengthSq()), 0, 1.4)
      const list = thick.get(bone.name) ?? []
      thick.set(bone.name, [...list, v.addScaledVector(next, -along).length()])
    }
  }
  return (bone: string) => {
    const list = (thick.get(bone) ?? [0.008]).toSorted((a, b) => a - b)
    return list[Math.floor((list.length - 1) * 0.97)] * scale
  }
}

/** The clothes and the skin that hands may lie on, as small discs that move with the body. */
export function createContact(vrm: VRM, forward: number) {
  let order = 0
  const groups = meshesOf(vrm, BODY).map((mesh) => {
    const { position, normal, skinIndex, skinWeight } = mesh.geometry.attributes
    const cells = new Set<string>()
    const discs: Disc[] = []
    const [{ name }] = [mesh.material].flat()
    const face = /Face/.test(name)
    const skirt = /Bottoms/.test(name) && mesh.skeleton.bones.some((bone) => SKIRT.test(bone.name))
    for (const i of shownVertices(mesh)) {
      if (ARM.test(mainBone(mesh, i).name)) continue
      v.fromBufferAttribute(position, i)
      n.fromBufferAttribute(normal, i).normalize()
      /** Pleats and lining point everywhere. For a hand the skirt is one smooth surface round the body. */
      if (skirt) {
        if (n.x * v.x + n.z * v.z < 0) continue
        n.set(v.x * SLOPE, 0, v.z).normalize()
      }
      const { name: bone } = mainBone(mesh, i)
      /** The back of the calf lies on top while kneeling. */
      if (n.z * forward < (face ? 0 : -0.35) && !CALF.test(bone)) continue
      /** Nothing pushes a hand sideways into the other leg. */
      if (LEG.test(bone) && n.x * Math.sign(v.x) < -0.6) continue
      const cell = [v.x, v.y, v.z, n.z * 0.02].map((x) => Math.round(x / SPACING)).join()
      if (cells.has(cell)) continue
      cells.add(cell)
      const used = [0, 1, 2, 3].filter((k) => skinWeight.getComponent(i, k) > 0.02)
      discs.push({
        order: order++,
        at: v.clone(),
        normal: n.clone(),
        bones: used.map((k) => skinIndex.getComponent(i, k)),
        weights: used.map((k) => skinWeight.getComponent(i, k)),
        now: new THREE.Vector3(),
        out: new THREE.Vector3(),
      })
    }
    const bones = [...new Set(discs.flatMap((disc) => disc.bones))]
    return { mesh, discs, bones, matrices: new Map(bones.map((bone) => [bone, new THREE.Matrix4()])) }
  })
  const index = contactIndex(groups.flatMap(({ discs }) => discs))
  const center = new THREE.Vector3()
  let range = 0

  /** Moves the discs to where the body is now. */
  const refresh = () => {
    for (const { mesh, discs, bones, matrices } of groups) {
      const { skeleton, bindMatrix } = mesh
      for (const bone of bones) {
        skeleton.bones[bone].updateWorldMatrix(true, false)
        matrices.get(bone)!.multiplyMatrices(skeleton.bones[bone].matrixWorld, skeleton.boneInverses[bone]).multiply(bindMatrix)
      }
      for (const disc of discs) {
        disc.now.set(0, 0, 0)
        disc.out.set(0, 0, 0)
        disc.bones.forEach((bone, k) => {
          const matrix = matrices.get(bone)!
          disc.now.addScaledVector(v.copy(disc.at).applyMatrix4(matrix), disc.weights[k])
          disc.out.addScaledVector(n.copy(disc.normal).transformDirection(matrix), disc.weights[k])
        })
        disc.out.normalize()
      }
    }
    index.refresh()
  }

  /** Keeps only the discs that a hand at this place can touch. */
  const around = (at: THREE.Vector3, radius: number) => {
    center.copy(at)
    range = radius * radius
  }

  /** How far a bead is inside the body, and the way out. */
  const depth = ({ at, r }: Bead, way: THREE.Vector3) => {
    let deepest = 0
    let first = Infinity
    const radius = Math.hypot(BESIDE, Math.max(DEEP, r + GAP)) + 1e-9
    for (const { now, out, order } of index.near(at, radius)) {
      if (now.distanceToSquared(center) >= range) continue
      v.subVectors(at, now)
      const above = v.dot(out)
      const inside = r + GAP - above
      if (inside < deepest || (inside === deepest && (inside === 0 || order >= first)) || above < -DEEP || v.lengthSq() - above * above > BESIDE * BESIDE)
        continue
      deepest = inside
      first = order
      way.copy(out)
    }
    return deepest
  }

  return { refresh, around, depth, count: groups.reduce((sum, { discs }) => sum + discs.length, 0) }
}
