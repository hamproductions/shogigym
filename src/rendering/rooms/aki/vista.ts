import { clamp, noise, random } from '../tiles/tools'
import { stampLeaf } from './leaf'

export const VIEW = { width: 3072, height: 1024, half: 50, low: -12, high: 21.33 }

type RGB = [number, number, number]
const SKY: [number, RGB][] = [
  [-12, [0.98, 0.74, 0.44]],
  [1, [1.0, 0.66, 0.34]],
  [5, [0.98, 0.57, 0.3]],
  [10, [0.86, 0.54, 0.38]],
  [17, [0.6, 0.47, 0.47]],
  [24, [0.38, 0.38, 0.48]],
]
const RIDGES: { high: number; dip: number; rough: number; colour: RGB; foot: RGB; mist: number }[] = [
  { high: 2.7, dip: 1.95, rough: 1.0, colour: [0.79, 0.6, 0.5], foot: [0.97, 0.76, 0.52], mist: 2.6 },
  { high: 1.8, dip: 1.55, rough: 1.0, colour: [0.66, 0.47, 0.42], foot: [0.94, 0.7, 0.46], mist: 2.4 },
  { high: 0.7, dip: 1.0, rough: 1.0, colour: [0.5, 0.33, 0.31], foot: [0.88, 0.62, 0.4], mist: 2.2 },
  { high: -0.6, dip: 0.5, rough: 0.9, colour: [0.37, 0.22, 0.19], foot: [0.8, 0.52, 0.31], mist: 2.2 },
  { high: -2.1, dip: 0.2, rough: 0.7, colour: [0.33, 0.16, 0.1], foot: [0.62, 0.36, 0.19], mist: 2.6 },
]

function sky(el: number, out: RGB) {
  let k = 0
  while (k + 2 < SKY.length && SKY[k + 1][0] < el) k++
  const t = clamp((el - SKY[k][0]) / (SKY[k + 1][0] - SKY[k][0]))
  for (let c = 0; c < 3; c++) out[c] = SKY[k][1][c] + (SKY[k + 1][1][c] - SKY[k][1][c]) * t
}

function line(width: number, seed: number, scale: number, octaves: number) {
  const next = random(seed)
  const waves = Array.from({ length: octaves }, (_, k) => [scale * 2.1 ** k * (0.8 + 0.4 * next()), next() * 6.283, 0.52 ** k])
  return Float32Array.from({ length: width }, (_, x) => {
    const at = (x / width) * 6.283
    let sum = 0
    for (const [f, phase, gain] of waves) sum += gain * (1 - 2 * Math.abs(Math.sin(at * f + phase)) ** 0.9)
    return sum * 0.55
  })
}

