import * as THREE from 'three'
import { Color, PieceType } from 'tsshogi'
import { getSettings, loadPieceFont } from '@/appearance/settings'
import { loadPieceSet } from '@/appearance/pieceSets'
import { bakeFlat } from '@/rendering/board3d/bake'
import { createCapture } from '@/rendering/board3d/capture'
import { HALF_W, setBoardDims, setStripDepth } from '@/rendering/board3d/dimensions'
import { SQ_D, marginFor } from '@/rendering/board3d/framing'
import { cameraFit, layout } from '@/rendering/board3d/standLayout'
import { buildScene, createRenderer, disposeRenderer, disposeScene } from '@/rendering/board3d/scene'
import { LOOK_PIECE } from '@/rendering/look'
import { START_VIEW, TABLE_VIEW } from '@/rendering/lookFiles'
import { SPRITE_BOX, spriteKey } from '@/rendering/sprites'

const DENSITY = 100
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

async function table(stands: keyof typeof TABLE_VIEW, depth: number) {
  setBoardDims()
  Object.assign(layout, { portrait: stands !== 'sides', vertical: stands === 'columns', narrow: false })
  setStripDepth(depth)
  const renderer = createRenderer()
  const state = buildScene(renderer)
  const view = TABLE_VIEW[stands]
  const target = createCapture(view.width * DENSITY, view.height * DENSITY)
  const fit = cameraFit(1.4, 0, 0)
  const distance = fit / (2 * Math.tan(Math.PI / 12))
  const camera = new THREE.PerspectiveCamera((2 * Math.atan(view.height / 2 / distance) * 180) / Math.PI, view.width / view.height, 1, 200)
  camera.position.set(0, Math.cos(0.02) * distance, Math.sin(0.02) * distance)
  camera.lookAt(0, 0, 0)
  try {
    await target.compile(renderer, state.scene, camera)
    target.render(renderer, state.scene, camera)
    return target.render(renderer, state.scene, camera).toDataURL('image/webp', 0.72)
  } finally {
    target.dispose()
    state.instances.dispose()
    disposeScene(state.scene)
    disposeRenderer(renderer)
  }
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

const pictures = async (pieces: Map<string, string>) =>
  JSON.stringify(Object.fromEntries(await Promise.all([...pieces].map(async ([key, url]) => [key, await webp(url, 0.86)] as const))))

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
    'table-sides.webp': await table('sides', 1.15),
    'table-columns.webp': await table('columns', 1),
    'table-strips.webp': await table('strips', 1.1),
  }
}
