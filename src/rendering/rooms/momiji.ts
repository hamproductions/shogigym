import * as THREE from 'three'
import { BESIDE_BOARD, BOX_HALF, pieceBox } from '@/rendering/board3d/furniture/pieceBox'
import type { RoomDims } from '@/rendering/roomFloor'
import { compactWhenShown } from './aki/compact'
import { extras } from './aki/extras'
import { fire } from './aki/fire'
import { foliage } from './aki/foliage'
import { garden } from './aki/garden'
import { polish } from './aki/gloss'
import { FIRE, KETTLE, hearth } from './aki/hearth'
import { eaves, floor, opening, roof, veranda, walls } from './aki/house'
import { BACK, EAVE, FRONT, GATE, GROUND, H, HEARTH, LEFT, LINTEL, RIGHT, SEAT, SUNWARD, TURN, swapped, turned } from './aki/looks'
import { shafts } from './aki/shafts'
import { sky } from './aki/sky'
import { ANDON, furniture, props } from './aki/things'
import { COARSE, FINE, type AutumnTile } from './aki/tileNames'
import type { TileSet } from './assets'
import { eachRender, liveBlocks, startRoom, waitFor, type RoomHandle } from './build'
import { cutaway } from './cutaway'
import { UNIT, type Kit, type P3 } from './kit'
import type { Block, Lighting } from './material'
import { movingShadows } from './washitsu/shadows'

const TILES: TileSet = {
  fine: FINE,
  coarse: COARSE,
  worker: () => new Worker(new URL('./aki/tiles.worker.ts', import.meta.url), { type: 'module' }),
}

const block = (at: P3, half: P3, more: Partial<Block> = {}): Block => ({ at: turned(at), half: swapped(half), ...more })
const window = (x: number, power: number) => ({ at: turned([x, 0.95, FRONT + 0.06]), facing: [-1, 0, 0] as P3, color: 0xffdcb6, power, spread: 0.7 })

const LIGHT: Lighting<AutumnTile> = {
  indoor: [0xa89c98, 0x8a6c50],
  outdoor: [0xe2d6dc, 0x3c2618],
  ambient: [0.25, 0.5],
  room: [
    [-BACK, 0, LEFT],
    [-FRONT, H + 1.9, RIGHT],
  ],
  corner: 0.6,
  portals: [window(-1.7, 1.7), window(-0.2, 1.9), window(1.6, 1.5)],
  lamps: [
    { at: turned([FIRE[0], FIRE[1] + 0.17, FIRE[2]]), color: 0xff944a, power: 0.6, size: 0.05 },
    { at: turned([FIRE[0] + 0.3, 1.45, FIRE[2] + 0.5]), color: 0xffa866, power: 0.95, size: 0.45 },
    { at: turned([ANDON[0] - 0.05, ANDON[1], ANDON[2] - 0.22]), color: 0xffb060, power: 0.2, size: 0.06 },
  ],
  sun: {
    toward: turned(SUNWARD),
    color: 0xffbc78,
    power: 5.8,
    gate: [-FRONT - 0.02, GATE.from, GATE.to, LINTEL],
    eave: [-EAVE.z, EAVE.y - 0.05],
    canopy: [7.2, 0.6, 1.5, 3.4, 1.7],
  },
  paper: { color: 0xffcf96, glow: 1.0 },
  key: turned(SUNWARD),
  haze: { color: 0xe89a58, density: 0.018 },
  blocks: [
    block([HEARTH.x, 0.0, HEARTH.z - HEARTH.half], [HEARTH.half, 0.028, 0.06], { strength: 0.6 }),
    block([HEARTH.x, 0.0, HEARTH.z + HEARTH.half], [HEARTH.half, 0.028, 0.06], { strength: 0.6 }),
    block([KETTLE[0], KETTLE[1] + 0.08, KETTLE[2]], [0.06, 0.06, 0.06], { round: 0.05, strength: 0.7 }),
    block([1.36, 0.06, -2.3], [0.1, 0.06, 0.1], { round: 0.05 }),
    block([HEARTH.x - HEARTH.half - 0.36, 0.015, HEARTH.z + 0.05], [0.17, 0.015, 0.17], { round: 0.06 }),
    block([HEARTH.x + HEARTH.half + 0.36, 0.015, HEARTH.z - 0.12], [0.17, 0.015, 0.17], { round: 0.06 }),
    block([1.72, GROUND + 0.18, -5.95], [0.2, 0.18, 0.2], { round: 0.08 }),
    block([0.12, GROUND + 0.1, -4.8], [0.36, 0.1, 0.15], { round: 0.05 }),
  ],
  bump: {
    tatami: 0.0012,
    cloth: 0.0009,
    wood: 0.00035,
    wood2: 0.0005,
    clay: 0.0003,
    washi: 0.0003,
    straw: 0.004,
    leaves: 0.008,
    stone: 0.003,
    thatch: 0.01,
    bark: 0.014,
  },
  sheen: { tatami: 0.3, cloth: 0.1, wood: 0.1, wood2: 0.1, straw: 0.15 },
}