export function drawView(sunTurn: number, sunHigh: number) {
  const { width, height, half, low, high } = VIEW
  const data = new Uint8Array(width * height * 4)
  const N = 1024
  const cloud = noise(N, 601, 3, 22, 5, 0.55)
  const trees = noise(N, 602, 90, 70, 3, 0.6)
  const patch = noise(N, 603, 14, 12, 3)
  const ridges = RIDGES.map((ridge, k) => {
    const wide = line(width, 610 + k, 1.6 + k * 0.7, 6)
    const fine = line(width, 640 + k, 60 + k * 25, 3)
    return wide.map((v, x) => {
      const saddle = Math.exp(-((((x / width) * 2 * half - half - sunTurn) / 9) ** 2))
      return ridge.high - ridge.dip * saddle + v * ridge.rough + fine[x] * (0.05 + k * 0.045)
    })
  })
  const next = random(604)
  const base: RGB = [0, 0, 0]
  const colour: RGB = [0, 0, 0]
  for (let y = 0; y < height; y++) {
    const el = low + ((y + 0.5) / height) * (high - low)
    sky(el, base)
    for (let x = 0; x < width; x++) {
      const az = -half + ((x + 0.5) / width) * 2 * half
      const near = Math.hypot((az - sunTurn) * 0.98, el - sunHigh)
      const n = (y & (N - 1)) * N + (x & (N - 1))
      const glow = Math.exp(-near / 16) * 0.2
      const veil = clamp((cloud[Math.floor((y / height) * (N - 1)) * N + Math.floor((x / width) * (N - 1))] - 0.02) * 2.4) * clamp((el - 3) / 6)
      for (let c = 0; c < 3; c++) {
        colour[c] = base[c] + glow * [0.5, 0.33, 0.16][c]
        colour[c] += ([1.0, 0.62, 0.42][c] - colour[c]) * veil * 0.55
      }
      let land = 0
      for (let k = 0; k < ridges.length; k++) {
        const top = ridges[k][x]
        const cover = clamp((top - el) * 26)
        if (cover <= 0) continue
        land = Math.max(land, cover)
        const { colour: own, foot, mist } = RIDGES[k]
        const deep = 1 - Math.exp(-(top - el) / mist)
        const wood = 1 + trees[n] * (0.05 + 0.12 * k) * (1 - deep * 0.6)
        const warm = Math.exp(-Math.abs(az - sunTurn) / 22)
        for (let c = 0; c < 3; c++) {
          let v = (own[c] + (foot[c] - own[c]) * deep) * wood + warm * [0.12, 0.07, 0.02][c]
          if (k === 4) v += ([0.72, 0.24, 0.08][c] - v) * clamp((patch[n] - 0.05) * 2.6) * 0.65 * (1 - deep * 0.5)
          colour[c] += (v - colour[c]) * cover
        }
      }
      const swell = Math.sin(az * 0.09 + 0.8) + 0.45 * Math.sin(az * 0.23 + 2.1)
      const field = -3.1 + 0.35 * swell
      if (el < field) {
        const down = field - el
        const step = down * (3.9 - 0.32 * down) + 1.1 * Math.sin(az * 0.13 + 0.5) + 0.5 * Math.sin(az * 0.31 + down * 0.7)
        const row = Math.floor(step)
        const within = step - row
        const tone = 0.5 + 0.5 * Math.sin(row * 12.9 + Math.floor(az * 0.22 + row * 1.7) * 4.1)
        const bank = clamp((within - 0.62) * 5) * clamp((1 - within) * 12)
        const cover = clamp(down * 9)
        const haze = 0.3 + 0.55 * Math.exp(-down / 1.3)
        const grit = 1 + trees[n] * 0.2
        for (let c = 0; c < 3; c++) {
          let v = [0.62, 0.37, 0.14][c] * (0.82 + 0.3 * tone) * grit
          v += ([0.27, 0.16, 0.07][c] * grit - v) * bank * 0.75
          v += ([0.93, 0.58, 0.3][c] - v) * haze
          colour[c] += (v - colour[c]) * cover
        }
      }
      const mist = clamp(0.5 + cloud[(((y * 2) & (N - 1)) * N + Math.floor((x / width) * (N - 1))) | 0] * 1.4) * Math.exp(-(((el + 2.9) / 0.75) ** 2)) * 0.75
      for (let c = 0; c < 3; c++) colour[c] += ([1.0, 0.7, 0.4][c] - colour[c]) * mist
      const i = (y * width + x) * 4
      const grain = (next() - 0.5) * 0.008
      for (let c = 0; c < 3; c++) data[i + c] = clamp(colour[c] + grain) * 255
      data[i + 3] = 255 * (1 - land)
    }
  }
  farmhouse(data, 1.2, -4.05, 0.62)
  groves(data)
  return data
}

