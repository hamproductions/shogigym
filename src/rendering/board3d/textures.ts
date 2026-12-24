import * as THREE from 'three'
import { PieceType } from 'tsshogi'
import { PIECE_FONTS, boardFontLoaded, isFamilyKnown, getSettings, type BoardStyle, type PieceAppearance, type PieceGuide } from '@/appearance/settings'
import { loadedGuide, twoCharacterGlyph, type LoadedPiece } from '@/appearance/pieceSets'
import { grainTexture } from '@/rendering/roomFloor'
import { CASUAL, HALF_D, HALF_W, MARGIN, komaWidth, pieceScale } from './dimensions'
import { BOARD_STYLES, loadedBoard } from '@/appearance/boardStyles'
import { BOARD_TONE, piecePolygon } from '@/rendering/koma'
import { releaseDerived } from './relief'
import { clearGlyphLayers, releaseVariantLayers } from './glyphPages'
import { cacheResource, evictResource } from './resources'

// The table is the largest thing on screen in the locked camera, so it gets the texels. Touch devices keep the
// smaller size to stay inside their GPU memory.
const COARSE = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches
const FACE = 256
const MARK_ON_DARK = '#b8862e'
export const BOARD_SCALE = COARSE ? 1.5 : 3

export function srgbTexture(canvas: HTMLCanvasElement, anisotropy = 1) {
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = anisotropy
  return texture
}

function sprite(canvas: HTMLCanvasElement, renderOrder: number) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: srgbTexture(canvas), depthTest: false }))
  s.renderOrder = renderOrder
  return s
}

// Canvases that get read back with getImageData must be CPU-backed, or the browser keeps shuttling them off the GPU.
function canvas2d(width: number, height = width, readback = false) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  return { canvas, ctx: canvas.getContext('2d', readback ? { willReadFrequently: true } : undefined)! }
}

export function boardSurface(style: BoardStyle, width: number, height: number) {
  if (!BOARD_STYLES[style].source) {
    // Grain strokes are fixed-width in pixels, so draw them at the base density and let the lines/marks stay sharp.
    const base = Math.min(width, 1024)
    const grain = grainTexture(Math.round((height * base) / width), base, BOARD_TONE[style].board, 260, 7)
    const { canvas, ctx } = canvas2d(width, height)
    ctx.translate(width, 0)
    ctx.rotate(Math.PI / 2)
    ctx.drawImage(grain, 0, 0, height, width)
    ctx.resetTransform()
    return canvas
  }
  const image = loadedBoard(style)
  if (!image) throw new Error(`Board surface not loaded: ${BOARD_STYLES[style].label}`)
  const { canvas, ctx } = canvas2d(width, height)
  ctx.drawImage(image, 0, 0, width, height)
  return canvas
}

export function boardTexture(style: BoardStyle, scale = BOARD_SCALE) {
  const sizeW = 1024
  const sizeH = Math.round((sizeW * HALF_D) / HALF_W)
  const canvas = boardSurface(style, Math.round(sizeW * scale), Math.round(sizeH * scale))
  const ctx = canvas.getContext('2d')!
  ctx.scale(scale, scale)
  const mx = (MARGIN / (2 * HALF_W)) * sizeW
  const my = (MARGIN / (2 * HALF_D)) * sizeH
  const cw = (sizeW - mx * 2) / 9
  const ch = (sizeH - my * 2) / 9
  if (CASUAL) {
    ctx.strokeStyle = 'rgba(70, 42, 16, 0.22)'
    ctx.lineWidth = 1.5
    for (const f of [0.27, 0.52, 0.76]) {
      ctx.beginPath()
      ctx.moveTo(sizeW * f, 0)
      ctx.lineTo(sizeW * f, sizeH)
      ctx.stroke()
    }
  }
  ctx.strokeStyle = BOARD_TONE[style].line
  ctx.lineWidth = 2.2
  for (let i = 0; i <= 9; i++) {
    ctx.beginPath()
    ctx.moveTo(mx + i * cw, my)
    ctx.lineTo(mx + i * cw, sizeH - my)
    ctx.moveTo(mx, my + i * ch)
    ctx.lineTo(sizeW - mx, my + i * ch)
    ctx.stroke()
  }
  ctx.lineWidth = 4
  ctx.strokeRect(mx, my, cw * 9, ch * 9)
  ctx.fillStyle = BOARD_TONE[style].line
  for (const [cx, cy] of [
    [3, 3],
    [6, 3],
    [3, 6],
    [6, 6],
  ]) {
    ctx.beginPath()
    ctx.arc(mx + cx * cw, my + cy * ch, 6, 0, Math.PI * 2)
    ctx.fill()
  }
  return srgbTexture(canvas, 8)
}

