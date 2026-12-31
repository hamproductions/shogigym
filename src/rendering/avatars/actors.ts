import * as THREE from 'three'
import type { VRM } from '@pixiv/three-vrm'
import { nextTask } from '@/utils/nextTask'
import { AVATAR_MODELS, type AvatarOptions } from '.'
import type { Actor } from './controller'
import { createCharacter } from './character'
import { animatedBounds } from './bounds'
import { newHand } from './fingers'
import type { Fade } from './model'
import { createPosture } from './posture'
import { seats } from './seats'
import { settleSteps } from './settle'
import { prepareBounds } from './preparation'

export async function createActors(vrms: VRM[], options: AvatarOptions, uniforms: Fade[], random: () => number) {
  const seat = seats(options)
  const actors: Actor[] = []
  for (const [i, model] of AVATAR_MODELS.entries()) {
    await nextTask()
    await prepareBounds(vrms[i].scene)
    const char = createCharacter(vrms[i], seat[model.color], options.root, model.height, random)
    char.holder.visible = false
    await nextTask()
    const casters: THREE.Mesh[] = []
    char.vrm.scene.traverse((object) => {
      if (object instanceof THREE.Mesh) casters.push(object)
    })
    actors.push({
      color: model.color,
      char,
      casters,
      outlines: [...new Set(casters.flatMap((mesh) => (Array.isArray(mesh.material) ? mesh.material : [mesh.material])))]
        .filter((material) => 'isOutline' in material && material.isOutline)
        .map((material) => ({ material, visible: material.visible })),
      bounds: await animatedBounds(char.vrm.scene),
      uniforms: uniforms[i],
      cut: false,
      near: -1,
      still: 0,
      rested: 0,
      sight: 'unknown',
      posture: createPosture(model.color, random),
      action: null,
      hand: newHand(),
      tip: new THREE.Vector3(),
      sway: new THREE.Vector3(),
      focus: new THREE.Vector3(),
      nod: 0,
    })
  }
  for (const actor of actors) {
    actor.char.state.lookAt.copy(options.root.localToWorld(new THREE.Vector3()))
    for (const step of settleSteps(actor.char)) {
      void step
      await nextTask()
    }
    actor.bounds.update()
    await nextTask()
  }
  for (const actor of actors) actor.char.holder.visible = true
  return actors
}
