import { Color, PieceType } from 'tsshogi'
import { PIECE_GRAINS, getSettings, loadPieceFont, pieceFinishOptions, type PieceGrain, type Settings } from '@/appearance/settings'
import { loadPieceSet } from '@/appearance/pieceSets'
import { bakeFlat, bakePreviews } from '@/rendering/board3d/bake'
import { HALF_W, pieceScale, setBoardDims } from '@/rendering/board3d/dimensions'
import { SQ_D, marginFor } from '@/rendering/board3d/framing'
import { LOOK_PIECE } from '@/rendering/look'
import { START_VIEW } from '@/rendering/lookFiles'
import { SPRITE_BOX, spriteKey } from '@/rendering/sprites'

const START_DENSITY = 128

const loadImage = async (src: string) => {
  const image = new Image()
  image.src = src
  await image.decode()
  return image
}

async function webp(src: string, quality: number) {
  const image = await loadImage(src)
  const canvas = document.createElement('canvas')
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight
  canvas.getContext('2d')!.drawImage(image, 0, 0)
  return canvas.toDataURL('image/webp', quality)
}

async function start(pieces: Map<string, string>) {
  const { width, height } = START_VIEW
  const density = START_DENSITY
  const canvas = document.createElement('canvas')
  canvas.width = width * density
  canvas.height = height * density
  const ctx = canvas.getContext('2d')!
  const back = [
    PieceType.LANCE,
    PieceType.KNIGHT,
    PieceType.SILVER,
    PieceType.GOLD,
    PieceType.KING,
    PieceType.GOLD,
    PieceType.SILVER,
    PieceType.KNIGHT,
    PieceType.LANCE,
  ]
  const side = [
    ...back.map((type, i) => ({ type, x: i - 4, z: 4 })),
    { type: PieceType.BISHOP, x: -3, z: 3 },
    { type: PieceType.ROOK, x: 3, z: 3 },
    ...Array.from({ length: 9 }, (_, i) => ({ type: PieceType.PAWN, x: i - 4, z: 2 })),
  ]
  const size = SPRITE_BOX * density
  for (const color of [Color.BLACK, Color.WHITE])
    for (const { type, x, z } of side) {
      const image = await loadImage(pieces.get(spriteKey(type, color))!)
      const sign = color === Color.BLACK ? 1 : -1
      ctx.save()
      ctx.translate((width / 2 + sign * x) * density, (height / 2 + sign * z * SQ_D) * density)
      if (sign < 0) ctx.rotate(Math.PI)
      ctx.drawImage(image, -size / 2, -size / 2, size, size)
      ctx.restore()
    }
  return canvas.toDataURL('image/webp', 0.8)
}

async function pictures(pieces: Map<string, string>) {
  const first = new Map<string, string>()
  const entries = [...pieces].map(async ([key, url]) => {
    const same = first.get(url)
    if (same) return [key, same] as const
    first.set(url, key)
    return [key, await webp(url, 0.86)] as const
  })
  return JSON.stringify(Object.fromEntries(await Promise.all(entries)))
}

const BARE = { text: '', promoted: false, code: 'OU', scale: pieceScale(PieceType.KING) }

async function cards(settings: Settings) {
  const finishes = pieceFinishOptions(settings.pieceMaterial).map((pieceFinish) => ({ ...settings, card: true, key: `finish-${pieceFinish}`, pieceFinish }))
  const grains = (Object.keys(PIECE_GRAINS) as PieceGrain[]).map((pieceGrain) => ({
    ...settings,
    card: true,
    key: `grain-${pieceGrain}`,
    pieceGrain,
    face: BARE,
  }))
  const images = await bakePreviews([...finishes, ...grains], new AbortController().signal, [PieceType.KING])
  return Promise.all([...images].map(async ([key, [image]]) => [`../previews/pieces/${key}.webp`, await webp(image, 0.86)] as const))
}

export async function buildLook() {
  const settings = getSettings()
  await Promise.all([loadPieceFont(settings.pieceFont), loadPieceSet(settings.pieceSet, settings.pieceGuide), loadPieceFont('mincho')])
  setBoardDims()
  const compact = Math.abs(HALF_W - 4.5 - marginFor(true)) < 1e-6
  const baked = await bakeFlat(LOOK_PIECE, new AbortController().signal, settings)
  const board = await webp(baked.board, 0.85)
  if (compact) return { 'board-compact.webp': board }
  const lines = { ...settings, pieceGuide: 'lines', plainPieces: '' } as const
  await loadPieceSet(lines.pieceSet, lines.pieceGuide)
  const guided = await bakeFlat(LOOK_PIECE, new AbortController().signal, lines)
  const single = await bakeFlat(LOOK_PIECE, new AbortController().signal, { ...settings, pieceStyle: 'one' })
  return {
    'board-wide.webp': board,
    'surface.webp': await webp(baked.surface, 0.85),
    'stand.webp': await webp(baked.stand, 0.8),
    'pieces.json': await pictures(baked.pieces),
    'pieces-lines.json': await pictures(guided.pieces),
    'pieces-one.json': await pictures(single.pieces),
    'start.webp': await start(baked.pieces),
    ...Object.fromEntries(await cards(settings)),
  }
}
