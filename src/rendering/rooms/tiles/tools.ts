export type Tile = { size: number; data: Uint8Array }
export type Field = Float32Array
export type Paint = (i: number, u: number, v: number) => [number, number, number, number]

export const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x)

export function random(seed: number) {
  let s = seed * 2654435761 + 1013904223
  return () => {
    s = (s ^ (s << 13)) >>> 0
    s = (s ^ (s >>> 17)) >>> 0
    s = (s ^ (s << 5)) >>> 0
    return s / 4294967296
  }
}

export function lattice(size: number, cellsX: number, cellsY: number, seed: number, out: Field, gain: number) {
  const next = random(seed)
  const grid = new Float32Array(cellsX * cellsY)
  for (let i = 0; i < grid.length; i++) grid[i] = next() * 2 - 1
  const xs = new Float32Array(size)
  const x0 = new Int32Array(size)
  const x1 = new Int32Array(size)
  for (let x = 0; x < size; x++) {
    const f = (x / size) * cellsX
    const i = Math.floor(f)
    const t = f - i
    xs[x] = t * t * (3 - 2 * t)
    x0[x] = i % cellsX
    x1[x] = (i + 1) % cellsX
  }
  for (let y = 0; y < size; y++) {
    const f = (y / size) * cellsY
    const j = Math.floor(f)
    const t = f - j
    const ty = t * t * (3 - 2 * t)
    const r0 = (j % cellsY) * cellsX
    const r1 = ((j + 1) % cellsY) * cellsX
    const row = y * size
    for (let x = 0; x < size; x++) {
      const a = grid[r0 + x0[x]]
      const b = grid[r0 + x1[x]]
      const c = grid[r1 + x0[x]]
      const d = grid[r1 + x1[x]]
      const top = a + (b - a) * xs[x]
      out[row + x] += (top + (c + (d - c) * xs[x] - top) * ty) * gain
    }
  }
}

export function noise(size: number, seed: number, cellsX: number, cellsY: number, octaves = 4, falloff = 0.5): Field {
  const out = new Float32Array(size * size)
  let gain = 1
  let total = 0
  for (let o = 0; o < octaves; o++) {
    const cx = Math.min(size, Math.max(1, Math.round(cellsX * 2 ** o)))
    const cy = Math.min(size, Math.max(1, Math.round(cellsY * 2 ** o)))
    lattice(size, cx, cy, seed + o * 17, out, gain)
    total += gain
    gain *= falloff
  }
  for (let i = 0; i < out.length; i++) out[i] /= total
  return out
}

export function paint(size: number, at: Paint): Tile {
  const data = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const i = y * size + x
      const [r, g, b, h] = at(i, x / size, y / size)
      data[i * 4] = clamp(r) * 255
      data[i * 4 + 1] = clamp(g) * 255
      data[i * 4 + 2] = clamp(b) * 255
      data[i * 4 + 3] = clamp(h) * 255
    }
  return { size, data }
}

export function discs(size: number, seed: number, count: number, small: number, large: number) {
  const out = new Float32Array(size * size)
  const next = random(seed)
  for (let k = 0; k < count; k++) {
    const cx = next() * size
    const cy = next() * size
    const r = small + (large - small) * next() * next()
    const reach = Math.ceil(r)
    for (let dy = -reach; dy <= reach; dy++)
      for (let dx = -reach; dx <= reach; dx++) {
        const d = Math.hypot(dx, dy) / r
        if (d >= 1) continue
        const x = (Math.floor(cx + dx) + size) % size
        const y = (Math.floor(cy + dy) + size) % size
        const edge = 1 - d * d
        out[y * size + x] += edge * edge
      }
  }
  return out
}
