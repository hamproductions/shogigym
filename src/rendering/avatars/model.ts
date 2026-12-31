import * as THREE from 'three'
import { type GLTFLoader, type GLTFParser } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { VRMUtils, type VRM } from '@pixiv/three-vrm'
import { uploadOnce } from '@/rendering/board3d/uploads'
import { dress, shortsOf } from './looks'
import { nextTask } from '@/utils/nextTask'
import { maskTrouserKnees } from './trousers'

export type Fade = { fade: { value: THREE.Vector2 }; band: { value: THREE.Vector4 }; board: { value: THREE.Vector4 }; arms: { value: THREE.Vector3[] } }

const FADE_HEAD = [
  'uniform vec2 avatarFade;',
  'uniform vec4 avatarBand;',
  'uniform vec4 avatarBoard;',
  'uniform vec3 avatarArms[8];',
  'float avatarArm(vec3 p, int i, float w) {',
  '  if (w <= 0.0) return 1.0;',
  '  vec3 a = avatarArms[i + 1];',
  '  vec3 d = avatarArms[i + 2] - a;',
  '  float h = dot(p - a, d) / max(dot(d, d), 1e-4);',
  '  float fore = h < 0.0 ? 1.0 : max(smoothstep(w * 0.55, w, length(p - a - d * clamp(h, 0.0, 1.0))), 1.0 - smoothstep(0.0, 0.45, h));',
  '  vec3 b = avatarArms[i + 3] - avatarArms[i + 2];',
  '  float hand = smoothstep(w * 0.55, w, length(p - avatarArms[i + 2] - b * clamp(dot(p - avatarArms[i + 2], b) / max(dot(b, b), 1e-4), 0.0, 1.0)));',
  '  return min(fore, hand);',
  '}',
  'void main() {',
].join('\n')

const FADE_GLSL = [
  '#include <clipping_planes_fragment>',
  '  vec3 avatarW = cameraPosition + transpose(mat3(viewMatrix)) * (-vViewPosition);',
  '  float avatarBody = min(avatarArm(avatarW, 0, avatarBand.w), avatarArm(avatarW, 4, avatarBand.w));',
  '  if (avatarBand.z > 0.5 && !gl_FrontFacing) discard;',
  '  float avatarFar = smoothstep(avatarFade.x, avatarFade.y, length(vViewPosition));',
  '  float avatarK = min(avatarFar > 0.8 ? 1.0 : avatarFar, 1.0 - avatarBand.z * avatarBody);',
  '  float avatarOver = step(avatarBoard.x, avatarW.x) * step(avatarW.x, avatarBoard.y) * step(avatarBoard.z, avatarW.z) * step(avatarW.z, avatarBoard.w);',
  '  avatarK = min(avatarK, 1.0 - avatarBand.x * avatarOver * smoothstep(avatarBand.y, avatarBand.y + 1.5, avatarW.y));',
  '  if (avatarK < 0.999 && avatarK <= fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;',
].join('\n')

function patchFade(material: THREE.Material, uniforms: Fade) {
  if (material.userData.avatarFade) return
  material.userData.avatarFade = uniforms
  const base = material.onBeforeCompile.bind(material)
  material.onBeforeCompile = (shader, renderer) => {
    base(shader, renderer)
    shader.uniforms.avatarFade = uniforms.fade
    shader.uniforms.avatarBand = uniforms.band
    shader.uniforms.avatarBoard = uniforms.board
    shader.uniforms.avatarArms = uniforms.arms
    const bodyOnly = (material as { isOutline?: boolean }).isOutline || !/Body/.test(material.name) ? '\n  if (avatarBand.z > 0.5) discard;' : ''
    shader.fragmentShader = shader.fragmentShader.replace('void main() {', FADE_HEAD).replace('#include <clipping_planes_fragment>', FADE_GLSL + bodyOnly)
  }
  const key = material.customProgramCacheKey.bind(material)
  material.customProgramCacheKey = () => `${key()}|avatarFadeProximity ${/Body/.test(material.name)}`
}

export function decodeEmbeddedImages(parser: GLTFParser) {
  const load = parser.loadImageSource.bind(parser)
  const decoded = new Map<number, Promise<THREE.Texture>>()
  parser.loadImageSource = (index, loader) => {
    const source = parser.json.images[index]
    if (!(loader instanceof THREE.ImageBitmapLoader) || source.bufferView === undefined) return load(index, loader)
    const known = decoded.get(index)
    if (known) return known.then((texture) => texture.clone())
    const image = (parser.getDependency('bufferView', source.bufferView) as Promise<ArrayBuffer>)
      .then((buffer) => createImageBitmap(new Blob([buffer], { type: source.mimeType }), { ...loader.options, colorSpaceConversion: 'none' }))
      .then((bitmap) => {
        const texture = uploadOnce(new THREE.Texture(bitmap))
        texture.needsUpdate = true
        Object.assign(texture.userData, source.extras, { mimeType: source.mimeType })
        return texture
      })
    decoded.set(index, image)
    return image
  }
  return { name: 'decode_embedded_images' }
}

export async function loadVrm(loader: GLTFLoader, url: string, uniforms: Fade) {
  const gltf = await loader.loadAsync(url)
  const vrm = gltf.userData.vrm as VRM
  await nextTask()
  VRMUtils.removeUnnecessaryVertices(gltf.scene)
  await nextTask()
  VRMUtils.combineSkeletons(gltf.scene)
  await nextTask()
  if (url.endsWith('/sakurada-fumiriya.vrm')) maskTrouserKnees(vrm)
  const outlineDepth = url.endsWith('/sendagaya-shino.vrm') ? 8 : 0
  const shorts = shortsOf(vrm)
  vrm.scene.traverse((o) => {
    o.frustumCulled = false
    o.castShadow = (o as THREE.Mesh).isMesh === true
    o.receiveShadow = false
    const m = (o as THREE.Mesh).material
    if (m)
      for (const mat of Array.isArray(m) ? m : [m]) {
        dress(mat, shorts, outlineDepth)
        patchFade(mat, uniforms)
      }
  })
  return vrm
}
