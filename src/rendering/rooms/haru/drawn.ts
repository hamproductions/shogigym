import { clamp, noise, paint, random } from '../tiles/tools'

export function shingle(size: number) {
  const rows = 12
  const cols = 14
  const next = random(511)
  const tone = Array.from({ length: rows * cols }, () => next())
  const slip = Array.from({ length: rows * cols }, () => next())
  const fibre = noise(size, 512, 320, 6, 3)
  const stain = noise(size, 513, 4, 4, 3)
  return paint(size, (i, u, v) => {
    const row = Math.floor(v * rows)
    const x = u * cols + (row % 2) * 0.5
    const col = Math.floor(x) % cols
    const at = row * cols + col
    const across = x - Math.floor(x)
    const along = clamp(v * rows - row + (slip[at] - 0.5) * 0.12)
    const gap = Math.exp(-Math.min(across, 1 - across) / 0.025)
    const lip = Math.exp(-along / 0.09)
    const lum = (0.7 + 0.24 * tone[at]) * (1 - 0.5 * gap) * (1 - 0.5 * lip) + fibre[i] * 0.07 + stain[i] * 0.06
    return [lum, lum * 0.96, lum * 0.89, 0.3 + 0.6 * along - 0.3 * gap]
  })
}

export function grass(size: number) {
  const blade = noise(size, 521, 150, 40, 3, 0.6)
  const tuft = noise(size, 522, 16, 16, 4, 0.55)
  const hue = noise(size, 523, 5, 5, 3)
  const next = random(524)
  return paint(size, (i) => {
    const lum = 0.86 + tuft[i] * 0.22 + blade[i] * 0.24
    const t = clamp(0.5 + hue[i])
    const daisy = next() > 0.996 ? 0.7 : 0
    const green = [(0.62 + 0.18 * t) * lum, (0.86 + 0.04 * t) * lum, (0.36 + 0.06 * t) * lum]
    return [green[0] + (1 - green[0]) * daisy, green[1] + (0.98 - green[1]) * daisy, green[2] + (0.92 - green[2]) * daisy, 0.5 + tuft[i] * 0.4 + blade[i] * 0.4]
  })
}