function dab(
  data: Uint8Array,
  az: number,
  el: number,
  wide: number,
  tall: number,
  inside: (u: number, v: number) => number,
  colour: (u: number, v: number) => RGB,
) {
  const { width, height, half, low, high } = VIEW
  const cx = ((az + half) / (2 * half)) * width
  const cy = ((el - low) / (high - low)) * height
  const rx = (wide / (2 * half)) * width
  const ry = (tall / (high - low)) * height
  for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(height - 1, cy + ry); y++)
    for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(width - 1, cx + rx); x++) {
      const u = (x + 0.5 - cx) / rx
      const v = (y + 0.5 - cy) / ry
      const cover = clamp(inside(u, v) * Math.min(rx, ry) + 0.5)
      if (cover <= 0) continue
      const own = colour(u, v)
      const i = (y * width + x) * 4
      for (let c = 0; c < 3; c++) data[i + c] += (clamp(own[c]) * 255 - data[i + c]) * cover
      data[i + 3] *= 1 - cover
    }
}

const CROWNS: RGB[] = [
  [0.6, 0.2, 0.07],
  [0.72, 0.33, 0.1],
  [0.76, 0.48, 0.15],
  [0.5, 0.13, 0.07],
  [0.27, 0.24, 0.11],
  [0.23, 0.19, 0.1],
]

function groves(data: Uint8Array) {
  const next = random(691)
  const rows = Array.from({ length: 150 }, () => {
    const down = next() ** 1.4
    return { el: -3.45 - 7.5 * down, down }
  }).sort((p, q) => q.el - p.el)
  for (const { el, down } of rows) {
    const cluster = 1 + Math.floor(next() * 4)
    const middle = -48 + 96 * next()
    if (Math.abs(middle - 6) < 5 && next() < 0.6) continue
    for (let k = 0; k < cluster; k++) {
      const size = (0.24 + 0.75 * down) * (0.7 + 0.6 * next())
      const pointed = next() < 0.25
      const hue = pointed ? CROWNS[4 + Math.floor(next() * 2)] : CROWNS[Math.floor(next() * 5)]
      const phase = next() * 9
      const haze = 0.52 * (1 - down) ** 1.5
      const az = middle + (k - cluster / 2) * size * 1.3 + next() * 0.3
      const sunny = Math.sign(6 - az)
      const shade = (light: number): RGB => [0, 1, 2].map((c) => hue[c] * light + ([0.9, 0.56, 0.3][c] - hue[c] * light) * (0.2 + haze)) as RGB
      if (pointed) {
        const edge = (u: number, v: number) => 0.5 * (0.95 - v) * (0.8 + 0.25 * ((v * 4 + phase) % 1)) - Math.abs(u)
        dab(data, az, el + size * 1.1, size * 0.5, size * 1.3, edge, (u) => shade(0.6 + 0.3 * u * sunny))
        continue
      }
      dab(
        data,
        az,
        el + size * 0.42,
        size * 0.95,
        size * 0.5,
        (u, v) => 0.92 + 0.06 * Math.sin(Math.atan2(v, u) * 11 + phase) - Math.hypot(u, v),
        () => shade(0.42),
      )
      for (let j = 0; j < 16; j++) {
        const turn = j * 2.4 + phase
        const far = Math.sqrt((j + 0.5) / 16)
        const [dx, dy] = [Math.cos(turn) * far * 0.72, Math.sin(turn) * far * 0.42]
        const own = size * (0.24 + 0.12 * next())
        dab(
          data,
          az + dx * size,
          el + size * 0.72 + dy * size,
          own,
          own * 0.78,
          (u, v) => 0.86 + 0.14 * Math.sin(Math.atan2(v, u) * 5 + turn) - Math.hypot(u, v),
          (_, v) => shade(0.62 + 0.42 * dy + 0.24 * dx * sunny + 0.24 * v + 0.2 * next()),
        )
      }
    }
  }
}

