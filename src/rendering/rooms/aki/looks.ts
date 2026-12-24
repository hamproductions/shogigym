import * as THREE from 'three'
import { CLOTH, PAPER, RECEIVER, type Look, type P3 } from '../kit'
import type { AutumnTile } from './tileNames'

export const W = 0.88
export const MATS = 2 * W
export const TRIM = 0.1
export const LEFT = -2.9
export const RIGHT = 2.6
export const FRONT = -3.5
export const BACK = 2.64
export const H = 2.45
export const LINTEL = 1.95
export const GATE = { from: -2.55, to: 2.3, post: 1.02 }
export const ENGAWA = 0.95
export const EDGE = FRONT - 0.06 - ENGAWA
export const EAVE = { z: -5.05, y: 2.02 }
export const GROUND = -0.42
export const SEAT = 0.6845
export const HEARTH = { x: -1.3286, z: -2.468, half: 0.5314, rim: 0.12 }

const DEG = Math.PI / 180
const from = (turn: number, up: number): P3 => [Math.sin(turn * DEG) * Math.cos(up * DEG), Math.sin(up * DEG), -Math.cos(turn * DEG) * Math.cos(up * DEG)]
export const SUN = { turn: 7.3, disc: 0.8 }
export const DISC = from(SUN.turn, SUN.disc)
export const SUNWARD = from(SUN.turn, 13)
export const TURN = new THREE.Matrix4().makeRotationY(-Math.PI / 2)
export const turned = ([x, y, z]: P3): P3 => [-z, y, x]
export const swapped = ([x, y, z]: P3): P3 => [z, y, x]

export type AutumnLook = Look<AutumnTile>

export const LOOK = {
  tatami: { tile: 'tatami', size: 0.19, tint: 0xfffaec, flags: RECEIVER },
  heri: { tile: 'cloth', size: 0.12, tint: 0x2c211c, gloss: 0.04 },
  boards: { tile: 'wood2', size: 0.75, tint: 0x54402e, gloss: 0.75, flags: RECEIVER },
  trim: { tile: 'wood', size: 0.5, tint: 0x3f2c20, gloss: 0.6 },
  soot: { tile: 'wood', size: 0.45, tint: 0x35271f, gloss: 0.34 },
  sootDark: { tile: 'wood2', size: 0.7, tint: 0x2b1b13, gloss: 0.2 },
  bamboo: { tile: 'wood', size: 0.25, tint: 0x5b3a20, gloss: 0.4 },
  bambooPale: { tile: 'wood', size: 0.2, tint: 0xa8965a, gloss: 0.3 },
  engawa: { tile: 'wood', size: 0.7, tint: 0x86684c, gloss: 0.6, flags: RECEIVER },
  clay: { tile: 'clay', size: 0.7, tint: 0xb9a283 },
  clayDark: { tile: 'clay', size: 0.7, tint: 0x7a5a3a },
  rope: { tile: 'straw', size: 0.16, tint: 0xb89a62 },
  enza: { tile: 'straw', size: 0.2, tint: 0xe4c88c, flags: RECEIVER },
  thatch: { tile: 'thatch', size: 0.5, tint: 0x9a7c52 },
  roof: { tile: 'thatch', size: 0.5, tint: 0xa8875a, glow: 0.06 },
  beam: { tile: 'wood', size: 0.45, tint: 0x5a4030, gloss: 0.34, glow: 0.2 },
  gable: { tile: 'clay', size: 0.7, tint: 0x9a6a3a, glow: 0.36 },
  door: { tile: 'wood', size: 0.4, tint: 0x5e3f2a, gloss: 0.4, glow: 0.16 },
  doorFrame: { tile: 'wood', size: 0.45, tint: 0x4c3426, gloss: 0.34, glow: 0.14 },
  ash: { tile: 'clay', size: 0.3, tint: 0xc9c0b4, flags: RECEIVER },
  char: { tile: 'bark', size: 0.12, tint: 0x3a2f2a },
  coal: { tile: 'bark', size: 0.06, tint: 0xff5a18, glow: 2.6 },
  logs: { tile: 'bark', size: 0.16, tint: 0x8a6a4c },
  iron: { tile: 'clay', size: 0.12, tint: 0x302c2b, gloss: 0.6 },
  zabuton: { tile: 'cloth', size: 0.1, tint: 0x6d9488, flags: CLOTH },
  piping: { tile: 'cloth', size: 0.03, tint: 0x3c5a4e, flags: CLOTH },
  chest: { tile: 'wood2', size: 0.5, tint: 0x6c4a34, gloss: 0.6 },
  chestDark: { tile: 'wood', size: 0.4, tint: 0x422c20, gloss: 0.5 },
  washi: { tile: 'washi', size: 0.3, tint: 0xffc98a, glow: 1.3 },
  shojiWood: { tile: 'wood', size: 0.35, tint: 0x8a6440, gloss: 0.15 },
  shojiPaper: { tile: 'washi', size: 0.45, tint: 0xfff0d8, flags: PAPER },
  persimmon: { tile: 'clay', size: 0.12, tint: 0xee7a24, gloss: 0.35, glow: 0.6 },
  persimmonDark: { tile: 'clay', size: 0.12, tint: 0xc4541c, gloss: 0.3, glow: 0.45 },
  calyx: { tile: 'flat', size: 1, tint: 0x86703e },
  cord: { tile: 'flat', size: 1, tint: 0x8a744a },
  basket: { tile: 'straw', size: 0.09, tint: 0xa87a44 },
  chestnut: { tile: 'wood', size: 0.1, tint: 0x6a2c14, gloss: 0.7 },
  cup: { tile: 'clay', size: 0.12, tint: 0xc9a47a, gloss: 0.25, glow: 0.1 },
  tea: { tile: 'flat', size: 1, tint: 0x8a7a30, gloss: 1 },
  tray: { tile: 'wood2', size: 0.3, tint: 0x52301f, gloss: 0.65 },
  ground: { tile: 'leaves', size: 0.95, tint: 0xfff2e2, flags: RECEIVER },
  stone: { tile: 'stone', size: 0.55, tint: 0xa8a49c, flags: RECEIVER },
  water: { tile: 'flat', size: 1, tint: 0x3a2f22, gloss: 1 },
  bark: { tile: 'bark', size: 0.3, tint: 0x7a6658 },
  thicket: { tile: 'leaves', size: 0.5, tint: 0x5a2418 },
  dark: { tile: 'flat', size: 1, tint: 0x0c0806 },
} satisfies Record<string, AutumnLook>
