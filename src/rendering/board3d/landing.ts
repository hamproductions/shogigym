import type { SceneState } from './types'

/** The moved piece has not touched the board yet. */
export const inTheAir = (s: SceneState) => s.animations.some((animation) => animation.mover && animation.land)
