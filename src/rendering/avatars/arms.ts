import * as THREE from 'three'
import type { VRMHumanBoneName } from '@pixiv/three-vrm'
import { armChain, basisQuaternion, type ArmChain } from './ik'

const FINGERS = ['Index', 'Middle', 'Ring', 'Little'] as const
const JOINTS = ['Proximal', 'Intermediate', 'Distal'] as const

export type Side = 'right' | 'left'

export type ArmSide = ReturnType<typeof armSides>[number]

export function armSides(bone: (name: VRMHumanBoneName) => THREE.Object3D, rest: (name: VRMHumanBoneName) => THREE.Vector3) {
  return (['right', 'left'] as Side[]).map((side) => {
    const cap = side === 'right' ? 'right' : 'left'
    const hand = rest(`${cap}Hand`)
    const finger = rest(`${cap}MiddleProximal`).sub(hand).normalize()
    const grip = rest(`${cap}MiddleDistal`).addScaledVector(finger, 0.014).sub(hand)
    const restQ = basisQuaternion(finger, new THREE.Vector3(0, -1, 0), new THREE.Quaternion()).invert()
    const curlSign = -Math.sign(finger.x) || 1
    const fingers = FINGERS.flatMap((f) => JOINTS.map((j) => bone(`${cap}${f}${j}`)))
    const pad = [bone(`${cap}MiddleIntermediate`), bone(`${cap}MiddleDistal`)]
    const thumb = (['Metacarpal', 'Proximal', 'Distal'] as const).map((j) => bone(`${cap}Thumb${j}`))
    const chain: ArmChain = armChain(bone(`${cap}UpperArm`), bone(`${cap}LowerArm`), bone(`${cap}Hand`))
    const keys = [...FINGERS.flatMap((f) => JOINTS.map((j) => `Right${f}${j}`)), ...['Proximal', 'Intermediate', 'Distal'].map((j) => `RightThumb${j}`)]
    return { side, chain, restQ, grip, curlSign, digits: [...fingers, ...thumb], keys, pad, sign: side === 'right' ? 1 : -1 }
  })
}
