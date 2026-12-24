import * as THREE from 'three'
import { BOX_HALF, ON_TABLE } from '@/rendering/board3d/furniture/pieceBox'
import type { RoomDims } from '@/rendering/roomFloor'
import type { TileSet } from './assets'
import { eachRender, liveBlocks, startRoom, type RoomHandle } from './build'
import { clearOfBoard, cutaway } from './cutaway'
import { UNIT, type Kit, type P3 } from './kit'
import type { Block, Lighting } from './material'
import { movingShadows } from './washitsu/shadows'
import { ceiling, doorway, floor, step, walls, windowWall } from './yoru/arch'
import { A, B, BOARD, CHAIR, H, LAMP, LAMP_R, POOL, STEP, TABLE, TURN, swapped, turned } from './yoru/looks'
import { picture } from './yoru/picture'
import { ANDON, CAT, SHELF, TANSU, andon, cat, shelfWall, tansu } from './yoru/props'
import { backdrop, beyond } from './yoru/sky'
import { steam } from './yoru/steam'
import { CUP, THINGS, chairs, pendant, table, tableThings } from './yoru/table'
import { COARSE, FINE, type NightTile } from './yoru/tileNames'
import { town } from './yoru/town'

const TILES: TileSet = {
  fine: FINE,
  coarse: COARSE,
  worker: () => new Worker(new URL('./yoru/tiles.worker.ts', import.meta.url), { type: 'module' }),
}

const block = (at: P3, half: P3, more: Partial<Block> = {}): Block => ({ at: turned(at), half: swapped(half), ...more })

const LIGHT: Lighting<NightTile> = {
  indoor: [0xb09a84, 0x80603f],
  outdoor: [0x5a78c8, 0x1c2848],
  ambient: [0.14, 0.6],
  room: [
    [-B, 0, -A],
    [B, H, A],
  ],
  corner: 0.6,
  portals: [{ at: turned([0.4, 1.0, -B + 0.1]), facing: [-1, 0, 0], color: 0x7090e0, power: 0.8, spread: 0.6 }],
  lamps: [
    { at: turned(LAMP), color: 0xffe2c4, power: 0.8, size: 0.2 },
    { at: turned(ANDON), color: 0xffc890, power: 0.22, size: 0.12 },
    { at: turned(POOL), color: 0xffdcb4, power: 0.5, size: 0.08 },
  ],
  lampShade: { at: [0, 0], half: [TABLE.d, TABLE.w], y: TABLE.top - TABLE.thick },
  sun: { toward: [1, 0.3, 0], color: 0, power: 0, gate: [B + 0.02, -100, 100, 100], eave: [B + 0.3, 100], canopy: [0, 0, 0, 1, 0] },
  paper: { color: 0x4a64a8, glow: 0.35 },
  key: [0.25, 1, 0.1],
  keyAt: turned(POOL),
  blocks: [
    block([0, TABLE.top + BOARD.thick / 2, 0], [BOARD.w, BOARD.thick / 2, BOARD.d], { strength: 1 }),
    ...THINGS.cups.map(([x, z]) => block([x, TABLE.top + 0.035, z], [0.028, 0.04, 0.028], { round: 0.026 })),
    block([THINGS.bowl[0], TABLE.top + 0.03, THINGS.bowl[1]], [0.05, 0.035, 0.05], { round: 0.045 }),
    block([THINGS.plate[0], TABLE.top + 0.006, THINGS.plate[1]], [0.07, 0.008, 0.045], { round: 0.006 }),
    block([ON_TABLE[0], TABLE.top + BOX_HALF[1], ON_TABLE[1]], BOX_HALF),
    block([0, CHAIR.seat / 2, CHAIR.z], [0.2, CHAIR.seat / 2, 0.2], { strength: 0.55 }),
    block([0, CHAIR.seat / 2, -CHAIR.z], [0.2, CHAIR.seat / 2, 0.2], { strength: 0.55 }),
    block([(STEP.x - A) / 2, STEP.y / 2, (STEP.z - B) / 2], [(STEP.x + A) / 2, STEP.y / 2, (STEP.z + B) / 2]),
    block([(TANSU.x + A) / 2, TANSU.y / 2, (TANSU.z0 + TANSU.z1) / 2], [(A - TANSU.x) / 2, TANSU.y / 2, (TANSU.z1 - TANSU.z0) / 2]),
    block([CAT[0], CAT[1] + 0.04, CAT[2]], [0.24, 0.04, 0.24], { round: 0.03 }),
    block([ANDON[0], STEP.y + 0.2, ANDON[2]], [0.11, 0.2, 0.11], { strength: 0.5 }),
    block([-A + SHELF.deep / 2, SHELF.y / 2, (SHELF.z0 + SHELF.z1) / 2], [SHELF.deep / 2, SHELF.y / 2, (SHELF.z1 - SHELF.z0) / 2]),
  ],
  bump: {
    tatami: 0.0012,
    cloth: 0.0009,
    wood: 0.0004,
    wood2: 0.0004,
    oak: 0.00025,
    plaster: 0.0008,
    washi: 0.0003,
    moss: 0.012,
    stone: 0.003,
    kawara: 0.004,
    bark: 0.006,
  },
  sheen: { tatami: 0.3, cloth: 0.1, wood: 0.1, wood2: 0.1, oak: 0.14 },
}