const USUAL_LIMIT = 96
let TEXTURE_LIMIT = USUAL_LIMIT
let GLYPH_LIMIT = USUAL_LIMIT

/** Boards with hundreds of distinct tiles raise the face caches so tiles are not rebuilt while in play. */
export const faceCacheLimit = () => TEXTURE_LIMIT

export const setFaceCacheLimit = (n: number) => {
  TEXTURE_LIMIT = GLYPH_LIMIT = n
}

export const releaseIdleVariants = () => {
  if (TEXTURE_LIMIT === USUAL_LIMIT) releaseVariantLayers()
}

export function releaseVariantFaces() {
  setFaceCacheLimit(USUAL_LIMIT)
  while (glyphCache.size > GLYPH_LIMIT) glyphCache.delete(glyphCache.keys().next().value!)
  releaseVariantLayers()
}
const clearHooks = new Set<() => void>()
export let faceTextureRevision = 0

export const onFaceTexturesCleared = (hook: () => void) => {
  clearHooks.add(hook)
}

export function releaseTexture(texture: THREE.Texture) {
  releaseDerived(texture)
  evictResource(texture)
}

export function recall<K, T>(cache: Map<K, T>, key: K) {
  const hit = cache.get(key)
  if (hit !== undefined) {
    cache.delete(key)
    cache.set(key, hit)
  }
  return hit
}

export function remember<K, T extends THREE.Texture>(cache: Map<K, T>, key: K, texture: T, limit = TEXTURE_LIMIT) {
  cacheResource(texture)
  cache.set(key, texture)
  while (cache.size > limit) {
    const [oldKey, old] = cache.entries().next().value!
    cache.delete(oldKey)
    releaseTexture(old)
  }
  return texture
}

export const clearFaceTextures = () => {
  glassCache.forEach(releaseTexture)
  glassCache.clear()
  glyphCache.clear()
  clearGlyphLayers()
  for (const hook of clearHooks) hook()
  faceTextureRevision++
}

function tinted(guide: HTMLCanvasElement, color: string) {
  const { canvas, ctx } = canvas2d(guide.width, guide.height, true)
  ctx.drawImage(guide, 0, 0)
  ctx.globalCompositeOperation = 'source-in'
  ctx.fillStyle = color
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  return canvas
}

function inkColor(ink: HTMLCanvasElement) {
  const pixels = ink.getContext('2d', { willReadFrequently: true })!.getImageData(0, 0, ink.width, ink.height).data
  let index = 0
  for (let i = 4; i < pixels.length; i += 4) if (pixels[i + 3] > pixels[index + 3]) index = i
  return `rgb(${pixels[index]},${pixels[index + 1]},${pixels[index + 2]})`
}

function guideFor(code: string, style: PieceGuide, ink: HTMLCanvasElement, lightInk: boolean) {
  const guide = style === 'none' ? undefined : loadedGuide(code, style)
  if (!guide) return guide
  if (style === 'movement') return lightInk ? tinted(guide, MARK_ON_DARK) : guide
  return style === 'lines' || lightInk ? tinted(guide, inkColor(ink)) : guide
}

