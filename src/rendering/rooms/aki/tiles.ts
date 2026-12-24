import { clamp, noise, paint, random, type Tile } from '../tiles/tools'
import { moss } from '../tiles/outdoor'
import { stampLeaf } from './leaf'

function strokes(size: number, seed: number, count: number, short: number, long: number, wide: number) {
  const out = new Float32Array(size * size)
  const next = random(seed)
  for (let k = 0; k < count; k++) {
    const length = short + (long - short) * next()
    const turn = next() * Math.PI
    const bend = (next() - 0.5) * 0.02
    const tone = 0.5 + 0.5 * next()
    let x = next() * size
    let y = next() * size
    for (let step = 0; step < length; step++) {
      x += Math.cos(turn + step * bend)
      y += Math.sin(turn + step * bend)
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) {
          const px = Math.floor(x) + dx
          const py = Math.floor(y) + dy
          const cover = tone * clamp(wide + 0.5 - Math.hypot(px + 0.5 - x, py + 0.5 - y))
          const i = ((py + size) % size) * size + ((px + size) % size)
          if (cover > out[i]) out[i] = cover
        }
    }
  }
  return out
}

export function clay(size: number) {
  const straw = strokes(size, 501, 950, 12, 62, 1.1)
  const sand = noise(size, 502, 240, 240, 2, 0.7)
  const cloud = noise(size, 503, 4, 4, 4, 0.6)
  const trowel = noise(size, 504, 5, 26, 3)
  return paint(size, (i) => {
    const lum = 0.8 + sand[i] * 0.07 + cloud[i] * 0.1 + trowel[i] * 0.04
    const s = straw[i] * 0.55
    return [lum + s * 0.2, lum * 0.95 + s * 0.17, lum * 0.86 + s * 0.08, 0.45 + sand[i] * 0.35 + trowel[i] * 0.2 + s * 0.6]
  })
}

export function straw(size: number) {
  const fibre = noise(size, 511, 10, 240, 3, 0.6)
  const tone = noise(size, 512, 9, 9, 3)
  return paint(size, (i, u, v) => {
    const side = Math.abs(v * 4 - Math.floor(v * 4) - 0.5) * 2
    const lay = u * 10 + side * 1.1 + Math.floor(v * 4) * 0.5
    const within = lay - Math.floor(lay)
    const round = Math.pow(Math.sin(Math.PI * within), 0.6) * (0.55 + 0.45 * Math.sqrt(1 - side * side * 0.9))
    const lum = (0.42 + 0.55 * round) * (1 + tone[i] * 0.16) + fibre[i] * 0.16
    return [lum, lum * 0.87, lum * 0.6, clamp(round + fibre[i] * 0.3)]
  })
}

export function thatch(size: number) {
  const reed = noise(size, 521, 5, 190, 3, 0.7)
  const fine = noise(size, 522, 9, 420, 2)
  const stain = noise(size, 523, 4, 4, 4)
  return paint(size, (i) => {
    const lum = 0.62 + reed[i] * 0.38 + fine[i] * 0.16 + stain[i] * 0.16
    return [lum, lum * 0.9, lum * 0.72, clamp(0.5 + reed[i] * 0.9)]
  })
}

export function stone(size: number) {
  const grain = noise(size, 541, 150, 150, 2, 0.7)
  const layers = noise(size, 542, 4, 22, 4, 0.6)
  const cloud = noise(size, 543, 6, 6, 4, 0.6)
  const crack = noise(size, 544, 5, 7, 5, 0.6)
  const lichen = noise(size, 545, 11, 11, 4, 0.6)
  const next = random(546)
  return paint(size, (i) => {
    const r = next()
    const speck = r > 0.985 ? -0.2 : r > 0.965 ? 0.16 : 0
    const gap = Math.exp(-Math.abs(crack[i]) / 0.012)
    const pale = clamp((lichen[i] - 0.2) * 7)
    const lum = 0.55 + grain[i] * 0.16 + layers[i] * 0.3 + cloud[i] * 0.28 + speck - gap * 0.3
    const tone = lum + (0.86 - lum) * pale * 0.55
    return [tone, tone * (0.985 + 0.015 * pale), tone * (0.95 - 0.06 * pale), clamp(0.5 + grain[i] * 0.3 + layers[i] * 0.7 - gap * 0.5 + pale * 0.12)]
  })
}

export function bark(size: number) {
  const warp = noise(size, 551, 4, 9, 3)
  const rib = noise(size, 552, 5, 30, 3, 0.55)
  const fine = noise(size, 553, 30, 200, 3, 0.6)
  const patch = noise(size, 554, 5, 5, 4, 0.6)
  return paint(size, (i, _, v) => {
    const wave = Math.abs(Math.sin(Math.PI * (v * 13 + warp[i] * 1.5 + rib[i] * 1.2)))
    const ridge = Math.pow(wave, 0.55)
    const pale = clamp((patch[i] - 0.14) * 5) * ridge
    const lum = 0.16 + ridge * 0.52 + fine[i] * 0.22 + rib[i] * 0.14
    return [lum + pale * 0.2, lum * 0.93 + pale * 0.22, lum * 0.84 + pale * 0.16, clamp(ridge * 0.85 + fine[i] * 0.3)]
  })
}

const FALLEN = [
  [0.78, 0.13, 0.06],
  [0.9, 0.3, 0.07],
  [0.96, 0.52, 0.12],
  [0.62, 0.08, 0.06],
  [0.93, 0.68, 0.24],
  [0.5, 0.2, 0.1],
]

export function leaves(size: number): Tile {
  const { data } = moss(size)
  const next = random(531)
  const damp = noise(size, 532, 3, 3, 3)
  const shade = (i: number, k: number) => {
    for (let c = 0; c < 3; c++) data[i * 4 + c] *= k
  }
  for (let i = 0; i < size * size; i++) shade(i, 0.8)
  for (let k = 0; k < 620; k++) {
    const x = next() * size
    const y = next() * size
    const old = k < 300
    if (damp[Math.floor(y) * size + Math.floor(x)] > 0.32 && next() < 0.75) continue
    const r = size * (0.024 + 0.02 * next())
    const turn = next() * 6.283
    const fold = 0.65 + 0.35 * next()
    const colour = FALLEN[Math.floor(next() * FALLEN.length)]
    const light = (old ? 0.5 : 0.78) + 0.24 * next()
    stampLeaf({ size, x: x + r * 0.1, y: y + r * 0.12, r: r * 1.03, turn, fold, wrap: true }, (i, cover) => shade(i, 1 - 0.5 * cover))
    stampLeaf({ size, x, y, r, turn, fold, wrap: true }, (i, cover, vein, along) => {
      const lum = light * (0.82 + 0.22 * along + (vein < 0.016 ? 0.14 : 0))
      for (let c = 0; c < 3; c++) data[i * 4 + c] += (clamp(colour[c] * lum) * 255 - data[i * 4 + c]) * cover
      data[i * 4 + 3] += (clamp(0.62 + 0.3 * along) * 255 - data[i * 4 + 3]) * cover
    })
  }
  return { size, data }
}
