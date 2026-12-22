import * as THREE from 'three'
import { nextTask } from '@/utils/nextTask'

const SLICE = 6

function drawnTextures(scene: THREE.Scene) {
  const textures = new Set<THREE.Texture>()
  scene.traverseVisible((object) => {
    const material = (object as THREE.Mesh).material
    for (const item of Array.isArray(material) ? material : material ? [material] : []) {
      const uniforms = item instanceof THREE.ShaderMaterial ? Object.values(item.uniforms).map((uniform) => uniform.value) : []
      for (const value of [...Object.values(item), ...uniforms])
        if (value instanceof THREE.Texture && !value.isRenderTargetTexture && value.version && value.image) textures.add(value)
    }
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