function composeGlyph(ink: HTMLCanvasElement, guide?: HTMLCanvasElement, two = false, marks = false) {
  const { canvas, ctx } = canvas2d(ink.width, ink.width, true)
  const scale = pieceScale(PieceType.KING)
  const width = komaWidth(scale)
  const [x, y] = piecePolygon(scale)[2]
  const left = canvas.width * (0.5 - x / width)
  const top = canvas.height * (0.5 - y / scale)
  const faceWidth = canvas.width - left * 2
  const faceHeight = canvas.height - top - top / 2
  const draw = (image: HTMLCanvasElement, boxTop: number, boxHeight: number) => {
    const factor = two && !guide ? (boxHeight * scale) / canvas.height / image.height : (faceWidth * width) / canvas.width / image.width
    const fit = guide ? Math.min(factor, (boxHeight * scale) / canvas.height / image.height) : factor
    const drawWidth = (image.width * fit * canvas.width) / width
    const drawHeight = (image.height * fit * canvas.height) / scale
    ctx.drawImage(image, left + (faceWidth - drawWidth) / 2, boxTop + (boxHeight - drawHeight) / 2, drawWidth, drawHeight)
  }
  if (!guide || marks) {
    if (guide) ctx.drawImage(guide, 0, 0, canvas.width, canvas.height)
    draw(ink, top, faceHeight)
  } else {
    const gap = faceHeight / 12
    const half = (faceHeight - gap) / 2
    draw(ink, top, half)
    draw(guide, top + half + gap, half)
  }
  return canvas
}

const lightInkFor = ({ pieceColor }: PieceAppearance) => pieceColor === 'dark' || pieceColor === 'mahogany'

export type FaceGlyph = { key: string; canvas: () => HTMLCanvasElement }

export function artGlyph(art: LoadedPiece, key: string, appearance?: PieceAppearance): FaceGlyph {
  const settings = { ...getSettings(), ...appearance }
  const lightInk = lightInkFor(settings)
  const glyphKey = `art|${key}|${settings.pieceStyle}|${settings.pieceGuide}|${lightInk}`
  const canvas = () => {
    const known = recall(glyphCache, glyphKey)
    if (known) return known
    const ink = canvas2d(FACE, FACE, true)
    ink.ctx.drawImage(art.canvas, 0, 0, FACE, FACE)
    if (lightInk) {
      const image = ink.ctx.getImageData(0, 0, FACE, FACE)
      for (let i = 0; i < image.data.length; i += 4) {
        const red = image.data[i] - image.data[i + 1] > 35 && image.data[i] - image.data[i + 2] > 20
        const color = red ? [255, 160, 164] : [250, 246, 235]
        image.data[i] = color[0]
        image.data[i + 1] = color[1]
        image.data[i + 2] = color[2]
      }
      ink.ctx.putImageData(image, 0, 0)
    }
    const guide = guideFor(art.code, settings.pieceGuide, ink.canvas, lightInk)
    const two = twoCharacterGlyph(settings.pieceSet)
    return rememberGlyph(glyphKey, composeGlyph(legibleInk(ink.canvas, two ? LEGIBLE.two : LEGIBLE.one), guide, two, settings.pieceGuide === 'movement'))
  }
  return { key: glyphKey, canvas }
}

const glyphCache = new Map<string, HTMLCanvasElement>()

function rememberGlyph(key: string, glyph: HTMLCanvasElement) {
  glyphCache.set(key, glyph)
  if (glyphCache.size > GLYPH_LIMIT) glyphCache.delete(glyphCache.keys().next().value!)
  return glyph
}

