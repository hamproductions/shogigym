import * as THREE from 'three'
import { PieceMaterial } from './pieceMaterial'

export function* texturesOf(object: THREE.Object3D) {
  const { material } = object as THREE.Mesh
  for (const item of Array.isArray(material) ? material : material ? [material] : []) {
    if (item instanceof PieceMaterial) yield* item.sharedTextures()
    const uniforms = item instanceof THREE.ShaderMaterial ? Object.values(item.uniforms).map((uniform) => uniform.value) : []
    for (const value of [...Object.values(item), ...uniforms]) if (value instanceof THREE.Texture) yield value
  }
}

export function uploadOnce<T extends THREE.Texture>(texture: T) {
  texture.userData.uploadOnce = true
  return texture
}

function dropPixels(source: THREE.Texture['source']) {
  const image: unknown = source.data
  if (typeof ImageBitmap !== 'undefined' && image instanceof ImageBitmap) image.close()
  else if (image instanceof HTMLCanvasElement) image.width = image.height = 0
}

export function dropUploaded(renderer: THREE.WebGLRenderer, scene: THREE.Scene) {
  const uploaded = new Map<THREE.Texture['source'], boolean>()
  scene.traverse((object) => {
    for (const texture of texturesOf(object)) {
      if (!texture.userData.uploadOnce) continue
      const { __version } = renderer.properties.get(texture) as { __version?: number }
      uploaded.set(texture.source, uploaded.get(texture.source) !== false && __version === texture.version)
    }
  })
  uploaded.forEach((done, source) => {
    if (done) dropPixels(source)
  })
}
