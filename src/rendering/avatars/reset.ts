import * as THREE from 'three'
import type { Actor } from './controller'
import { createPosture } from './posture'
import { settleSteps } from './settle'

export function* resetActors(actors: Actor[], root: THREE.Object3D, random: () => number): Generator<void> {
  for (const actor of actors) {
    actor.bounds.restart()
    Object.assign(actor, {
      still: 0,
      rested: 0,
      sight: 'unknown',
      action: null,
      nod: 0,
      posture: createPosture(actor.color, random),
    })
    actor.char.reset()
    actor.char.state.lookAt.copy(root.localToWorld(new THREE.Vector3(0, 0, 0)))
    yield* settleSteps(actor.char)
    actor.bounds.update()
    yield
  }
}
