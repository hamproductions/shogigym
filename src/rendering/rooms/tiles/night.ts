import { noise, paint, random } from './tools'

export function oak(size: number) {
  const warp = noise(size, 401, 2, 5, 3)
  const fibre = noise(size, 402, 3, 420, 2)
  const tone = noise(size, 403, 2, 4, 3)
  const band = noise(size, 404, 1, 14, 2)
  const next = random(405)
  const edges: number[] = []
  const dark: number[] = []
  for (let at = 0; at < 1;) {
    edges.push(at)
    dark.push(0.3 + 0.7 * next())
    at += [0.012, 0.018, 0.026][Math.floor(next() * 3)] * (0.8 + 0.4 * next())
  }
  const count = edges.length
  const lookup = new Int32Array(size)
  for (let y = 0, k = 0; y < size; y++) {
    while (k + 1 < count && edges[k + 1] <= y / size) k++
    lookup[y] = k
  }
  return paint(size, (i, _, v) => {
    const t = (((v + warp[i] * 0.006) % 1) + 1) % 1
    const k = lookup[Math.min(size - 1, Math.floor(t * size))]
    const width = (k + 1 < count ? edges[k + 1] : 1) - edges[k]
    const within = (t - edges[k]) / width
    const line = within ** 3 * dark[k]
    const lum = 0.93 - 0.065 * line + tone[i] * 0.03 + band[i] * 0.035 + fibre[i] * 0.035
    return [lum, lum * 0.955, lum * 0.87, 0.6 - 0.25 * line + fibre[i] * 0.15]
  })
}

export function kawara(size: number) {
  const cols = 8
  const rows = 8
  const next = random(411)
  const tone = Array.from({ length: cols * rows }, () => next())
  const grit = noise(size, 412, 90, 90, 2, 0.7)
  const stain = noise(size, 413, 3, 3, 3)
  return paint(size, (i, u, v) => {
    const row = Math.floor(v * rows)
    const along = v * rows - row
    const col = Math.floor(u * cols)
    const across = u * cols - col
    const pan = across < 0.7 ? Math.sin((Math.PI * across) / 0.7) : 0
    const roll = across < 0.7 ? 0 : Math.sin((Math.PI * (across - 0.7)) / 0.3)
    const under = Math.exp(-along / 0.07)
    const lip = Math.exp(-(1 - along) / 0.05)
    const side = roll > 0 ? Math.cos((Math.PI * (across - 0.7)) / 0.3) : 0
    const shade = 1 - 0.42 * under - 0.13 * pan + 0.3 * roll * roll + 0.16 * lip - 0.14 * Math.max(side, 0) * roll
    const lum = (0.7 + 0.2 * tone[row * cols + col]) * shade + grit[i] * 0.04 + stain[i] * 0.05
    return [lum * 0.93, lum * 0.97, lum * 1.02, 0.35 - 0.2 * pan + 0.55 * roll + 0.2 * along]
  })
}
