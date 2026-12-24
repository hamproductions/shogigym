import * as THREE from 'three'
import { CLOTH, FOLIAGE, PAPER, RECEIVER, type Look, type P3 } from '../kit'
import type { NightTile } from './tileNames'

export const A = 2.2
export const B = 2.7
export const H = 2.4
export const KAMOI = 2.0
export const POST = 0.105
export const TABLE = { w: 0.55, d: 0.4, top: 0.74, thick: 0.03 }
export const BOARD = { w: 0.176, d: 0.193, thick: 0.06 }
export const CHAIR = { z: 0.5496, seat: 0.44, size: 0.44 }
export const STEP = { x: -0.85, z: -0.675, y: 0.32 }
export const WINDOW = { x0: -1.8, x1: 1.8, pane: 0.9 }
export const DECK = 0.75
export const LAMP: P3 = [0, 1.72, 0]
export const LAMP_R = 0.2
export const POOL: P3 = [0, 1.15, 0]
export const EYE: P3 = [0, 1.475, 1.35]
export const SKY = { at: [0, 1.2, -1] as P3, r: 8.6 }
export const MOON = { turn: 8.3, angle: -10.5 }

const DEG = Math.PI / 180

export function onSky(turn: number, angle: number, inset: number): P3 {
  const dir = new THREE.Vector3(Math.sin(turn * DEG) * Math.cos(angle * DEG), Math.sin(angle * DEG), -Math.cos(turn * DEG) * Math.cos(angle * DEG))
  const from = new THREE.Vector3(...EYE).sub(new THREE.Vector3(...SKY.at))
  const b = from.dot(dir)
  const t = -b + Math.sqrt(b * b - from.lengthSq() + (SKY.r - inset) ** 2)
  return [EYE[0] + dir.x * t, EYE[1] + dir.y * t, EYE[2] + dir.z * t]
}

export const TURN = new THREE.Matrix4().makeRotationY(-Math.PI / 2)
export const turned = ([x, y, z]: P3): P3 => [-z, y, x]
export const swapped = ([x, y, z]: P3): P3 => [z, y, x]

export type NightLook = Look<NightTile>

export const LOOK = {
  floor: { tile: 'wood2', size: 0.9, tint: 0x7a563a, gloss: 0.32, flags: RECEIVER },
  dark: { tile: 'flat', size: 1, tint: 0x0b0a0a },
  table: { tile: 'oak', size: 0.62, tint: 0x8a6c50, gloss: 0.55, flags: RECEIVER },
  tableLeg: { tile: 'oak', size: 0.5, tint: 0x8a6a4c, gloss: 0.3, glow: 0.07 },
  chair: { tile: 'oak', size: 0.45, tint: 0x70583f, gloss: 0.3 },
  seat: { tile: 'cloth', size: 0.09, tint: 0x33405f, flags: CLOTH },
  plaster: { tile: 'plaster', size: 0.6, tint: 0xcabfa6 },
  post: { tile: 'wood', size: 0.4, tint: 0x4a3324, gloss: 0.15 },
  beam: { tile: 'wood', size: 0.5, tint: 0x3d2a1e, gloss: 0.1 },
  ceiling: { tile: 'wood2', size: 0.8, tint: 0x9a7a56 },
  kamachi: { tile: 'oak', size: 0.5, tint: 0x9a7048, gloss: 0.3 },
  tatami: { tile: 'tatami', size: 0.19, tint: 0xeeeacb, flags: RECEIVER },
  shojiWood: { tile: 'wood', size: 0.35, tint: 0xcfb48a, gloss: 0.08 },
  shojiPaper: { tile: 'washi', size: 0.45, tint: 0xfffaf0, flags: PAPER },
  sash: { tile: 'flat', size: 1, tint: 0x1d1b1a, gloss: 0.5 },
  deck: { tile: 'wood', size: 0.6, tint: 0x5a4a3c },
  washi: { tile: 'washi', size: 0.3, tint: 0xffd6a0, glow: 1.15 },
  bulb: { tile: 'flat', size: 1, tint: 0xffe6b8, glow: 5 },
  brass: { tile: 'flat', size: 1, tint: 0x6a5230, gloss: 0.7 },
  cord: { tile: 'flat', size: 1, tint: 0x141210 },
  tansu: { tile: 'wood2', size: 0.5, tint: 0x8c5230, gloss: 0.45 },
  iron: { tile: 'flat', size: 1, tint: 0x3c3c44, gloss: 0.75 },
  shelf: { tile: 'oak', size: 0.5, tint: 0x6a4e36, gloss: 0.25, flags: RECEIVER },
  noren: { tile: 'cloth', size: 0.08, tint: 0x34508c, glow: 0.12, flags: CLOTH },
  hall: { tile: 'plaster', size: 0.6, tint: 0xd09a5c, glow: 0.42 },
  zabuton: { tile: 'cloth', size: 0.1, tint: 0x7a2f2a, flags: CLOTH },
  fur: { tile: 'plaster', size: 0.05, tint: 0xf2ece0 },
  skin: { tile: 'flat', size: 1, tint: 0xd99a94 },
  porcelain: { tile: 'flat', size: 1, tint: 0xd9d2c2, gloss: 0.8 },
  glaze: { tile: 'flat', size: 1, tint: 0x2c4078, gloss: 0.85, glow: 0.16 },
  tea: { tile: 'flat', size: 1, tint: 0x6c7a34, gloss: 1 },
  lacquer: { tile: 'wood2', size: 0.2, tint: 0x4a2a1a, gloss: 0.6 },
  mikan: { tile: 'plaster', size: 0.1, tint: 0xf08a1c, gloss: 0.3 },
  leaf: { tile: 'flat', size: 1, tint: 0x4a6a2a, gloss: 0.3 },
  sweet: { tile: 'plaster', size: 0.08, tint: 0xf2a8b8, gloss: 0.12 },
  paper: { tile: 'washi', size: 0.2, tint: 0xe9e0cc },
  book: { tile: 'cloth', size: 0.06, tint: 0x8a8274 },
  grille: { tile: 'cloth', size: 0.03, tint: 0x9a8562, flags: CLOTH },
  blossom: { tile: 'flat', size: 1, tint: 0xf4dfe0, glow: 0.05 },
  ground: { tile: 'stone', size: 2, tint: 0x20242e },
  kawara: { tile: 'kawara', size: 0.56, tint: 0x8a94ac, gloss: 0.12 },
  roofFlat: { tile: 'stone', size: 1.5, tint: 0x5a6068 },
  house: { tile: 'plaster', size: 1.2, tint: 0xa8a69c },
  houseDark: { tile: 'wood', size: 1.2, tint: 0x4a4036 },
  lit: { tile: 'flat', size: 1, tint: 0xffb25a, glow: 3.2 },
  unlit: { tile: 'flat', size: 1, tint: 0x1a2030, gloss: 0.6 },
  moon: { tile: 'flat', size: 1, tint: 0xfff4d8, glow: 6 },
  bark: { tile: 'bark', size: 0.25, tint: 0x8a7468, glow: 0.04 },
  pine: { tile: 'flat', size: 1, tint: 0x5f8a78, glow: 0.07, flags: FOLIAGE },
  bush: { tile: 'moss', size: 0.3, tint: 0x4c6a54, flags: FOLIAGE },
  hill: { tile: 'flat', size: 1, tint: 0x141c30 },
} satisfies Record<string, NightLook>
