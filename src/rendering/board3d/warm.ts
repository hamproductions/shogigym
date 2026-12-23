import * as THREE from 'three'
import { nextTask } from '@/utils/nextTask'
import { texturesOf } from './uploads'

const SLICE = 6

function drawnTextures(scene: THREE.Scene) {
  const textures = new Set<THREE.Texture>()
  scene.traverseVisible((object) => {
    for (const texture of texturesOf(object)) if (!texture.isRenderTargetTexture && texture.version && texture.image) textures.add(texture)
  })
  return textures
}

export async function warmUp(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, live: () => boolean) {
  const textures = drawnTextures(scene)
  await renderer.compileAsync(scene, camera)
  const programs = (renderer.info.programs ?? []) as unknown as { isReady: () => boolean; getUniforms: () => void }[]
  const steps = [
    ...programs.map((program) => () => program.isReady() && program.getUniforms()),
    ...[...textures].map((texture) => () => renderer.initTexture(texture)),
  ]
  let deadline = performance.now() + SLICE
  for (const step of steps) {
    if (!live()) return
    step()
    if (performance.now() < deadline) continue
    await nextTask()
    deadline = performance.now() + SLICE
  }
}
