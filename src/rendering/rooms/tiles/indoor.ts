import { noise, paint, random } from './tools'

export function tatami(size: number) {
  const strands = 128
  const next = random(3)
  const tone = Array.from({ length: strands }, () => next() + next() - 1)
  const green = Array.from({ length: strands }, () => next())
  const fibre = noise(size, 5, 6, 220, 3)
  const blotch = noise(size, 9, 5, 5, 3)
  return paint(size, (i, u, v) => {
    const row = Math.floor(v * strands)
    const within = v * strands - row
    const round = Math.sin(Math.PI * within)
    const knuckle = Math.abs(Math.sin(Math.PI * (u * 14 + ((row >> 1) % 2) * 0.5)))
    const height = Math.pow(round, 0.7) * (0.62 + 0.38 * Math.sqrt(knuckle))
    const lum = (0.94 + tone[row] * 0.06 + fibre[i] * 0.05 + blotch[i] * 0.03) * (0.7 + 0.3 * height)
    const g = green[row] * 0.75
    return [(0.93 - 0.06 * g) * lum, (0.9 - 0.012 * g) * lum, (0.72 - 0.03 * g) * lum, height]
  })
}

export function cloth(size: number) {
  const slub = noise(size, 11, 8, 300, 3)
  const cross = noise(size, 12, 300, 8, 3)
  const pitch = 8
  return paint(size, (i, u, v) => {
    const x = u * size
    const y = v * size
    const warp = Math.abs(Math.sin((Math.PI * x) / pitch + cross[i] * 0.5))
    const weft = Math.abs(Math.sin((Math.PI * y) / pitch + slub[i] * 0.5))
    const over = (Math.floor(x / pitch) + Math.floor(y / pitch)) % 2 ? warp : weft
    const du = Math.abs(((u * 8 + (Math.floor(v * 8) % 2) * 0.5) % 1) - 0.5)
    const dv = Math.abs(((v * 8) % 1) - 0.5)
    const d = du + dv
    const motif = Math.abs(d - 0.34) < 0.045 || d < 0.07 ? 1 : 0
    const height = 0.25 + 0.75 * Math.sqrt(over)
    const lum = 0.56 + 0.24 * height + slub[i] * 0.05 + motif * 0.26
    return [lum, lum, lum, height]
  })
}

export function woodStraight(size: number) {
  const warp = noise(size, 21, 2, 9, 3)
  const pores = noise(size, 23, 24, 600, 2)
  const tone = noise(size, 24, 1, 7, 3)
  const streak = noise(size, 25, 1, 90, 2)
  const next = random(4)
  const edges: number[] = []
  const dark: number[] = []
  for (let at = 0; at < 1;) {
    edges.push(at)
    dark.push(0.35 + 0.65 * next())
    at += [0.004, 0.007, 0.012][Math.floor(next() * 3)] * (0.8 + 0.4 * next())
  }
  const count = edges.length
  const lookup = new Int32Array(size)
  for (let y = 0, k = 0; y < size; y++) {
    while (k + 1 < count && edges[k + 1] <= y / size) k++
    lookup[y] = k
  }
  return paint(size, (i, _, v) => {
    const t = (((v + warp[i] * 0.004) % 1) + 1) % 1
    const k = lookup[Math.min(size - 1, Math.floor(t * size))]
    const width = (k + 1 < count ? edges[k + 1] : 1) - edges[k]
    const within = (t - edges[k]) / width
    const line = Math.pow(within, 5) * dark[k]
    const pore = Math.max(0, pores[i])
    const lum = 0.95 - 0.075 * line - 0.03 * pore + tone[i] * 0.025 + streak[i] * 0.02
    return [lum, lum * (0.965 + 0.012 * (1 - line)), lum * (0.9 + 0.04 * (1 - line)), 0.6 - 0.3 * line - 0.2 * pore]
  })
}

export function woodFlat(size: number) {
  const hill = noise(size, 31, 1, 4, 3)
  const pores = noise(size, 33, 24, 600, 2)
  const tone = noise(size, 34, 2, 3, 3)
  const streak = noise(size, 35, 1, 120, 2)
  return paint(size, (i, _, v) => {
    const t = (v + hill[i] * 0.035) * 22
    const saw = t - Math.floor(t)
    const line = Math.pow(saw, 4)
    const pore = Math.max(0, pores[i])
    const lum = 0.94 - 0.085 * line - 0.035 * pore + tone[i] * 0.03 + streak[i] * 0.02
    return [lum, lum * 0.955, lum * 0.88, 0.65 - 0.3 * line - 0.2 * pore]
  })
}

export function plaster(size: number) {
  const sand = noise(size, 41, 260, 260, 2, 0.7)
  const cloud = noise(size, 42, 4, 4, 4)
  const next = random(43)
  return paint(size, (i) => {
    const r = next()
    const speck = r > 0.997 ? -0.22 : r > 0.994 ? 0.07 : 0
    const lum = 0.9 + sand[i] * 0.06 + cloud[i] * 0.035 + speck
    return [lum, lum * 0.985, lum * 0.95, 0.5 + sand[i] * 0.5]
  })
}

export function washi(size: number) {
  const cloud = noise(size, 51, 5, 5, 4)
  const long = noise(size, 52, 9, 200, 3)
  const cross = noise(size, 53, 200, 9, 3)
  const mesh = noise(size, 54, 150, 150, 2)
  return paint(size, (i) => {
    const fibres = Math.max(0, long[i] - 0.25) + Math.max(0, cross[i] - 0.25)
    const lum = 0.92 + cloud[i] * 0.03 + fibres * 0.12 + mesh[i] * 0.012
    return [lum, lum * 0.99, lum * 0.965, 0.4 + fibres * 1.2 + mesh[i] * 0.2]
  })
}

export function fusuma(size: number) {
  const cloud = noise(size, 301, 4, 4, 4)
  const long = noise(size, 302, 9, 200, 3)
  const drift = noise(size, 303, 2, 9, 3, 0.6)
  const gold = noise(size, 304, 3, 12, 3, 0.55)
  const mist = noise(size, 305, 3, 6, 3)
  const next = random(306)
  const ridge = (u: number, k: number) =>
    0.42 +
    k * 0.07 +
    0.05 * Math.sin(2 * Math.PI * (u * (1 + k) + k * 0.37)) +
    0.03 * Math.sin(2 * Math.PI * (u * (3 + k) + k * 0.61)) +
    0.012 * Math.sin(2 * Math.PI * (u * (7 + 2 * k) + k * 0.13))
  return paint(size, (i, u, v) => {
    const fibres = Math.max(0, long[i] - 0.3)
    let lum = 0.93 + cloud[i] * 0.03 + fibres * 0.08
    let warm = 0
    for (let k = 0; k < 3; k++) {
      const below = ridge(u, k) - v
      if (below > 0) lum -= (0.085 - k * 0.02) * Math.exp(-below / (0.07 + k * 0.03)) * (0.7 + 0.5 * mist[i])
    }
    const band = Math.max(Math.exp(-((v - 0.86) * (v - 0.86)) / 0.006), Math.exp(-((v - 0.1) * (v - 0.1)) / 0.004))
    const haze = band * (0.5 + drift[i] * 1.6 + gold[i]) > 0.42 ? 1 : 0
    warm = haze * (0.55 + (next() > 0.985 ? 0.45 : 0))
    return [lum * (1 - 0.01 * warm), lum * (1 - 0.06 * warm), lum * (0.965 - 0.24 * warm), 0.4 + fibres]
  })
}