function farmhouse(data: Uint8Array, az: number, el: number, size: number) {
  dab(
    data,
    az,
    el - size * 0.12,
    size * 0.74,
    size * 0.3,
    (u, v) => 1 - Math.max(Math.abs(u), Math.abs(v)),
    (u, v) => (Math.abs(u + 0.3) < 0.13 && Math.abs(v) < 0.5 ? [1.0, 0.8, 0.42] : [0.36, 0.22, 0.15]),
  )
  dab(
    data,
    az,
    el + size * 0.55,
    size * 1.1,
    size * 0.46,
    (u, v) => Math.min(1 - Math.abs(v), 0.98 - 0.26 * (v + 1) - Math.abs(u)),
    (u, v) => {
      const shade = 0.75 + 0.22 * v + 0.1 * u + (v > 0.76 ? -0.25 : 0)
      return [0.62 * shade, 0.41 * shade, 0.25 * shade]
    },
  )
}

export const TWIGS = 1024

export function drawTwigs() {
  const size = TWIGS
  const cell = size / 2
  const data = new Uint8Array(size * size * 4)
  for (let i = 0; i < size * size; i++) data.set([150, 110, 0, 0], i * 4)
  const next = random(701)
  const put = (i: number, light: number, hue: number, cover: number) => {
    const a = data[i * 4 + 3] / 255
    const keep = cover
    data[i * 4] += (clamp(light) * 255 - data[i * 4]) * (a > 0 ? keep : 1)
    data[i * 4 + 1] += (clamp(hue) * 255 - data[i * 4 + 1]) * (a > 0 ? keep : 1)
    data[i * 4 + 3] = Math.max(a, cover) * 255
  }
  const leafAt = (ox: number, oy: number, x: number, y: number, r: number, turn: number, fold: number) => {
    const light = 0.5 + 0.3 * next()
    const hue = next()
    const inCell = (i: number) => i % size >= ox && i % size < ox + cell && Math.floor(i / size) >= oy && Math.floor(i / size) < oy + cell
    stampLeaf({ size, x: ox + x + 4, y: oy + y - 5, r: r * 1.02, turn, fold }, (i, cover) => {
      if (inCell(i) && data[i * 4 + 3] > 0) data[i * 4] *= 1 - 0.3 * cover
    })
    stampLeaf({ size, x: ox + x, y: oy + y, r, turn, fold }, (i, cover, vein, along) => {
      if (inCell(i)) put(i, light + 0.16 * along - (vein < 0.02 ? 0.2 : 0), hue * 0.7 + 0.3 * along, cover)
    })
  }
  for (let k = 0; k < 3; k++) {
    const ox = (k % 2) * cell
    const oy = Math.floor(k / 2) * cell
    const bend = [0.5, -0.6, 0.15][k]
    const spine = (t: number): [number, number, number] => {
      const turn = bend * (t - 0.4)
      return [cell / 2 + bend * 110 * (t * t - 0.35), cell * (0.04 + 0.66 * t), turn]
    }
    for (let s = 0; s < 420; s++) {
      const [x, y] = spine(s / 420)
      const wide = 3.4 * (1 - 0.6 * (s / 420))
      for (let dy = -4; dy <= 4; dy++)
        for (let dx = -4; dx <= 4; dx++) {
          const cover = clamp(wide + 0.5 - Math.hypot(dx, dy))
          if (cover > 0) put((oy + Math.floor(y) + dy) * size + ox + Math.floor(x) + dx, 0.12, 0.5, cover)
        }
    }
    const pairs = 4
    for (let p = 0; p < pairs; p++)
      for (const side of [-1, 1]) {
        const [x, y, turn] = spine(0.17 + 0.21 * p + 0.05 * next() + (side > 0 ? 0.07 : 0))
        const r = (124 - p * 9) * (0.86 + 0.2 * next())
        const out = turn - side * (1.42 - p * 0.24 + 0.34 * (next() - 0.5))
        leafAt(ox, oy, x - Math.sin(out) * r * 0.72, y + Math.cos(out) * r * 0.72, r, out + 0.3 * (next() - 0.5), 0.78 + 0.22 * next())
      }
    const [x, y, turn] = spine(0.96)
    leafAt(ox, oy, x, y + 26, 118, turn, 0.95)
  }
  leafAt(cell, cell, cell / 2, cell * 0.42, cell * 0.5, 0, 1)
  return data
}
