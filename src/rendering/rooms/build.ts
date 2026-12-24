import * as THREE from 'three'
import { texturesOf } from '@/rendering/board3d/uploads'
import { TILES, roomTextures, type TileSet } from './assets'
import { Kit } from './kit'
import { roomMaterial, type Block, type Lighting } from './material'
import { BLOCKS } from './shader'

export type RoomHandle = { dispose: () => void }
export type Built = { groups: Record<string, THREE.Mesh>; holder: THREE.Group; life: { value: number }; material: THREE.ShaderMaterial }

export function eachRender(root: THREE.Group, run: (camera: THREE.Camera) => void) {
  const attach = () => {
    const scene = root.parent
    if (!scene) return
    const render = scene.onBeforeRender
    scene.onBeforeRender = (...args: Parameters<THREE.Object3D['onBeforeRender']>) => {
      render.apply(scene, args)
      run(args[2])
    }
  }
  if (root.parent) attach()
  else root.addEventListener('added', attach)
}

export function liveBlocks(root: THREE.Group, material: THREE.ShaderMaterial, first: number, read: () => Block[]) {
  const at = material.uniforms.uBlock.value as THREE.Vector4[]
  const half = material.uniforms.uBlockHalf.value as THREE.Vector4[]
  eachRender(root, () => {
    const blocks = read().slice(0, BLOCKS - first)
    blocks.forEach((block, i) => {
      at[first + i] = new THREE.Vector4(...block.at, block.round ?? 0)
      half[first + i] = new THREE.Vector4(...block.half, block.strength ?? 0.8)
    })
    material.uniforms.uBlocks.value = first + blocks.length
  })
}

const rest = () => new Promise<void>((resolve) => window.setTimeout(resolve, 0))

const still = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

function breathe(root: THREE.Group, life: { value: number }, awake = 9000) {
  const last = new THREE.Matrix4()
  const down = new THREE.Vector3()
  let moved = 0
  let flat = true
  let frame = 0
  let before = 0
  eachRender(root, (camera) => {
    if (last.equals(camera.matrixWorld)) return
    last.copy(camera.matrixWorld)
    moved = performance.now()
    flat = camera.getWorldDirection(down).y < -0.985
  })
  const tick = (time: number) => {
    frame = requestAnimationFrame(tick)
    const dt = Math.min(0.1, (time - before) / 1000)
    if (dt < 0.045) return
    before = time
    if (!flat && !document.hidden && time - moved < awake) life.value += dt
  }
  if (!still()) frame = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(frame)
}

function free(things: THREE.Object3D[]) {
  const used = new Set<{ dispose: () => void }>()
  for (const thing of things) {
    thing.traverse((object) => {
      const { geometry, material } = object as THREE.Mesh
      for (const item of [geometry ?? [], material ?? [], ...texturesOf(object)].flat()) used.add(item)
    })
    thing.removeFromParent()
  }
  used.forEach((item) => item.dispose())
}

export function startRoom(
  root: THREE.Group,
  floorY: number,
  lighting: Lighting<string>,
  model: ((kit: Kit) => void) | ((kit: Kit) => void)[],
  ready: (built: Built) => (() => void) | void,
  tiles: TileSet = TILES,
): RoomHandle {
  let disposed = false
  let release = () => {}
  const asked = performance.now()
  const names = [...tiles.fine, ...tiles.coarse]
  const kit = new Kit(Object.fromEntries(names.map((name, index) => [name, index])))
  const modelled = (async () => {
    for (const step of [model].flat()) {
      if (disposed) return
      step(kit)
      await rest()
    }
  })()
  Promise.all([roomTextures(tiles), modelled]).then(
    async ([textures]) => {
      if (disposed) return textures.dispose()
      const drawn = performance.now()
      const life = { value: 0 }
      const holder = new THREE.Group()
      holder.position.y = floorY
      const material = roomMaterial(textures, lighting, life, names)
      const groups = await kit.meshesInTurns(material, rest)
      if (disposed) return textures.dispose()
      const [first, ...later] = Object.values(groups)
      const before = new Set(root.children)
      holder.add(first)
      root.add(holder)
      const sleep = breathe(root, life)
      const leave = ready({ groups, holder, life, material })
      const added = root.children.filter((child) => !before.has(child))
      release = () => {
        sleep()
        leave?.()
        free([...added, ...later])
        textures.dispose()
      }
      for (const mesh of later) {
        await new Promise(requestAnimationFrame)
        if (disposed) return
        holder.add(mesh)
      }
      const triangles = Object.values(groups).reduce((sum, mesh) => sum + mesh.geometry.getAttribute('position').count / 3, 0)
      performance.mark('room-ready', { detail: { tiles: drawn - asked, model: performance.now() - drawn, triangles, meshes: Object.keys(groups).length } })
    },
    (error) => console.warn('room not built', error),
  )
  const dispose = () => {
    if (disposed) return
    disposed = true
    release()
  }
  root.addEventListener('removed', dispose)
  return { dispose }
}
