import type { COARSE as ROOM_COARSE, FINE as ROOM_FINE } from '../tiles'

export const FINE = ['tatami', 'cloth', 'wood', 'wood2', 'clay', 'washi', 'straw'] as const satisfies { length: (typeof ROOM_FINE)['length'] }
export const COARSE = ['flat', 'leaves', 'stone', 'thatch', 'bark'] as const satisfies { length: (typeof ROOM_COARSE)['length'] }
export type AutumnTile = (typeof FINE)[number] | (typeof COARSE)[number]
