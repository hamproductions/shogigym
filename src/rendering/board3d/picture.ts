import * as THREE from 'three'
import { createRecorder } from './recorder'

type Drawable = THREE.Object3D & {
  geometry: THREE.BufferGeometry
  material: THREE.Material | THREE.Material[]
  morphTargetInfluences?: number[]
  instanceMatrix?: THREE.InstancedBufferAttribute
  instanceColor?: THREE.InstancedBufferAttribute | null
  count?: number
  center?: THREE.Vector2
}

const NOT_DRAWN = new Set(['id', 'uuid', 'name', 'type', 'version', 'userData', 'defines', 'extensions'])
const LIGHT_VALUES = ['color', 'groundColor', 'intensity', 'distance', 'angle', 'penumbra', 'decay', 'width', 'height', 'castShadow'] as const
const TEXTURE_VALUES = ['version', 'offset', 'repeat', 'center', 'rotation', 'channel'] as const

export function pictureWatch(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, skip: (object: THREE.Object3D) => boolean) {
  const { begin, end, put, putAll, putMatrix, idOf } = createRecorder()
  const frustum = new THREE.Frustum()
  const projection = new THREE.Matrix4()
  const materials = new Set<THREE.Material>()
  const textures = new Set<THREE.Texture>()
  const lights = new Set<THREE.Light>()
  const drawn: number[] = []
  const keys = new WeakMap<THREE.Material, string[]>()
  const versions = new WeakMap<THREE.Material, number>()
  let mover: Drawable | null = null
  let drawnFrame = -1
  let unsaved = true
  let differs = false
  scene.matrixWorldAutoUpdate = false

  const putValue = (value: unknown): void => {
    if (typeof value === 'number') put(value)
    else if (typeof value === 'boolean') put(+value)
    else if (value === null || typeof value !== 'object') put(-1)
    else if (value instanceof THREE.Texture) {
      textures.add(value)
      put(idOf(value))
    } else if (value instanceof THREE.Color) {
      put(value.r)
      put(value.g)
      put(value.b)
    } else if (Array.isArray(value)) for (const item of value) putValue(item)
    else if ('elements' in value) putAll(value.elements as number[])
    else if (ArrayBuffer.isView(value)) putAll(value as Float32Array)
    else if ('x' in value) for (const axis of ['x', 'y', 'z', 'w']) put((value as Record<string, number>)[axis] ?? 0)
    else put(idOf(value))
  }

  const touchesPicture = (object: Drawable) =>
    !object.frustumCulled || (object instanceof THREE.Sprite ? frustum.intersectsSprite(object) : frustum.intersectsObject(object))

  const reachesPicture = (object: Drawable) => object.castShadow || touchesPicture(object)

  const alwaysMoves = (object: Drawable) => object instanceof THREE.SkinnedMesh || object.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender

  const shown = (object: THREE.Object3D) => {
    for (let at: THREE.Object3D | null = object; at; at = at.parent) {
      if (!at.visible) return false
      if (at === scene) return true
    }
    return false
  }

  const recordObject = (object: Drawable) => {
    const { geometry } = object
    begin(object)
    putMatrix(object.matrixWorld)
    put(object.renderOrder)
    put(object.layers.mask)
    put(+object.castShadow)
    put(+object.receiveShadow)
    put(geometry.id)
    put(geometry.drawRange.start)
    put(geometry.drawRange.count)
    put(geometry.index?.version ?? -1)
    for (const name in geometry.attributes) {
      const attribute = geometry.attributes[name]
      put('version' in attribute ? attribute.version : attribute.data.version)
    }
    put(object.instanceMatrix?.version ?? -1)
    put(object.instanceColor?.version ?? -1)
    put(object.count ?? -1)
    putValue(object.center)
    if (object.morphTargetInfluences) putAll(object.morphTargetInfluences)
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
      materials.add(material)
      put(idOf(material))
    }
    if (end()) differs = true
  }

  const recordMaterial = (material: THREE.Material) => {
    let names = keys.get(material)
    if (!names)
      keys.set(
        material,
        (names = Object.keys(material).filter((key) => {
          const type = typeof (material as unknown as Record<string, unknown>)[key]
          return !NOT_DRAWN.has(key) && type !== 'string' && type !== 'function'
        })),
      )
    if (versions.get(material) !== material.version) differs = true
    begin(material)
    for (const name of names) {
      const value = (material as unknown as Record<string, unknown>)[name]
      if (name === 'uniforms') for (const key in value as THREE.ShaderMaterial['uniforms']) putValue((value as THREE.ShaderMaterial['uniforms'])[key].value)
      else putValue(value)
    }
    if (end()) differs = true
  }

  const recordLight = (light: THREE.Light) => {
    begin(light)
    putMatrix(light.matrixWorld)
    const { target } = light as THREE.SpotLight
    if (target) {
      target.updateWorldMatrix(true, false)
      putMatrix(target.matrixWorld)
    }
    for (const name of LIGHT_VALUES) putValue((light as unknown as Record<string, unknown>)[name])
    if (end()) differs = true
  }

  const recordTexture = (texture: THREE.Texture) => {
    begin(texture)
    for (const name of TEXTURE_VALUES) putValue(texture[name])
    if (end()) differs = true
  }

  const recordView = () => {
    begin(camera)
    putMatrix(camera.matrixWorld)
    putMatrix(camera.projectionMatrix)
    put(camera.layers.mask)
    put(Math.fround(renderer.toneMappingExposure))
    put(renderer.toneMapping)
    put(renderer.shadowMap.type)
    putValue(scene.background)
    putValue(scene.environment)
    put(scene.backgroundIntensity)
    put(scene.environmentIntensity)
    const fog = scene.fog as THREE.Fog | null
    putValue(fog?.color)
    put(fog?.near ?? -1)
    put(fog?.far ?? -1)
    if (end()) differs = true
  }

  const walk = (object: THREE.Object3D) => {
    if (mover || !object.visible || skip(object)) return
    if (object instanceof THREE.Light) lights.add(object)
    else if ((object as Drawable).material && reachesPicture(object as Drawable)) {
      if (alwaysMoves(object as Drawable)) {
        mover = object as Drawable
        return
      }
      drawn.push(object.id)
      recordObject(object as Drawable)
    }
    for (const child of object.children) walk(child)
  }

  return {
    changed: () => {
      scene.updateMatrixWorld()
      camera.updateMatrixWorld()
      frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
      if (mover && shown(mover) && reachesPicture(mover)) return (unsaved = true)
      mover = null
      differs = unsaved || renderer.info.render.frame !== drawnFrame
      unsaved = false
      materials.clear()
      textures.clear()
      lights.clear()
      drawn.length = 0
      recordView()
      walk(scene)
      if (mover) return (unsaved = true)
      begin(scene)
      putAll(drawn)
      if (end()) differs = true
      materials.forEach(recordMaterial)
      textures.forEach(recordTexture)
      lights.forEach(recordLight)
      return differs
    },
    drawn: () => {
      drawnFrame = renderer.info.render.frame
      for (const material of materials) versions.set(material, material.version)
    },
  }
}
