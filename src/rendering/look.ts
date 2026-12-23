import { isDefaultLook } from '@/appearance/defaultLook'
import type { Settings } from '@/appearance/settings'
import { HALF_D, HALF_W, compactRendering } from './board3d/dimensions'
import { LOOK } from './lookFiles'
import { SPRITE_BOX, type Baked } from './sprites'

export const LOOK_PIECE = 256

const sharpEnough = () => {
  const square = Math.min(window.innerWidth / (2 * HALF_W), window.innerHeight / (2 * HALF_D))
  return square * SPRITE_BOX * Math.min(2, window.devicePixelRatio || 1) <= LOOK_PIECE * 1.1
}

export const hasLook = (settings: Settings) =>
  isDefaultLook(settings) && settings.environment !== 'battlefield' && (settings.environment !== 'flat' || sharpEnough())

let pieces: Promise<Baked['pieces']> | null = null

const loadPieces = () =>
  (pieces ??= fetch(LOOK.pieces, { signal: AbortSignal.timeout(15000) })
    .then((response) => {
      if (!response.ok) throw new Error(`${LOOK.pieces}: HTTP ${response.status}`)
      return response.json() as Promise<Record<string, string>>
    })
    .then((images) => new Map(Object.entries(images)))
    .catch((error: unknown) => {
      pieces = null
      throw error
    }))

export async function loadLook(): Promise<Baked> {
  return { pieces: await loadPieces(), board: LOOK.board(compactRendering()), surface: LOOK.surface, stand: LOOK.stand }
}
