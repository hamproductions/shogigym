import { bambooFence, bark, flat, moss, stone } from './tiles/outdoor'
import { cloth, fusuma, plaster, tatami, washi, woodFlat, woodStraight } from './tiles/indoor'
import { discs, noise, paint, type Tile } from './tiles/tools'

export type { Tile } from './tiles/tools'

export const FINE = ['tatami', 'cloth', 'wood', 'wood2', 'plaster', 'washi', 'fusuma'] as const
export const COARSE = ['flat', 'moss', 'stone', 'fence', 'bark'] as const
export type TileName = (typeof FINE)[number] | (typeof COARSE)[number]
export const LAYER = Object.fromEntries([...FINE, ...COARSE].map((name, index) => [name, index])) as Record<TileName, number>

const MAKERS: Record<TileName, (size: number) => Tile> = {
  tatami,
  cloth,
  wood: woodStraight,
  wood2: woodFlat,
  plaster,
  washi,
  fusuma,
  flat,
  moss,
  stone,
  fence: bambooFence,
  bark,
}

export const makeTile = (name: TileName, size: number) => MAKERS[name](size)

export function softLayer(size: number): Tile {
  const stain = noise(size, 201, 3, 3, 5, 0.55)
  const wear = noise(size, 202, 7, 7, 4, 0.6)
  const sun = discs(size, 203, 420, size * 0.012, size * 0.05)
  return paint(size, (i) => [0.5 + stain[i] * 0.9, 0.5 + wear[i] * 0.9, sun[i] * 0.55, 1])
}
