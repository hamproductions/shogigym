import * as THREE from 'three'
import { BESIDE_BOARD, BOX_HALF, pieceBox } from '@/rendering/board3d/furniture/pieceBox'
import type { RoomDims } from '@/rendering/roomFloor'
import type { TileSet } from './assets'
import { liveBlocks, startRoom, waitFor, type RoomHandle } from './build'
import { cutaway } from './cutaway'
import { cardGeometry, cardMaterial, cardSheets, type Card } from './haru/blossoms'
import { bridge, buildings, islets, lantern, reeds, terrain } from './haru/land'
import { koi, petals } from './haru/life'
import { DECK, EAVE, RAIL, SEAT, SUN } from './haru/looks'
import { outside } from './haru/outside'
import { deck, fallen, mats, roof, sides } from './haru/pavilion'
import { springSky } from './haru/sky'
import { ANDON, TRAY, things } from './haru/things'
import { COARSE, FINE, type SpringTile } from './haru/tileNames'
import { TRUNKS, farRow, phlox, trees, weeping, woods } from './haru/trees'
import { pond } from './haru/water'
import { UNIT } from './kit'
import type { Block, Lighting } from './material'
import { movingShadows } from './washitsu/shadows'

const TILES: TileSet = {
  fine: FINE,
  coarse: COARSE,
  worker: () => new Worker(new URL('./haru/tiles.worker.ts', import.meta.url), { type: 'module' }),
}

const LIGHT: Lighting<SpringTile> = {
  indoor: [0xe8ecff, 0xd8b8a4],
  outdoor: [0xe8ecff, 0xb0a090],
  ambient: [0.5, 0.8],
  room: [
    [-EAVE, -1, -EAVE],
    [EAVE, 2.7, EAVE],
  ],
  corner: 0.1,
  portals: [
    { at: [RAIL, 1.0, 0], facing: [-1, 0, 0], color: 0xfff4ee, power: 3.4, spread: 0.7 },
    { at: [0, 1.0, -RAIL], facing: [0, 0, 1], color: 0xffeaf0, power: 2.6, spread: 0.7 },
    { at: [-RAIL, 1.0, 0], facing: [1, 0, 0], color: 0xf0ecff, power: 1.5, spread: 0.7 },
    { at: [0, 1.0, RAIL], facing: [0, 0, -1], color: 0xffeef0, power: 1.5, spread: 0.7 },
  ],
  lamps: [],
  sun: { toward: SUN, color: 0xfff0d8, power: 2.8, gate: [EAVE + 0.1, -20, 20, 20], eave: [EAVE + 0.05, 2.02], canopy: [5.4, 1.2, 3.4, 3.2, 1.9] },
  paper: { color: 0xffffff, glow: 1 },
  key: [0.85, 0.7, 0.05],
  blocks: [
    { at: [ANDON[0], 0.28, ANDON[1]], half: [0.14, 0.28, 0.14] },
    { at: [1.0, 0.03, -1.74], half: [0.03, 0.03, 0.09], round: 0.02 },
  ],
  bump: {
    tatami: 0.0012,
    cloth: 0.0009,
    wood: 0.0004,
    wood2: 0.0004,
    plaster: 0.0006,
    washi: 0.0003,
    shingle: 0.003,
    stone: 0.003,
  },
  sheen: { tatami: 0.3, cloth: 0.1, wood: 0.08, wood2: 0.12 },
}

const SEATED: Block[] = [
  { at: [0, 0.03, SEAT], half: [0.27, 0.035, 0.29], round: 0.03 },
  { at: [0, 0.03, -SEAT], half: [0.27, 0.035, 0.29], round: 0.03 },
  { at: [TRAY[0], 0.008, TRAY[1]], half: [0.1, 0.01, 0.1], round: 0.055 },
  { at: [-TRAY[0], 0.008, -TRAY[1]], half: [0.1, 0.01, 0.1], round: 0.055 },
  { at: [BESIDE_BOARD[0], BOX_HALF[1], BESIDE_BOARD[1]], half: BOX_HALF },
]

export function buildRoom(root: THREE.Group, dims: RoomDims): RoomHandle {
  const floorY = -dims.thick - dims.leg
  const large = dims.halfW > 8
  const height = (dims.thick + dims.leg) / UNIT
  const board: Block = { at: [0, height / 2, 0], half: [dims.halfW / UNIT, height / 2, dims.halfD / UNIT], strength: 1 }
  const lighting = { ...LIGHT, blocks: [board, ...(large ? [] : SEATED), ...LIGHT.blocks] }
  const cards: Card[] = []
  const { drawn, cancel } = cardSheets()
  drawn.catch((error: unknown) => console.warn('blossoms not drawn', error))
  waitFor(root, drawn)
  let geometry: THREE.InstancedBufferGeometry | null = null
  root.addEventListener('removed', cancel)
  const room = startRoom(
    root,
    floorY,
    lighting,
    [
      mats,
      deck,
      sides,
      roof,
      fallen,
      things,
      (kit) => pieceBox(kit, 'items', BESIDE_BOARD),
      terrain(TRUNKS),
      islets,
      lantern,
      bridge,
      reeds,
      buildings,
      ...trees(cards),
      (kit) => {
        weeping(kit, cards)
        phlox(cards)
        farRow(cards)
      },
      (kit) => woods(kit, cards),
      () => {
        geometry = cardGeometry(cards)
        cards.length = 0
      },
    ],
    ({ groups, holder, material, life }) => {
      let gone = false
      dims.floor.visible = false
      if (large && groups.items) groups.items.visible = false
      liveBlocks(root, material, lighting.blocks.length, () => movingShadows(root, floorY))
      const sky = springSky()
      const water = pond(root, holder, material.uniforms.uSoft, life)
      const drift = petals(life)
      const fish = koi(life)
      const near = outside(material, life, false)
      const mirrored = outside(material, life, true)
      const scenery = Object.entries(groups).filter(([name]) => name.startsWith('o-'))
      water.reflect(sky.mirrored, true)
      for (const [, mesh] of scenery) {
        mesh.material = near
        const twin = new THREE.Mesh(mesh.geometry, mirrored)
        twin.frustumCulled = false
        water.reflect(twin)
      }
      holder.add(water.mesh, fish.mesh, drift.mesh)
      const owned: { dispose: () => void }[] = [sky, water, drift, fish, near, mirrored, material, ...Object.values(groups).map((mesh) => mesh.geometry)]
      void drawn.then((sheet) => {
        if (gone || !geometry) return sheet.dispose()
        const materials = [cardMaterial(sheet, life, false), cardMaterial(sheet, life, true)]
        const front = new THREE.Mesh(geometry, materials[0])
        const twin = new THREE.Mesh(geometry, materials[1])
        for (const mesh of [front, twin]) mesh.frustumCulled = false
        holder.add(front)
        water.reflect(twin)
        owned.push(sheet, geometry, ...materials)
      })
      const none = new THREE.Group()
      const edge = (DECK - 0.35) * UNIT
      cutaway(
        root,
        [
          [groups.px ?? none, (p) => p.x < edge],
          [groups.nx ?? none, (p) => p.x > -edge],
          [groups.pz ?? none, (p) => p.z < edge],
          [groups.nz ?? none, (p) => p.z > -edge],
          [groups.up ?? none, (p) => p.y < floorY + 1.85 * UNIT],
        ],
        sky.mesh,
      )
      return () => {
        gone = true
        for (const item of owned) item.dispose()
        sky.mesh.removeFromParent()
        holder.removeFromParent()
      }
    },
    TILES,
  )
  return {
    dispose: () => {
      cancel()
      room.dispose()
    },
  }
}
