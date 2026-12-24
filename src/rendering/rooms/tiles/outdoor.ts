import { clamp, noise, paint, random } from './tools'

export function moss(size: number) {
  const clump = noise(size, 61, 18, 18, 4, 0.6)
  const fine = noise(size, 62, 140, 140, 2)
  const hue = noise(size, 63, 5, 5, 3)
  const bare = noise(size, 64, 3, 3, 4, 0.55)
  const grit = noise(size, 65, 90, 90, 2, 0.7)
  return paint(size, (i) => {
    const earth = clamp((bare[i] - 0.12) * 5 + clump[i] * 0.8)
    const lum = 0.5 + clump[i] * 0.22 + fine[i] * 0.14
    const t = clamp(0.5 + hue[i] * 0.9)
    const green = [(0.42 + 0.2 * t) * lum, (0.6 + 0.08 * t) * lum, (0.26 + 0.04 * t) * lum]
    const soil = 0.42 + grit[i] * 0.1
    return [
      green[0] + (soil * 0.95 - green[0]) * earth,
      green[1] + (soil * 0.8 - green[1]) * earth,
      green[2] + (soil * 0.62 - green[2]) * earth,
      0.55 + clump[i] * 0.4 + fine[i] * 0.2 - earth * 0.35,
    ]
  })
}

export function stone(size: number) {
  const grain = noise(size, 72, 180, 180, 2, 0.7)
  const cloud = noise(size, 73, 5, 5, 4)
  const lichen = noise(size, 74, 9, 9, 3)
  const next = random(71)
  return paint(size, (i) => {
    const r = next()
    const speck = r > 0.992 ? -0.16 : r > 0.984 ? 0.08 : 0
    const lum = 0.78 + grain[i] * 0.09 + cloud[i] * 0.1 + speck
    const patch = clamp((lichen[i] - 0.25) * 4)
    return [lum * (1 - 0.1 * patch), lum * (0.99 - 0.02 * patch), lum * (0.96 - 0.14 * patch), 0.5 + grain[i] * 0.4 + cloud[i] * 0.3]
  })
}

export function bambooFence(size: number) {
  const canes = 16
  const next = random(151)
  const tone = Array.from({ length: canes }, () => 0.85 + next() * 0.2)
  const nodes = Array.from({ length: canes }, () => [next(), next(), next()])
  const streak = noise(size, 152, 4, 200, 3)
  return paint(size, (i, u, v) => {
    const row = Math.floor(v * canes)
    const within = v * canes - row
    const round = Math.pow(Math.sin(Math.PI * within), 0.7)
    let node = 0
    for (const at of nodes[row]) {
      const d = ((u - at + 1.5) % 1) - 0.5
      node += Math.exp(-(d * d) / 0.00002)
    }
    const lum = (0.45 + 0.55 * round) * tone[row] * (1 - 0.45 * clamp(node)) + streak[i] * 0.04
    return [lum, lum * 0.9, lum * 0.68, round]
  })
}

export function bark(size: number) {
  const ridge = noise(size, 161, 3, 40, 4, 0.6)
  const fine = noise(size, 162, 60, 200, 2)
  return paint(size, (i) => {
    const r = Math.abs(ridge[i]) * 2
    const lum = 0.55 + r * 0.35 + fine[i] * 0.08
    return [lum, lum * 0.95, lum * 0.88, r]
  })
}

export function flat(size: number) {
  return paint(size, () => [1, 1, 1, 0.5])
}