function measureInk(source: HTMLCanvasElement) {
  const { width, height } = source
  const pixels = source.getContext('2d', { willReadFrequently: true })!.getImageData(0, 0, width, height).data
  const solid = (x: number, y: number) => pixels[(y * width + x) * 4 + 3] > 127
  let left = width
  let top = height
  let right = 0
  let bottom = 0
  let area = 0
  let edge = 0
  for (let y = 0, alpha = 3; y < height; y++)
    for (let x = 0; x < width; x++, alpha += 4) {
      if (!pixels[alpha]) continue
      if (x < left) left = x
      if (y < top) top = y
      if (x >= right) right = x + 1
      if (y >= bottom) bottom = y + 1
      if (pixels[alpha] <= 127) continue
      area++
      if (!x || !y || x === width - 1 || y === height - 1 || !solid(x - 1, y) || !solid(x + 1, y) || !solid(x, y - 1) || !solid(x, y + 1)) edge++
    }
  return { left, top, width: right - left, height: bottom - top, stroke: (2 * area) / Math.max(1, edge) }
}

function normalizeInk(source: HTMLCanvasElement) {
  const ink = measureInk(source)
  const { canvas, ctx } = canvas2d(source.width)
  if (ink.width <= 0 || ink.height <= 0) return canvas
  const factor = Math.min(canvas.width / ink.width, canvas.height / ink.height)
  const width = ink.width * factor
  const height = ink.height * factor
  ctx.drawImage(source, ink.left, ink.top, ink.width, ink.height, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height)
  return canvas
}

const LEGIBLE = { one: { width: 232, height: 232, stroke: 19 }, two: { width: 212, height: 252, stroke: 11.5 } }

function legibleInk(source: HTMLCanvasElement, least: (typeof LEGIBLE)['one']) {
  const ink = measureInk(source)
  if (ink.width <= 0 || ink.height <= 0) return source
  const factor = Math.min(1.32, Math.max(1, Math.min(least.width / ink.width, least.height / ink.height)))
  const bolder = Math.min(2, Math.max(0, (least.stroke - ink.stroke * factor) / 2))
  if (factor < 1.04 && bolder < 0.3) return source
  const { canvas, ctx } = canvas2d(source.width, source.height, true)
  ctx.translate(canvas.width / 2, canvas.height / 2)
  ctx.scale(factor, factor)
  ctx.translate(-ink.left - ink.width / 2, -ink.top - ink.height / 2)
  const turns = bolder < 0.3 ? 0 : 8
  for (let i = 0; i < turns; i++) ctx.drawImage(source, (Math.cos((i * Math.PI) / 4) * bolder) / factor, (Math.sin((i * Math.PI) / 4) * bolder) / factor)
  ctx.drawImage(source, 0, 0)
  return canvas
}

let unready = 0

export function letterGlyph(char: string, promoted: boolean, appearance?: PieceAppearance, code = 'FU'): FaceGlyph {
  const settings = { ...getSettings(), ...appearance }
  const broadcast = settings.pieceSet === 'broadcast'
  const font = PIECE_FONTS[settings.pieceFont] ?? PIECE_FONTS.mincho
  const lightInk = lightInkFor(settings)
  const glyphKey = `${char}|${promoted}|${font.family}|${broadcast}|${lightInk}|${settings.pieceStyle}|${settings.pieceGuide}|${code}`
  const fontReady = isFamilyKnown(font.family) && document.fonts.check(`${font.weight} 100px "${font.family}"`, char)
  const canvas = () => {
    const known = fontReady ? recall(glyphCache, glyphKey) : undefined
    if (known) return known
    const { canvas: letters, ctx } = canvas2d(FACE, FACE, true)
    ctx.fillStyle = lightInk ? (promoted ? '#ffa0a4' : '#faf6eb') : promoted ? '#9c1c12' : '#0e0804'
    ctx.strokeStyle = ctx.fillStyle
    ctx.lineWidth = font.weight >= 700 ? 4 : 7
    ctx.lineJoin = 'round'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const chars = [...char]
    const size = chars.length === 1 ? 176 : chars.length <= 2 ? 116 : 224 / chars.length
    ctx.font = `${font.weight} ${size}px "${font.family}", "Shippori Mincho B1", serif`
    chars.forEach((c, i) => {
      const y = 128 + (i - (chars.length - 1) / 2) * size * 0.98 + 6
      ctx.fillText(c, 128, y)
      if (!broadcast) ctx.strokeText(c, 128, y)
    })
    const guide = guideFor(code, settings.pieceGuide, letters, lightInk)
    if (settings.pieceGuide !== 'none' && !guide) throw new Error(`Guide not loaded: ${code}/${settings.pieceGuide}`)
    const glyph = composeGlyph(normalizeInk(letters), guide, settings.pieceStyle === 'two' || chars.length > 2, settings.pieceGuide === 'movement')
    return fontReady ? rememberGlyph(glyphKey, glyph) : glyph
  }
  return { key: fontReady ? glyphKey : `${glyphKey}|${unready++}`, canvas }
}

