import { CLOTH, FOLIAGE, RECEIVER, SWAY, type Look, type P3 } from '../kit'
import type { SpringTile } from './tileNames'

export const W = 0.88
export const MATS = 2 * W
export const DECK = 2.28
export const RAIL = 2.12
export const EAVE = 2.86
export const BEAM = 2.02
export const WATER = -0.46
export const SEAT = 0.6845
export const INNER = 1.3
export const CARPET = 32
export const SUN: P3 = [0.76, 0.6, 0.25]

export type SpringLook = Look<SpringTile>

export const LOOK = {
  tatami: { tile: 'tatami', size: 0.19, tint: 0xfbfde8, flags: RECEIVER },
  heri: { tile: 'cloth', size: 0.12, tint: 0x3a4062, gloss: 0.04, flags: RECEIVER },
  hinoki: { tile: 'wood', size: 0.5, tint: 0xf0d4a8, gloss: 0.12 },
  deck: { tile: 'wood2', size: 0.7, tint: 0xd9b88c, gloss: 0.3, flags: RECEIVER },
  beam: { tile: 'wood', size: 0.5, tint: 0xd9b384, gloss: 0.08 },
  board: { tile: 'wood2', size: 0.8, tint: 0xd8b488 },
  shingle: { tile: 'shingle', size: 0.9, tint: 0x9a8270 },
  shingleEdge: { tile: 'wood', size: 0.25, tint: 0x8a6c52 },
  dark: { tile: 'flat', size: 1, tint: 0x2a221c },
  bronze: { tile: 'flat', size: 1, tint: 0x5c7a68, gloss: 0.45 },
  gold: { tile: 'flat', size: 1, tint: 0xb08a3c, gloss: 0.8 },
  cushion: { tile: 'cloth', size: 0.1, tint: 0x5b4a86, flags: CLOTH },
  piping: { tile: 'cloth', size: 0.03, tint: 0x46386a, flags: CLOTH },
  tassel: { tile: 'flat', size: 1, tint: 0xe9dcc0 },
  lacquer: { tile: 'flat', size: 1, tint: 0x1a120d, gloss: 0.95 },
  lacquerRed: { tile: 'flat', size: 1, tint: 0x9a2a1c, gloss: 0.85 },
  porcelain: { tile: 'flat', size: 1, tint: 0xf0e8dc, gloss: 0.8 },
  celadon: { tile: 'flat', size: 1, tint: 0xa4c4b0, gloss: 0.85 },
  tea: { tile: 'flat', size: 1, tint: 0x93a03a, gloss: 1 },
  dangoRose: { tile: 'plaster', size: 0.09, tint: 0xf3a3b6, gloss: 0.25 },
  dangoWhite: { tile: 'plaster', size: 0.09, tint: 0xfaf3e6, gloss: 0.25 },
  dangoGreen: { tile: 'plaster', size: 0.09, tint: 0xa6bd68, gloss: 0.25 },
  bamboo: { tile: 'wood', size: 0.2, tint: 0xd9bf82, gloss: 0.3 },
  parasol: { tile: 'washi', size: 0.2, tint: 0xc23a34, gloss: 0.12 },
  parasolBand: { tile: 'washi', size: 0.2, tint: 0xf6ead8, gloss: 0.1 },
  washi: { tile: 'washi', size: 0.3, tint: 0xfbf3e2, glow: 0.12 },
  andonWood: { tile: 'wood', size: 0.3, tint: 0x5a3a26, gloss: 0.4 },
  strip: { tile: 'washi', size: 0.2, tint: 0xfbe0e2, flags: SWAY },
  petal: { tile: 'flat', size: 1, tint: 0xffd9e2, glow: 0.35, flags: FOLIAGE },
  soil: { tile: 'grass', size: 1.5, tint: 0xe6f0a8, flags: CARPET },
  bed: { tile: 'stone', size: 2.6, tint: 0x4c5a40 },
  rock: { tile: 'stone', size: 0.55, tint: 0x9a978c },
  granite: { tile: 'stone', size: 0.35, tint: 0xb9b5a8 },
  twig: { tile: 'flat', size: 1, tint: 0x8c8054 },
  bark: { tile: 'bark', size: 0.3, tint: 0x7d6456 },
  vermilion: { tile: 'wood', size: 0.6, tint: 0xd2422a },
  bridgeDeck: { tile: 'wood2', size: 0.6, tint: 0xb98a62 },
  reed: { tile: 'flat', size: 1, tint: 0x7da04a, flags: FOLIAGE | SWAY },
  iris: { tile: 'flat', size: 1, tint: 0x6a5ac0, flags: FOLIAGE | SWAY },
  pagoda: { tile: 'flat', size: 1, tint: 0xa83e2a },
  roof: { tile: 'shingle', size: 1.4, tint: 0x77706a },
  wall: { tile: 'flat', size: 1, tint: 0xf2ead8 },
  timber: { tile: 'wood', size: 0.5, tint: 0x6a4a34 },
} satisfies Record<string, SpringLook>