const PARTS = [floor, step, walls, windowWall, doorway, ceiling, table, chairs, tableThings, pendant, tansu, andon, cat]

export function buildRoom(root: THREE.Group, dims: RoomDims): RoomHandle {
  const floorY = -dims.thick - TABLE.top * UNIT
  const a = A * UNIT
  const b = B * UNIT
  const ceil = floorY + H * UNIT
  let frame: ReturnType<typeof shelfWall> | null = null
  let sky: THREE.Mesh | null = null
  let print: THREE.Mesh | null = null
  const shelf = (kit: Kit) => {
    frame = shelfWall(kit)
  }
  return startRoom(
    root,
    floorY,
    LIGHT,
    [
      ...[...PARTS, shelf, ...town()].map((part) => (kit: Kit) => kit.within(TURN, () => part(kit))),
      ...backdrop((mesh) => {
        sky = mesh
      }),
      () => {
        if (frame) print = picture(frame.at, frame.wide, frame.tall)
      },
    ],
    ({ groups, holder, material, life }) => {
      holder.rotation.y = Math.PI / 2
      const hidden = [dims.floor, root.getObjectByName('casual-table')].filter((object): object is THREE.Object3D => !!object?.visible)
      for (const object of hidden) object.visible = false
      liveBlocks(root, material, LIGHT.blocks.length, () =>
        movingShadows(root, floorY).map(({ at, half, ...rest }) => ({ at: turned(at), half: swapped(half), ...rest })),
      )
      const vapour = steam(
        THINGS.cups.map(([x, z]) => [x, TABLE.top + CUP - 0.012, z]),
        life,
      )
      holder.add(vapour)
      if (sky) holder.add(sky)
      if (print) (groups.nx ?? holder).add(print)
      const sleeper = groups.cat
      const pivot = new THREE.Vector3(...turned([CAT[0], CAT[1] + 0.07, CAT[2]])).multiplyScalar(UNIT)
      if (sleeper)
        eachRender(root, () => {
          const breath = Math.sin(life.value * 1.1)
          sleeper.scale.set(1 + 0.006 * breath, 1 + 0.022 * breath, 1 + 0.006 * breath)
          sleeper.position.copy(pivot).multiply(sleeper.scale).sub(pivot).negate()
        })
      const none = new THREE.Group()
      const far = beyond()
      cutaway(
        root,
        [
          [groups.px ?? none, (p) => p.x < a - 0.5 * UNIT],
          [groups.nx ?? none, (p) => p.x > -a + 0.35 * UNIT],
          [groups.pz ?? none, (p) => p.z < b - 2],
          [groups.nz ?? none, (p) => p.z > -b + 2],
          [groups.up ?? none, (p) => p.y < ceil - 5],
          [groups.far ?? none, (p) => p.y < ceil + 20],
          [groups.lamp ?? none, clearOfBoard(new THREE.Vector3(0, floorY + LAMP[1] * UNIT, 0), LAMP_R * UNIT)],
        ],
        far,
      )
      return () => {
        for (const object of hidden) object.visible = true
      }
    },
    TILES,
  )
}