const glassCache = new Map<HTMLCanvasElement, THREE.Texture>()

export function glyphTexture(canvas: HTMLCanvasElement) {
  const known = recall(glassCache, canvas)
  if (known) return known
  const texture = srgbTexture(canvas, 8)
  texture.userData.glyphCanvas = canvas
  return remember(glassCache, canvas, texture)
}

const coordCache = new Map<string, THREE.Texture>()

function coordTexture(text: string) {
  const cacheKey = `${text}|${getSettings().boardStyle}`
  let texture = coordCache.get(cacheKey)
  if (!texture) {
    const { canvas, ctx } = canvas2d(64)
    ctx.fillStyle = getSettings().boardStyle.endsWith('dark') ? 'rgba(250, 232, 196, 0.92)' : 'rgba(40, 22, 8, 0.85)'
    ctx.font = '800 40px "Shippori Mincho B1", serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, 32, 34)
    texture = srgbTexture(canvas, 8)
    texture.userData.shared = boardFontLoaded()
    if (boardFontLoaded()) coordCache.set(cacheKey, texture)
  }
  return texture
}

export function coordSprite(text: string) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: coordTexture(text), depthTest: false }))
  s.scale.setScalar(0.3)
  s.renderOrder = 9
  return s
}

export function coordPlane(text: string, size: number, flipped: boolean) {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({ map: coordTexture(text), transparent: true, depthWrite: false }),
  )
  mesh.rotation.set(-Math.PI / 2, 0, flipped ? Math.PI : 0)
  mesh.renderOrder = 0
  return mesh
}

export function arrowTag(text: string, color: string) {
  const { canvas, ctx } = canvas2d(160, 72)
  ctx.font = '700 46px "Zen Kaku Gothic New", sans-serif'
  const w = Math.min(152, ctx.measureText(text).width + 28)
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.roundRect((160 - w) / 2, 6, w, 60, 14)
  ctx.fill()
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, 80, 38)
  const s = sprite(canvas, 13)
  s.scale.set(0.56, 0.25, 1)
  return s
}

export function labelSprite(text: string, color: string) {
  const { canvas, ctx } = canvas2d(256, 64)
  const font = '800 34px "Shippori Mincho B1", serif'
  ctx.font = font
  canvas.width = Math.max(256, Math.ceil(ctx.measureText(text).width) + 24)
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.roundRect(4, 8, canvas.width - 8, 48, 10)
  ctx.fill()
  ctx.fillStyle = '#fbf6ec'
  ctx.font = font
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, canvas.width / 2, 34)
  const s = sprite(canvas, 12)
  s.scale.set((1.6 * canvas.width) / 256, 0.4, 1)
  return s
}

export function badgeSprite(text: string, color: string) {
  const { canvas, ctx } = canvas2d(96)
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(48, 48, 44, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#fbf6ec'
  ctx.lineWidth = 5
  ctx.stroke()
  ctx.fillStyle = '#fff'
  ctx.font = `700 ${text.length > 1 ? 40 : 50}px "Zen Kaku Gothic New", sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  const m = ctx.measureText(text)
  ctx.fillText(text, 48, 48 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2)
  const s = sprite(canvas, 13)
  s.scale.setScalar(0.5)
  return s
}
