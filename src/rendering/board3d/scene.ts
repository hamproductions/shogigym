import * as THREE from 'three'
import { createCampFence } from '@/rendering/historical/camp'
import { CAMP_GROUND } from '@/rendering/historical/campLayout'
import { createBattlefield, battlefieldSurface } from '@/rendering/historical/battlefield'
import { addBattlefieldLighting, disposeBattlefieldLighting } from '@/rendering/historical/lighting'
import { createBattlefieldEffects } from '@/rendering/historical/effects'
import { Color } from 'tsshogi'
import { getSettings, type BoardStyle } from '@/appearance/settings'
import { furnishFloor, type RoomDims } from '@/rendering/roomFloor'
import { CASUAL, HALF_D, HALF_W, LEG, STAND, STAND_SLAB, THICK, compactRendering } from './dimensions'
import { furnishBoard, furnishLegs, furnishStands, quiet } from './furniture'
import { standCenter, standSize } from './layout'
import { surroundings } from './surroundings'
import { environmentMap, preparePieceEnvironment, releasePieceEnvironment } from './materials'
import { boardTexture, clearFaceTextures } from './textures'
import { checkLight } from './check'
import { createAround } from './around'
import { VIEWS } from './pose'
import { goldGleam } from './gleam'
import type { SceneState, Stand } from './types'
import { disposePiece } from './piece'
import { PieceInstances } from './instances'
import { takeStill } from './still'
import { uploadOnce } from './uploads'

let sharedRenderer: THREE.WebGLRenderer | null = null
let rendererUsers = 0
let releaseTimer = 0

export function createRenderer(activateEnvironment = true) {
  window.clearTimeout(releaseTimer)
  // A lock screen or memory pressure can leave the shared context dead; reusing it would draw nothing forever.
  if (sharedRenderer?.getContext().isContextLost()) {
    destroyRenderer(sharedRenderer)
    clearFaceTextures()
    sharedRenderer = null
    rendererUsers = 0
  }
  if (sharedRenderer) {
    if (getSettings().environment !== 'battlefield') sharedRenderer.shadowMap.type = THREE.PCFShadowMap
    preparePieceEnvironment(sharedRenderer, activateEnvironment)
    rendererUsers++
    return sharedRenderer
  }
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, getSettings().environment === 'battlefield' ? 1.25 : Infinity))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.82
  preparePieceEnvironment(renderer, activateEnvironment)
  renderer.domElement.addEventListener('webglcontextrestored', () => {
    releasePieceEnvironment(renderer)
    preparePieceEnvironment(renderer)
  })
  sharedRenderer = renderer
  rendererUsers++
  return renderer
}

if (typeof window !== 'undefined')
  window.addEventListener('pagehide', (event) => {
    if (event.persisted || !sharedRenderer) return
    destroyRenderer(sharedRenderer)
    sharedRenderer = null
  })

export function disposeRenderer(renderer: THREE.WebGLRenderer) {
  if (renderer === sharedRenderer) {
    if (--rendererUsers > 0) return
    releaseTimer = window.setTimeout(() => {
      if (rendererUsers || sharedRenderer !== renderer) return
      sharedRenderer = null
      destroyRenderer(renderer)
    }, 4000)
    return
  }
  destroyRenderer(renderer)
}

function destroyRenderer(renderer: THREE.WebGLRenderer) {
  releasePieceEnvironment(renderer)
  renderer.dispose()
  renderer.forceContextLoss()
}

export function disposeScene(scene: THREE.Scene) {
  disposeBattlefieldLighting(scene)
  const geometries = new Set<THREE.BufferGeometry>()
  const materials = new Set<THREE.Material>()
  const textures = new Set<THREE.Texture>()
  const pieces = new Set<THREE.Object3D>()
  scene.traverse((object) => {
    if (!object.userData.pieceResources) return
    object.traverse((child) => pieces.add(child))
    disposePiece(object)
  })
  scene.traverse((object) => {
    if (pieces.has(object)) return
    if (object instanceof THREE.Light || object instanceof THREE.InstancedMesh) object.dispose()
    const mesh = object as THREE.Mesh
    if (mesh.geometry) geometries.add(mesh.geometry)
    for (const material of Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : []) {
      materials.add(material)
      for (const [key, value] of Object.entries(material)) if (key !== 'envMap' && value instanceof THREE.Texture) textures.add(value)
    }
  })
  textures.forEach((texture) => texture.dispose())
  materials.forEach((material) => material.dispose())
  geometries.forEach((geometry) => geometry.dispose())
  scene.clear()
}

