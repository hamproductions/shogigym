export const ROOMS = ['traditional', 'casual', 'sakura', 'momiji'] as const

export type Room = (typeof ROOMS)[number]

export const isRoom = (environment: string): environment is Room => ROOMS.some((room) => room === environment)
