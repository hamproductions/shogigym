import { PieceType, Square } from 'tsshogi'
import { getSettings } from '@/appearance/settings'

export const compactRendering = () => typeof matchMedia === 'function' && matchMedia('(max-width: 820px), (pointer: coarse)').matches
export const pieceSegments = () => (compactRendering() ? 16 : 24)

export const MM_PER_SQUARE = 35.2
export const SQ_D = 38.6 / MM_PER_SQUARE
export const STAND_TOP = -8 / MM_PER_SQUARE
export const STAND_SLAB = 20 / MM_PER_SQUARE
export const STAND = 3.4
const STRIP_LENGTH = 10
const STRIP_MIN = 0.92
const STRIP_MAX = 1.15
export const STRIP_GAP = 0.2
let campLoad = 0
export const setCampLoad = (load: number) => {
  campLoad = load === 0 ? 0 : Math.max(campLoad, load)
}
export const standWidth = () => (getSettings().environment === 'battlefield' ? Math.max(4.2, Math.ceil(Math.sqrt(campLoad)) * 0.96 + 0.4) : STAND)
let strip = STRIP_MAX
const campStrip = () => Math.max(2.4, Math.ceil(campLoad / 8) * 0.96 + 0.4)
export const stripDepth = () => (getSettings().environment === 'battlefield' ? campStrip() : strip)
export const stripLength = () => (getSettings().environment === 'battlefield' ? STRIP_LENGTH : Math.min(STRIP_LENGTH, 2 * HALF_W - 0.05))

export type Stands = 'sides' | 'columns' | 'strips' | 'none'
type Room = { width: number; height: number }

const clampStrip = (depth: number) => (getSettings().environment === 'battlefield' ? campStrip() : Math.min(STRIP_MAX, Math.max(STRIP_MIN, depth)))

export function framing(stands: Stands, { narrow = false, sideRoom = 0, depth = stripDepth() } = {}): Room {
  const board = { width: 2 * HALF_W, height: 2 * HALF_D }
  const edge = narrow ? 0.06 : 0.3
  if (stands === 'sides') return { width: board.width + 2 * (0.45 + Math.max(standWidth(), sideRoom)) + 0.6, height: board.height + 0.3 }
  if (stands === 'columns') return { width: board.width + 2 * (STRIP_GAP + depth) + edge, height: board.height + edge }
  if (stands === 'strips') return { width: board.width + edge, height: board.height + 2 * (STRIP_GAP + depth) + edge }
  return { width: board.width + edge, height: board.height + edge }
}

const unit = (w: number, h: number, room: Room) => Math.min(w / room.width, h / room.height)

export function standsFor(w: number, h: number, empty = false): { stands: Stands; depth: number } {
  setBoardDims()
  const narrow = w < 560
  const bare = framing('none', { narrow })
  const largest = unit(w, h, bare)
  const options = [
    { stands: 'sides' as const, depth: STRIP_MAX },
    { stands: 'columns' as const, depth: clampStrip((w / largest - bare.width) / 2 - STRIP_GAP) },
    { stands: 'strips' as const, depth: clampStrip((h / largest - bare.height) / 2 - STRIP_GAP) },
  ].map((option) => ({ ...option, scale: unit(w, h, framing(option.stands, { narrow, depth: option.depth })) }))
  const best = Math.max(...options.map((option) => option.scale))
  if (empty && largest > best * 1.02) return { stands: 'none', depth: STRIP_MIN }
  return options.find((option) => option.scale >= best * 0.97)!
}

export const setStripDepth = (depth: number) => {
  strip = depth
}

export const sideStandsFit = (w: number, h: number) => standsFor(w, h).stands === 'sides'

export function sideStandsFitFor(w: number, h: number, halfW: number, halfD: number, stand: number) {
  const side = Math.min(w / (2 * (halfW + 0.45 + stand)), h / (2 * halfD + 0.6))
  const strips = Math.min(w / (2 * halfW + (w < 560 ? 0.5 : 1.0)), h / (2 * (halfD + 0.3 + (w < 560 ? 0.95 : 1.15)) + 0.2))
  return side >= strips * 0.97
}

export let MARGIN = 8 / MM_PER_SQUARE
export let HALF_W = 4.5 + MARGIN
export let HALF_D = 4.5 * SQ_D + MARGIN
export let CASUAL = false
export let THICK = 182 / MM_PER_SQUARE
export let LEG = 95 / MM_PER_SQUARE

export function setBoardDims() {
  const { coordinateMode, environment } = getSettings()
  MARGIN = (coordinateMode === 'hide' ? 8 : compactRendering() ? 13 : 18) / MM_PER_SQUARE
  HALF_W = 4.5 + MARGIN
  HALF_D = 4.5 * SQ_D + MARGIN
  CASUAL = environment === 'casual'
  THICK = (CASUAL ? 60 : 182) / MM_PER_SQUARE
  LEG = CASUAL ? 0 : 95 / MM_PER_SQUARE
}

const KOMA_MM: [PieceType[], number, number, number, number][] = [
  [[PieceType.KING], 32.5, 29.3, 9.6, 3.93],
  [[PieceType.ROOK, PieceType.BISHOP, PieceType.DRAGON, PieceType.HORSE], 31.5, 28.3, 9.3, 3.81],
  [[PieceType.GOLD, PieceType.SILVER, PieceType.PROM_SILVER], 30.5, 27.3, 9.0, 3.68],
  [[PieceType.KNIGHT, PieceType.PROM_KNIGHT], 29.5, 26.3, 8.7, 3.56],
  [[PieceType.LANCE, PieceType.PROM_LANCE], 29.5, 24.1, 8.4, 3.26],
  [[PieceType.PAWN, PieceType.PROM_PAWN], 28.3, 23.1, 8.1, 3.17],
]

const PIECE_SIZE: Partial<Record<PieceType, number>> = Object.fromEntries(KOMA_MM.flatMap(([types, h]) => types.map((t) => [t, h / MM_PER_SQUARE])))

const KOMA_DIMS = new Map(KOMA_MM.map(([, h, l, k, tip]) => [h / MM_PER_SQUARE, { w: l / MM_PER_SQUARE, t: k / MM_PER_SQUARE, taper: tip / k }]))

export const pieceScale = (type: PieceType) => PIECE_SIZE[type] ?? 0.8
export const komaWidth = (scale: number) => KOMA_DIMS.get(scale)?.w ?? scale * 0.9
export const komaDepth = (scale: number) => (KOMA_DIMS.get(scale)?.t ?? 0.28 * scale) - 0.05
export const komaTaper = (scale: number) => KOMA_DIMS.get(scale)?.taper ?? 0.41
export const SIDE_COT = 1 / Math.tan((81 * Math.PI) / 180)
export const TIP_SLOPE = Math.tan(((180 - 146) / 2 / 180) * Math.PI)

export const squareX = (file: number) => 5 - file
export const squareZ = (rank: number) => (rank - 5) * SQ_D

export function squareAt(x: number, z: number) {
  const file = 5 - Math.round(x)
  const rank = Math.round(z / SQ_D) + 5
  if (file < 1 || file > 9 || rank < 1 || rank > 9 || Math.abs(x) > 4.5 || Math.abs(z) > 4.5 * SQ_D) return null
  return new Square(file, rank)
}
