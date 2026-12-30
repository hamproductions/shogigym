import * as THREE from 'three'
import { BESIDE_BOARD, BOX_HALF } from '@/rendering/board3d/furniture/pieceBox'
import type { RoomDims } from '@/rendering/roomFloor'
import { skyTexture } from './assets'
import { liveBlocks, startRoom, type RoomHandle } from './build'
import { cutaway, skyDome, skyView } from './cutaway'
import { UNIT } from './kit'
import type { Block, Lighting } from './material'
import { scroll as hangScroll } from './washitsu/alcoveThings'
import { alcove, ceiling, floor, walls } from './washitsu/arch'
import { garden } from './washitsu/garden'
import { A, B, GROUND, H, SEAT } from './washitsu/looks'
import { props } from './washitsu/props'
import { scrollText } from './washitsu/scroll'
import { movingShadows } from './washitsu/shadows'

const LIGHT: Lighting = {
  indoor: [0xe2eaf8, 0xb8a47e],
  outdoor: [0xe4edff, 0x98a37c],
  ambient: [0.15, 0.8],
  room: [
    [-A, 0, -B],
    [A, H, B],
  ],
  corner: 0.72,
  portals: [
    { at: [A - 0.04, 0.8, -1.76], facing: [-1, 0, 0], color: 0xf1f5ff, power: 3.3, spread: 0.42 },
    { at: [A - 0.04, 0.8, 0.3], facing: [-1, 0, 0], color: 0xf1f5ff, power: 2.9, spread: 0.42 },
    { at: [A - 0.04, 0.8, 1.76], facing: [-1, 0, 0], color: 0xf1f5ff, power: 3.3, spread: 0.42 },
    { at: [A + 0.1, 1.0, -0.56], facing: [-1, 0, 0], color: 0xdcebff, power: 2.6, spread: 0.3 },
  ],
  lamps: [{ at: [1.05, 0.1, -0.58], color: 0xffd09a, power: 0.5, size: 0.3 }],
  sun: {
    toward: [0.806, 0.588, 0.07],
    color: 0xffdca6,
    power: 3.9,
    gate: [A - 0.02, -0.8, -0.3, 1.74],
    eave: [A + 1.65, 2.2],
    canopy: [4.6, -0.5, 2.0, 2.0, 1.25],
  },
  paper: { color: 0xfff6e6, glow: 1.5 },
  key: [0.85, 0.5, 0.05],
  haze: { color: 0xfff0dc, density: 0.006 },
  blocks: [
    { at: [4.5, GROUND + 0.6, -3.3], half: [0.2, 0.6, 0.2] },
    { at: [3.35, GROUND + 0.15, -2.25], half: [0.28, 0.15, 0.26] },
    { at: [5.0, GROUND + 0.5, -0.6], half: [0.06, 0.5, 0.06] },
  ],
  bump: {
    tatami: 0.0012,
    cloth: 0.0009,
    wood: 0.0004,
    wood2: 0.0004,
    plaster: 0.0008,
    washi: 0.0003,
    fusuma: 0.0003,
    moss: 0.012,
    stone: 0.003,
    fence: 0.02,
    bark: 0.006,
  },
  sheen: { tatami: 0.3, cloth: 0.1, wood: 0.08, wood2: 0.08 },
}

const SEATED: Block[] = [
  { at: [0, 0.03, SEAT], half: [0.27, 0.035, 0.29], round: 0.03 },
  { at: [0, 0.03, -SEAT], half: [0.27, 0.035, 0.29], round: 0.03 },
  { at: [-0.475, 0.15, 0.72], half: [0.06, 0.15, 0.22] },
  { at: [0.475, 0.15, -0.72], half: [0.06, 0.15, 0.22] },
  { at: [0.546, 0.008, 0.544], half: [0.1, 0.01, 0.1], round: 0.055 },
  { at: [-0.546, 0.008, -0.544], half: [0.1, 0.01, 0.1], round: 0.055 },
  { at: [-0.6, 0.08, 0], half: [0.15, 0.08, 0.1] },
  { at: [BESIDE_BOARD[0], BOX_HALF[1], BESIDE_BOARD[1]], half: BOX_HALF },
]

export function buildRoom(root: THREE.Group, dims: RoomDims, onReady?: () => void): RoomHandle {
  const floorY = -dims.thick - dims.leg
  const large = dims.halfW > 8
  const height = (dims.thick + dims.leg) / UNIT
  const board: Block = { at: [0, height / 2, 0], half: [dims.halfW / UNIT, height / 2, dims.halfD / UNIT], strength: 1 }
  const lighting = { ...LIGHT, blocks: [board, ...(large ? [] : SEATED), ...LIGHT.blocks] }
  const a = A * UNIT
  const b = B * UNIT
  const ceil = floorY + H * UNIT
  let scroll: ReturnType<typeof hangScroll> | null = null
  return startRoom(
    root,
    floorY,
    lighting,
    [
      floor,
      ...walls,
      ceiling,
      alcove,
      ...props,
      (kit) => {
        scroll = hangScroll(kit)
      },
      ...garden,
    ],
    ({ groups, material }) => {
      dims.floor.visible = false
      if (large && groups.items) groups.items.visible = false
      liveBlocks(root, material, lighting.blocks.length, () => movingShadows(root, floorY))
      const sky = skyDome(skyTexture('traditional'), 0)
      sky.add(skyView(skyTexture('traditional', 'sky-view.webp', false), 75.4, 45, 15.1))
      if (scroll && groups.nz) groups.nz.add(scrollText(scroll))
      const none = new THREE.Group()
      cutaway(
        root,
        [
          [groups.px ?? none, (p) => p.x < a - 2],
          [groups.nx ?? none, (p) => p.x > -a + 2],
          [groups.pz ?? none, (p) => p.z < b - 2],
          [groups.nz ?? none, (p) => p.z > -b + 2],
          [groups.up ?? none, (p) => p.y < ceil - 1],
        ],
        sky,
      )
      onReady?.()
    },
  )
}
