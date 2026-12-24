import * as THREE from 'three'
import type { Color } from 'tsshogi'
import type { Character } from './character'
import type { Stroke } from './stroke'
import type { AvatarInspect, AvatarPhase } from '.'

type Action = { t: number } & ({ kind: 'stroke'; stroke: Stroke } | { kind: 'wait' | 'home' })
type Inspected = { color: Color; char: Character; action: Action | null }

function phase({ action }: Inspected): AvatarPhase {
  if (!action) return 'idle'
  if (action.kind !== 'stroke') return action.kind === 'wait' ? 'reach' : 'withdraw'
  const t = action.t * 1000
  const m = action.stroke.marks
  return t < m.grab ? 'reach' : t < m.lift ? 'grip' : t < m.snap ? 'carry' : t < m.contact ? 'place' : 'press'
}

export function inspectActor(actor: Inspected, world: (at: THREE.Vector3) => THREE.Vector3): AvatarInspect {
  const action = actor.action
  const st = actor.char.state
  const hand = actor.char.vrm.humanoid.getNormalizedBoneNode('rightHand')!
  const applied = Object.fromEntries(
    ['Index', 'Middle', 'Ring', 'Little'].flatMap((f) =>
      ['Proximal', 'Intermediate', 'Distal'].map((j) => [
        `Right${f}${j}`,
        new THREE.Euler()
          .setFromQuaternion(actor.char.vrm.humanoid.getNormalizedBoneNode(`right${f}${j}` as never)!.quaternion)
          .toArray()
          .slice(0, 3) as number[],
      ]),
    ),
  )
  return {
    color: actor.color,
    phase: phase(actor),
    t: action?.t ?? 0,
    target: st.reach.at.clone(),
    pole: st.pole.clone(),
    pinch: actor.char.pinch().clone(),
    piece: action?.kind === 'stroke' && action.stroke.mesh ? world(action.stroke.mesh.position) : null,
    hand,
    pose: st.reach.hand,
    applied,
  }
}
