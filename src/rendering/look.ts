import { solidBoardFailed } from '@/appearance/boardFallback'
import { hasReadyPieces, showsLines } from '@/appearance/defaultLook'
import { guided, plainCodes, showsMoves } from '@/appearance/pieceHelp'
import { pieceCode } from '@/appearance/pieceSets'
import type { Settings } from '@/appearance/settings'
import { Color, PieceType } from 'tsshogi'
import { HALF_D, HALF_W, compactRendering } from './board3d/dimensions'
import { LOOK } from './lookFiles'
import { SPRITE_BOX, spriteKey, type Baked } from './sprites'

export const LOOK_PIECE = 256

const sharpEnough = () => {
  const square = Math.min(window.innerWidth / (2 * HALF_W), window.innerHeight / (2 * HALF_D))
  return square * SPRITE_BOX * Math.min(2, window.devicePixelRatio || 1) <= LOOK_PIECE * 1.1
}

export const hasLook = (settings: Settings) =>
  hasReadyPieces(settings) && settings.environment !== 'battlefield' && (settings.environment !== 'flat' || solidBoardFailed() || sharpEnough())

const files = new Map<string, Promise<Baked['pieces']>>()

function loadPieces(file: string) {
  const loading = files.get(file)
  if (loading) return loading
  const pieces = fetch(file, { signal: AbortSignal.timeout(15000) })
    .then((response) => {
      if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`)
      return response.json() as Promise<Record<string, string>>
    })
    .then((images) => new Map(Object.entries(images).map(([key, image]) => [key, images[image] ?? image])))
    .catch((error: unknown) => {
      files.delete(file)
      throw error
    })
  files.set(file, pieces)
  return pieces
}

const TYPES = Object.values(PieceType)
const NONE: Baked['pieces'] = new Map()

async function piecesFor(settings: Settings): Promise<Baked['pieces']> {
  if (!showsLines(settings)) return loadPieces(LOOK.pieces)
  const [plain, lines] = await Promise.all([plainCodes(settings).length ? loadPieces(LOOK.one) : NONE, guided(settings) ? loadPieces(LOOK.lines) : NONE])
  const pick = (type: PieceType, color: Color) => {
    const key = spriteKey(type, color)
    return [key, (showsMoves(settings, pieceCode(type, color)) ? lines : plain).get(key)!] as const
  }
  return new Map(TYPES.flatMap((type) => [pick(type, Color.BLACK), pick(type, Color.WHITE)]))
}

export async function loadLook(settings: Settings): Promise<Baked> {
  return { pieces: await piecesFor(settings), board: LOOK.board(compactRendering()), surface: LOOK.surface, stand: LOOK.stand }
}