const SEATED: Block[] = [
  block([0, 0.03, SEAT], [0.27, 0.035, 0.29], { round: 0.03 }),
  block([0, 0.03, -SEAT], [0.27, 0.035, 0.29], { round: 0.03 }),
  block([0.546, 0.008, 0.544], [0.1, 0.01, 0.1], { round: 0.05 }),
  block([-0.546, 0.008, -0.544], [0.1, 0.01, 0.1], { round: 0.05 }),
  block([BESIDE_BOARD[0], BOX_HALF[1], BESIDE_BOARD[1]], BOX_HALF),
]

const beside = (kit: Kit) => pieceBox(kit, 'items', BESIDE_BOARD)
const inside = (steps: ((kit: Kit) => void)[]) => steps.map((step) => (kit: Kit) => kit.within(TURN, () => step(kit)))

export function buildRoom(root: THREE.Group, dims: RoomDims, onReady?: () => void): RoomHandle {
  const floorY = -dims.thick - dims.leg
  const large = dims.halfW > 8
  const height = (dims.thick + dims.leg) / UNIT
  const board = block([0, height / 2, 0], [dims.halfW / UNIT, height / 2, dims.halfD / UNIT], { strength: 1 })
  const lighting = { ...LIGHT, blocks: [board, ...(large ? [] : SEATED), ...LIGHT.blocks] }
  const drawn = extras()
  waitFor(root, drawn.complete)
  const leaves = foliage()
  const handle = startRoom(
    root,
    floorY,
    lighting,
    inside([...floor, ...hearth, ...props, beside, veranda, opening, eaves, ...walls, ...furniture, ...roof, ...garden, ...leaves.steps]),
    ({ groups, holder, material, life }) => {
      holder.rotation.y = Math.PI / 2
      const shown = dims.floor.visible
      dims.floor.visible = false
      if (large && groups.items) groups.items.visible = false
      polish(material)
      compactWhenShown(Object.values(groups))
      liveBlocks(root, material, lighting.blocks.length, () =>
        movingShadows(root, floorY).map(({ at, half, ...more }) => ({ at: turned(at), half: swapped(half), ...more })),
      )
      const flames = fire(life)
      const rays = shafts(material.uniforms.uSoft.value as THREE.Texture, life)
      const crowns = leaves.mesh(drawn.twigs, life, material.uniforms.uHaze.value as THREE.Vector4)
      groups.garden.addEventListener('added', () => holder.add(crowns))
      groups.nz.addEventListener('added', () => holder.add(flames.mesh, rays))
      groups.nx.addEventListener('added', drawn.reveal)
      const lamps = (material.uniforms.uLampColor.value as THREE.Color[]).slice(0, 2)
      const steady = lamps.map((lamp) => lamp.clone())
      eachRender(root, () => {
        const breath = flames.flicker()
        lamps.forEach((lamp, k) => lamp.copy(steady[k]).multiplyScalar(breath))
      })
      const none = new THREE.Group()
      const far = sky(drawn.view)
      const metres = (x: number) => x * UNIT
      cutaway(
        root,
        [
          [groups.nz ?? none, (p) => p.z > metres(FRONT + 0.25)],
          [groups.pz ?? none, (p) => p.z < metres(BACK - 0.55)],
          [groups.nx ?? none, (p) => p.x > metres(LEFT + 0.25)],
          [groups.px ?? none, (p) => p.x < metres(RIGHT - 0.25)],
          [groups.up ?? none, (p) => p.y < floorY + metres(H - 0.2)],
        ],
        far,
      )
      onReady?.()
      return () => (dims.floor.visible = shown)
    },
    TILES,
    { tint: 0xffd09c, power: 0.84 },
  )
  const dispose = () => {
    handle.dispose()
    drawn.dispose()
  }
  root.addEventListener('removed', dispose)
  return { dispose }
}
