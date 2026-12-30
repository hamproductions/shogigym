import * as THREE from 'three'
import { WOOD } from '@/rendering/board3d/furniture/wood'
import { texturesOf } from '@/rendering/board3d/uploads'
import { pressFirst } from '@/utils/pressFirst'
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

/** The room counts as complete when everything it waits for is there. */
export function waitFor(root: THREE.Object3D, thing: Promise<unknown>) {
  const { userData } = root
  userData.waits = (userData.waits ?? 0) + 1
  const done = () => void userData.waits--
  thing.then(done, done)
}

const rest = async () => {
  await new Promise((resolve) => window.setTimeout(resolve, 0))
  await pressFirst()
}

const motion = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null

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
    if (!flat && !motion?.matches && !document.hidden && time - moved < awake) life.value += dt
  }
  frame = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(frame)
}

export type Mood = { tint: number; power: number }

function setMood(root: THREE.Group, { tint, power }: Mood) {
  const kept: [THREE.Light, THREE.Color, number][] = []
  const shade = new THREE.Color(tint)
  const wood = new Set<THREE.MeshPhysicalMaterial>()
  ;(root.parent ?? root).traverse((object) => {
    const { material } = object as THREE.Mesh
    for (const one of [material ?? []].flat()) if (one.name === WOOD) wood.add(one as THREE.MeshPhysicalMaterial)
    if (!(object instanceof THREE.Light)) return
    kept.push([object, object.color.clone(), object.intensity])
    object.color.multiply(shade)
    object.intensity *= power
  })
  for (const material of wood) material.color.set(0xffffff).lerp(shade, 0.32)
  return () => {
    for (const [light, color, intensity] of kept) {
      light.color.copy(color)
      light.intensity = intensity
    }
    for (const material of wood) material.color.set(0xffffff)
  }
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
  mood?: Mood,
): RoomHandle {
  let disposed = false
  let release = () => {}
  const asked = performance.now()
  const names = [...tiles.fine, ...tiles.coarse]
  const kit = new Kit(Object.fromEntries(names.map((name, index) => [name, index])))
  const drawing = roomTextures(tiles)
  const dispose = () => {
    if (disposed) return
    disposed = true
    drawing.cancel()
    release()
  }
  const modelled = async () => {
    for (const step of [model].flat()) {
      if (disposed) return
      step(kit)
      await rest()
    }
  }
  const furnish = (groups: Record<string, THREE.Mesh>, textures: Awaited<typeof drawing.textures>, material: THREE.ShaderMaterial, life: { value: number }) => {
    const holder = new THREE.Group()
    holder.position.y = floorY
    const [first, ...later] = Object.values(groups)
    const before = root.children.map((child) => ({ child, shown: child.visible }))
    const undo: (() => void)[] = []
    release = () => undo.forEach((run) => run())
    holder.add(first)
    root.add(holder)
    try {
      undo.push(breathe(root, life))
      const leave = ready({ groups, holder, life, material })
      if (leave) undo.push(leave)
      if (mood) undo.push(setMood(root, mood))
    } finally {
      const added = root.children.filter((child) => !before.some((old) => old.child === child))
      const hidden = before.filter(({ child, shown }) => shown && !child.visible)
      undo.push(() => {
        for (const { child } of hidden) child.visible = true
        free([...added, ...later])
        textures.dispose()
      })
    }
    return { holder, later }
  }
  const build = async () => {
    const [textures] = await Promise.all([drawing.textures, modelled()])
    if (disposed) return textures.dispose()
    release = () => textures.dispose()
    const drawn = performance.now()
    const life = { value: 0 }
    const material = roomMaterial(textures, lighting, life, names)
    const groups = await kit.meshesInTurns(material, rest)
    if (disposed) return
    const { holder, later } = furnish(groups, textures, material, life)
    for (const mesh of later) {
      await new Promise(requestAnimationFrame)
      await pressFirst()
      if (disposed) return
      holder.add(mesh)
    }
    const triangles = Object.values(groups).reduce((sum, mesh) => sum + mesh.geometry.getAttribute('position').count / 3, 0)
    performance.mark('room-ready', { detail: { tiles: drawn - asked, model: performance.now() - drawn, triangles, meshes: Object.keys(groups).length } })
  }
  waitFor(
    root,
    build().catch((error: unknown) => {
      if (disposed) return
      console.warn('room not built', error)
      dispose()
      root.userData.roomFailed?.()
    }),
  )
  root.addEventListener('removed', dispose)
  return { dispose }
}
