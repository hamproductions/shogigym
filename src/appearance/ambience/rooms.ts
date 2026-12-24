import type { Room } from '../rooms'
import type { Bed } from './air'
import type { Random, Range, Stereo } from './sound'
import { BRONZE, GLASS, bell, crackle, cricket, dove, lapping, leaves, purr, smallBird, spout, warbler } from './voices'

export type Call = { make: (random: Random) => Stereo; gain: Range; first: Range; every: Range }
export type Recipe = { beds: readonly Bed[]; calls: readonly Call[] }

export const RECIPES: Record<Room, Recipe> = {
  traditional: {
    beds: [
      { pitch: 290, q: 0.45, gain: 0.022, swell: [0.5, 1.45], pace: [4, 9] },
      { pitch: 1400, q: 0.5, gain: 0.007, swell: [0.2, 1.6], pace: [3, 7] },
    ],
    calls: [
      { make: spout, gain: [0.044, 0.052], first: [8, 24], every: [33, 49] },
      { make: smallBird, gain: [0.009, 0.018], first: [3, 9], every: [9, 27] },
      { make: dove, gain: [0.011, 0.017], first: [14, 45], every: [38, 95] },
      { make: (random) => bell(GLASS, random), gain: [0.009, 0.015], first: [18, 60], every: [45, 120] },
    ],
  },
  sakura: {
    beds: [
      { pitch: 270, q: 0.45, gain: 0.019, swell: [0.45, 1.45], pace: [4, 9] },
      { pitch: 850, q: 0.6, gain: 0.009, swell: [0.3, 1.4], pace: [2.5, 6] },
    ],
    calls: [
      { make: lapping, gain: [0.035, 0.07], first: [0.5, 2], every: [2.2, 6.5] },
      { make: warbler, gain: [0.014, 0.022], first: [9, 28], every: [28, 75] },
      { make: (random) => bell(BRONZE, random), gain: [0.016, 0.027], first: [14, 40], every: [35, 95] },
    ],
  },
  momiji: {
    beds: [
      { pitch: 190, q: 0.5, gain: 0.023, swell: [0.55, 1.45], pace: [1.2, 3.5] },
      { pitch: 620, q: 0.5, gain: 0.008, swell: [0.2, 1.6], pace: [4, 9] },
      { pitch: 1650, q: 11, gain: 0.009, swell: [0.45, 1.15], pace: [3, 7] },
    ],
    calls: [
      { make: crackle, gain: [0.09, 0.15], first: [0.3, 1.2], every: [2.6, 6.4] },
      { make: leaves, gain: [0.019, 0.036], first: [4, 10], every: [8, 24] },
    ],
  },
  casual: {
    beds: [
      { pitch: 180, q: 0.5, gain: 0.023, swell: [0.75, 1.2], pace: [6, 12] },
      { pitch: 480, q: 0.5, gain: 0.007, swell: [0.35, 1.4], pace: [5, 11] },
    ],
    calls: [
      { make: (random) => cricket(-0.75, [3050, 3250], [0.42, 0.56], random), gain: [0.011, 0.017], first: [0.4, 1.5], every: [6, 13] },
      { make: (random) => cricket(0.7, [3450, 3650], [0.3, 0.4], random), gain: [0.009, 0.014], first: [3, 7], every: [7, 16] },
      { make: purr, gain: [0.03, 0.04], first: [50, 130], every: [170, 360] },
    ],
  },
}