export function addLights(scene: THREE.Scene, shadowSize = compactRendering() ? 512 : 1024) {
  scene.add(new THREE.HemisphereLight(0xe8e0d0, 0x3a2a18, 0.9))
  const lamp = new THREE.SpotLight(0xffe8c4, 70, 80, Math.PI / 3, 1, 1.2)
  lamp.position.set(-1.5, 18, 2.5)
  lamp.castShadow = true
  lamp.shadow.mapSize.set(shadowSize, shadowSize)
  lamp.shadow.bias = -0.0004
  scene.add(lamp, lamp.target)
  const fill = new THREE.DirectionalLight(0x8fa6d8, 0.35)
  fill.position.set(8, 6, -6)
  scene.add(fill)
}

function addFloor(root: THREE.Group): RoomDims {
  const floor = new THREE.Mesh()
  floor.receiveShadow = true
  const dims = { thick: THICK, leg: LEG, halfW: HALF_W, halfD: HALF_D, floor }
  if (getSettings().environment === 'battlefield') root.add(createBattlefield(HALF_W, HALF_D))
  else furnishFloor(root, dims, CASUAL)
  return dims
}

export function boardTopMaterial(style: BoardStyle, envMap = environmentMap(), scale?: number) {
  return quiet(
    new THREE.MeshPhysicalMaterial({
      map: boardTexture(style, scale),
      roughness: 0.55,
      clearcoat: 0.15,
      clearcoatRoughness: 0.45,
      envMap,
      envMapIntensity: 0.25,
    }),
  )
}

function addBoard(root: THREE.Group) {
  if (getSettings().environment === 'battlefield') {
    const board = new THREE.Mesh(new THREE.BoxGeometry(2 * HALF_W, 0.22, 2 * HALF_D), battlefieldSurface(HALF_W, HALF_D))
    board.position.y = -0.11
    board.receiveShadow = true
    root.add(board)
    return board
  }
  const style = getSettings().boardStyle
  const top = boardTopMaterial(style)
  uploadOnce(top.map!)
  return furnishBoard(root, style, top)
}

function addCamps(root: THREE.Group) {
  const material = new THREE.MeshStandardMaterial({ color: 0x9b9275, roughness: 1 })
  const camps = new Map<THREE.Mesh, ReturnType<typeof createCampFence>>()
  const stands: Stand[] = [1, -1].map((side) => {
    const stand = new THREE.Mesh(new THREE.BoxGeometry(STAND, STAND_SLAB, STAND), material)
    stand.castShadow = true
    stand.receiveShadow = true
    stand.userData.armCollider = true
    const camp = createCampFence(side === 1 ? '先手' : '後手')
    camps.set(stand, camp)
    root.add(stand, camp.root)
    return { stand, side, legs: [] }
  })
  const placeStands = () =>
    stands.forEach(({ stand, side }) => {
      const c = standCenter(side === 1 ? Color.BLACK : Color.WHITE)
      const size = standSize()
      stand.scale.set(size.width / STAND, 0.06 / STAND_SLAB, size.depth / STAND)
      stand.position.set(c.x, CAMP_GROUND - 0.03, c.z)
      camps.get(stand)!.place(c.x, c.z, size.width, size.depth)
    })
  placeStands()
  return { stands, placeStands }
}

export function buildScene(renderer: THREE.WebGLRenderer): SceneState {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200)
  if (getSettings().environment === 'battlefield') {
    addBattlefieldLighting(scene, renderer, compactRendering())
  } else {
    addLights(scene)
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.toneMappingExposure = 0.82
  }
  const root = new THREE.Group()
  scene.add(root)
  const battlefieldFx = getSettings().environment === 'battlefield' ? createBattlefieldEffects() : undefined
  if (battlefieldFx) root.add(battlefieldFx.mesh)
  const dims = addFloor(root)
  const plain = new Set(root.children.filter((child) => !(child instanceof THREE.Light)))
  const board = addBoard(root)
  const camp = getSettings().environment === 'battlefield'
  const legs = camp ? [] : furnishLegs(root)
  const { stands, placeStands } = camp ? addCamps(root) : furnishStands(root)
  const pieces = new THREE.Group()
  const marks = new THREE.Group()
  const batches = new THREE.Group()
  root.add(pieces, marks)
  root.add(batches)
  const state: SceneState = {
    plain,
    still: (...picture) => takeStill(state, ...picture),
    room: surroundings(root, dims),
    battlefieldFx,
    renderer,
    scene,
    camera,
    views: VIEWS,
    glide: null,
    root,
    pieces,
    instances: new PieceInstances(batches, true),
    marks,
    board,
    legs,
    stands,
    placeStands,
    handMeshes: [],
    tags: [],
    tilt: 0,
    tiltTarget: 0,
    animations: [],
    check: checkLight(root, pieces),
    gleam: goldGleam(root),
    spiritFlights: [],
    drag: null,
    around: createAround(),
    flip: null,
  }
  return state
}
