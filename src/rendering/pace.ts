const HURRY = 280

export type Pace = 'full' | 'quick'

/** Moves that follow each other this fast are being stepped through, so they are shortened. */
export const paceOf = (last: number | undefined, now: number): Pace => (last !== undefined && now - last < HURRY ? 'quick' : 'full')
