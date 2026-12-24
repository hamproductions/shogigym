import type { COARSE as ROOM_COARSE, FINE as ROOM_FINE } from '../tiles'

export const FINE = ['tatami', 'cloth', 'wood', 'wood2', 'plaster', 'washi', 'oak'] as const satisfies { length: (typeof ROOM_FINE)['length'] }
export const COARSE = ['flat', 'moss', 'stone', 'kawara', 'bark'] as const satisfies { length: (typeof ROOM_COARSE)['length'] }
export type NightTile = (typeof FINE)[number] | (typeof COARSE)[number]
