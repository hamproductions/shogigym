import { CLOTH, FOLIAGE, PAPER, RECEIVER, SWAY, type Look } from '../kit'

export const W = 0.88
export const A = 2 * W
export const B = 3 * W
export const H = 2.4
export const KAMOI = 1.76
export const POST = 0.105
export const TOKO = 0.76
export const ENGAWA = 0.95
export const EDGE = A + 0.06 + ENGAWA
export const GROUND = -0.42
export const FENCE = 6.6
export const SEAT = 0.6845

export const LOOK = {
  tatami: { tile: 'tatami', size: 0.19, tint: 0xfffdf4, flags: RECEIVER },
  heri: { tile: 'cloth', size: 0.12, tint: 0x282c44, gloss: 0.04 },
  hinoki: { tile: 'wood', size: 0.5, tint: 0xecd0a4, gloss: 0.12 },
  hinokiDark: { tile: 'wood', size: 0.5, tint: 0xa87c52, gloss: 0.18 },
  shojiWood: { tile: 'wood', size: 0.35, tint: 0xf0d9b0, gloss: 0.08 },
  sugi: { tile: 'wood2', size: 0.8, tint: 0xd8b88c },
  keyaki: { tile: 'wood2', size: 0.55, tint: 0x8a5836, gloss: 0.5 },
  log: { tile: 'wood', size: 0.3, tint: 0xbe8e60, gloss: 0.35 },
  engawa: { tile: 'wood', size: 0.7, tint: 0xb48658, gloss: 0.55, flags: RECEIVER },
  lacquer: { tile: 'flat', size: 1, tint: 0x1a120d, gloss: 0.95 },
  lacquerRed: { tile: 'flat', size: 1, tint: 0x8e2a1c, gloss: 0.85 },
  plaster: { tile: 'plaster', size: 0.6, tint: 0xdcd2b8 },
  plasterToko: { tile: 'plaster', size: 0.6, tint: 0xcdbfa0 },
  shojiPaper: { tile: 'washi', size: 0.45, tint: 0xfffaf0, flags: PAPER },
  fusuma: { tile: 'fusuma', size: 1.76, tint: 0xf2ead6 },
  fusumaGold: { tile: 'washi', size: 0.35, tint: 0xdcc898, gloss: 0.15 },
  brass: { tile: 'flat', size: 1, tint: 0x8a6a32, gloss: 0.8 },
  bronze: { tile: 'stone', size: 0.08, tint: 0x5a4630, gloss: 0.6 },
  zabuton: { tile: 'cloth', size: 0.1, tint: 0x2a3254, flags: CLOTH },
  piping: { tile: 'cloth', size: 0.03, tint: 0x232a48, flags: CLOTH },
  tassel: { tile: 'flat', size: 1, tint: 0xc9a24a },
  kyosoku: { tile: 'cloth', size: 0.06, tint: 0x4c2a44, flags: CLOTH },
  kyosokuWood: { tile: 'wood', size: 0.25, tint: 0x6a4226, gloss: 0.5 },
  iron: { tile: 'stone', size: 0.05, tint: 0x33343a, gloss: 0.45 },
  porcelain: { tile: 'flat', size: 1, tint: 0xe4daca, gloss: 0.8 },
  celadon: { tile: 'flat', size: 1, tint: 0x8fb09c, gloss: 0.85 },
  tea: { tile: 'flat', size: 1, tint: 0x8a9438, gloss: 1 },
  scrollCloth: { tile: 'cloth', size: 0.05, tint: 0x4a3c58, flags: CLOTH },
  scrollPaper: { tile: 'washi', size: 0.3, tint: 0xf4ecd8 },
  camellia: { tile: 'flat', size: 1, tint: 0xb3242c },
  camelliaLeaf: { tile: 'flat', size: 1, tint: 0x2f5a2a, gloss: 0.5 },
  bamboo: { tile: 'wood', size: 0.2, tint: 0xcdb070, gloss: 0.3 },
  bambooDark: { tile: 'wood', size: 0.3, tint: 0x7a6440 },
  clock: { tile: 'flat', size: 1, tint: 0x2a2623, gloss: 0.4 },
  clockFace: { tile: 'flat', size: 1, tint: 0x9ca89a, gloss: 0.6 },
  clockButton: { tile: 'flat', size: 1, tint: 0xb8b2a6, gloss: 0.4 },
  moss: { tile: 'moss', size: 0.7, tint: 0xf2f2e2, flags: RECEIVER },
  shrub: { tile: 'moss', size: 0.35, tint: 0xc4dcb0 },
  koshi: { tile: 'wood', size: 0.45, tint: 0xdcc096 },
  gravel: { tile: 'stone', size: 0.3, tint: 0xd6cfbd, flags: RECEIVER },
  stone: { tile: 'stone', size: 0.5, tint: 0x9a968c },
  granite: { tile: 'stone', size: 0.35, tint: 0xaca79c },
  fence: { tile: 'fence', size: 0.7, tint: 0xe6cc9c },
  fencePost: { tile: 'wood', size: 0.3, tint: 0x8a6a46 },
  rope: { tile: 'flat', size: 1, tint: 0x1c1814 },
  bark: { tile: 'bark', size: 0.25, tint: 0x6a5240 },
  leaf: { tile: 'flat', size: 1, tint: 0x86b83e, flags: FOLIAGE | SWAY },
  fern: { tile: 'flat', size: 1, tint: 0x4e8a32, flags: FOLIAGE },
  water: { tile: 'flat', size: 1, tint: 0x2e4038, gloss: 1 },
  dark: { tile: 'flat', size: 1, tint: 0x1c1814 },
} satisfies Record<string, Look>
