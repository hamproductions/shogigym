import { Vector3, type Object3D } from 'three'
import { VRMSpringBoneCollider, VRMSpringBoneColliderShapeCapsule, VRMSpringBoneColliderShapeSphere, type VRM, type VRMHumanBoneName } from '@pixiv/three-vrm'

/** The models come without gravity, so long hair would stand off the back of a leaning body. */
const WEIGHT = 1.8
/** Half the width of a strand, in metres: only the back and the shoulders keep long hair off, never the head. */
const STRAND = 0.025

export function fitSprings(vrm: VRM, k: number) {
  const manager = vrm.springBoneManager
  if (!manager) return
  const raw = (name: VRMHumanBoneName) => vrm.humanoid.getRawBoneNode(name)
  const body: VRMSpringBoneCollider[] = []
  const lined: VRMSpringBoneCollider[] = []
  const add = (name: VRMHumanBoneName, radius: number, tail?: VRMHumanBoneName) => {
    const node = raw(name)
    const end = tail && raw(tail)
    if (!node) return
    for (const [list, around] of [
      [body, 0],
      [lined, STRAND],
    ] as const) {
      const shape = { radius: radius + around }
      const collider = new VRMSpringBoneCollider(
        end ? new VRMSpringBoneColliderShapeCapsule({ ...shape, tail: end.position.clone() }) : new VRMSpringBoneColliderShapeSphere(shape),
      )
      node.add(collider)
      list.push(collider)
    }
  }
  add('hips', 0.11)
  add('spine', 0.11)
  add('chest', 0.11, 'upperChest')
  add('leftShoulder', 0.05, 'leftUpperArm')
  add('rightShoulder', 0.05, 'rightUpperArm')
  for (const side of ['left', 'right'] as const) {
    add(`${side}UpperLeg`, 0.075, `${side}LowerLeg`)
    add(`${side}LowerLeg`, 0.05, `${side}Foot`)
    add(`${side}UpperArm`, 0.045, `${side}LowerArm`)
  }
  const cloth = { colliders: body, name: 'seated' }
  const back = { colliders: lined, name: 'under long hair' }
  const head = raw('head')
  const strands = new Set<Object3D>()
  head?.traverse((node) => void strands.add(node))
  const shoulders = (raw('upperChest') ?? raw('chest'))?.getWorldPosition(new Vector3()).y ?? 0
  const lowest = (bone: Object3D): number => Math.min(bone.getWorldPosition(new Vector3()).y, ...bone.children.map(lowest))
  const hangs = (bone: Object3D) => strands.has(bone) && lowest(bone) < shoulders
  for (const joint of manager.joints) {
    const long = hangs(joint.bone)
    joint.colliderGroups = [...joint.colliderGroups, long ? back : cloth]
    joint.settings.hitRadius *= k
    joint.settings.stiffness *= k
    joint.settings.gravityPower = long ? joint.settings.stiffness * WEIGHT : joint.settings.gravityPower * k
    joint.settings.dragForce = Math.max(joint.settings.dragForce, long ? 0.9 : strands.has(joint.bone) ? 0.7 : 0.97)
  }
  for (const collider of manager.colliders) {
    const shape = collider.shape as { radius?: number }
    if (shape.radius !== undefined) shape.radius *= k
  }
}

/** Hair lies on the back and goes with it, clothes go with the seat. */
export function centreSprings(vrm: VRM, seat: Object3D) {
  const back = vrm.humanoid.getRawBoneNode('upperChest') ?? vrm.humanoid.getRawBoneNode('chest')
  const hair = new Set<Object3D>()
  vrm.humanoid.getRawBoneNode('head')?.traverse((node) => void hair.add(node))
  for (const joint of vrm.springBoneManager?.joints ?? []) joint.center = back && hair.has(joint.bone) ? back : seat
}
