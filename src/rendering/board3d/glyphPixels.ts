import type { PieceFinish } from '@/appearance/settings'
import { finishProfile } from './relief'

export const GLYPH = 256
const COUNT = GLYPH * GLYPH
const REACH = 7
const SOLID = 128
const FULL = 250

type Pixels = { rgba: Uint8ClampedArray; ink: [number, number, number]; painted: boolean; soft: Float32Array; depth: Float32Array }

function blurred(source: Float32Array, radius: number) {
  const across = new Float32Array(COUNT)
  const out = new Float32Array(COUNT)
  const share = 1 / (radius * 2 + 1)
  const last = GLYPH - 1
  for (let y = 0; y < COUNT; y += GLYPH) {
    let sum = source[y] * (radius + 1)
    for (let x = 1; x <= radius; x++) sum += source[y + x]
    for (let x = 0; x < GLYPH; x++) {
      across[y + x] = sum * share
      sum += source[y + Math.min(last, x + radius + 1)] - source[y + Math.max(0, x - radius)]
    }
  }
  for (let x = 0; x < GLYPH; x++) {
    let sum = across[x] * (radius + 1)
    for (let y = 1; y <= radius; y++) sum += across[y * GLYPH + x]
    for (let y = 0; y < GLYPH; y++) {
      out[y * GLYPH + x] = sum * share
      sum += across[Math.min(last, y + radius + 1) * GLYPH + x] - across[Math.max(0, y - radius) * GLYPH + x]
    }
  }
  return out
}

function depthInside(cover: Float32Array) {
  const depth = new Float32Array(COUNT)
  for (let i = 0; i < COUNT; i++) depth[i] = cover[i] > 0.5 ? GLYPH : 0
  const diagonal = Math.SQRT2
  for (const way of [-1, 1])
    for (let row = 1; row < GLYPH - 1; row++)
      for (let column = 1; column < GLYPH - 1; column++) {
        const i = way < 0 ? row * GLYPH + column : (GLYPH - 1 - row) * GLYPH + GLYPH - 1 - column
        if (!depth[i]) continue
        const above = i + way * GLYPH
        depth[i] = Math.min(depth[i], depth[i + way] + 1, depth[above] + 1, depth[above - 1] + diagonal, depth[above + 1] + diagonal)
      }
  for (let i = 0; i < COUNT; i++) depth[i] = Math.min(1, Math.max(0, depth[i] - 1 + cover[i]) / REACH)
  return depth
}

export function readGlyph(canvas: HTMLCanvasElement): Pixels {
  let source = canvas
  if (canvas.width !== GLYPH) {
    source = document.createElement('canvas')
    source.width = source.height = GLYPH
    source.getContext('2d', { willReadFrequently: true })!.drawImage(canvas, 0, 0, GLYPH, GLYPH)
  }
  const rgba = source.getContext('2d', { willReadFrequently: true })!.getImageData(0, 0, GLYPH, GLYPH).data
  const cover = new Float32Array(COUNT)
  const total = [0, 0, 0]
  let solid = 0
  let full = 0
  for (let i = 0, o = 0; i < COUNT; i++, o += 4) {
    cover[i] = rgba[o + 3] / 255
    if (rgba[o + 3] >= SOLID) solid++
    if (rgba[o + 3] < FULL) continue
    full++
    for (let c = 0; c < 3; c++) total[c] += rgba[o + c]
  }
  const ink = total.map((sum) => sum / Math.max(1, full)) as Pixels['ink']
  let strange = 0
  for (let o = 0; o < rgba.length; o += 4)
    if (rgba[o + 3] >= SOLID && Math.abs(rgba[o] - ink[0]) + Math.abs(rgba[o + 1] - ink[1]) + Math.abs(rgba[o + 2] - ink[2]) > 60) strange++
  return { rgba, ink, painted: strange > solid * 0.02, soft: blurred(blurred(cover, 3), 2), depth: depthInside(cover) }
}

export function layerBytes({ rgba, soft, depth }: Pixels, finish: PieceFinish, relief: number) {
  const bytes = new Uint8Array(COUNT * 4)
  const raised = new Float32Array(COUNT)
  if (relief) for (let i = 0; i < COUNT; i++) raised[i] = finishProfile(finish, depth[i])
  const height = relief ? blurred(raised, 1) : raised
  const steep = (relief * GLYPH) / 2
  for (let y = 0; y < GLYPH; y++)
    for (let x = 0; x < GLYPH; x++) {
      const i = y * GLYPH + x
      const o = ((GLYPH - 1 - y) * GLYPH + x) * 4
      const dx = (height[x < GLYPH - 1 ? i + 1 : i] - height[x ? i - 1 : i]) * steep
      const dy = (height[y ? i - GLYPH : i] - height[y < GLYPH - 1 ? i + GLYPH : i]) * steep
      const flat = 1 / Math.sqrt(dx * dx + dy * dy + 1)
      bytes[o] = 127.5 - dx * flat * 127
      bytes[o + 1] = 127.5 - dy * flat * 127
      bytes[o + 2] = soft[i] * 255
      bytes[o + 3] = rgba[i * 4 + 3]
    }
  return bytes
}

export function paintBytes({ rgba, ink }: Pixels) {
  const bytes = new Uint8Array(COUNT * 4)
  for (let y = 0; y < GLYPH; y++)
    for (let x = 0; x < GLYPH; x++) {
      const from = (y * GLYPH + x) * 4
      const to = ((GLYPH - 1 - y) * GLYPH + x) * 4
      const clear = rgba[from + 3] < 24
      for (let c = 0; c < 3; c++) bytes[to + c] = clear ? ink[c] : rgba[from + c]
      bytes[to + 3] = 255
    }
  return bytes
}
