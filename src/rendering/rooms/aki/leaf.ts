const LOBES = [
  [0, 1, 0.34],
  [0.66, 0.95, 0.32],
  [-0.66, 0.95, 0.32],
  [1.32, 0.76, 0.27],
  [-1.32, 0.76, 0.27],
  [2.02, 0.42, 0.18],
  [-2.02, 0.42, 0.18],
].map(([turn, length, width]) => ({ sin: Math.sin(turn), cos: Math.cos(turn), length, width }))

export type LeafPoint = { inside: number; vein: number }

export function mapleLeaf(x: number, y: number, out: LeafPoint) {
  let inside = 0.13 - Math.hypot(x, y)
  let vein = 1
  for (const { sin, cos, length, width } of LOBES) {
    const t = (x * sin + y * cos) / length
    if (t <= 0 || t >= 1) continue
    const s = Math.abs(x * cos - y * sin)
    const edge = width * Math.pow(t, 0.62) * Math.pow(1 - t, 0.8) * (0.9 + 0.2 * ((t * 8.5) % 1))
    if (edge - s > inside) inside = edge - s
    if (s < vein && s < edge) vein = s
  }
  if (y < 0 && y > -0.62) inside = Math.max(inside, 0.018 - Math.abs(x - 0.06 * y * y))
  out.inside = inside
  out.vein = vein
  return out
}

export type Stamp = { size: number; x: number; y: number; r: number; turn: number; fold?: number; wrap?: boolean }

export function stampLeaf({ size, x: cx, y: cy, r, turn, fold = 1, wrap }: Stamp, dot: (i: number, cover: number, vein: number, along: number) => void) {
  const reach = Math.ceil(r * 1.05)
  const sin = Math.sin(turn)
  const cos = Math.cos(turn)
  const at: LeafPoint = { inside: 0, vein: 0 }
  for (let dy = -reach; dy <= reach; dy++)
    for (let dx = -reach; dx <= reach; dx++) {
      const x = (dx * cos + dy * sin) / r / fold
      const y = (-dx * sin + dy * cos) / r
      mapleLeaf(x, y, at)
      const cover = Math.min(1, at.inside * r + 0.5)
      if (cover <= 0) continue
      let px = Math.floor(cx + dx)
      let py = Math.floor(cy + dy)
      if (wrap) {
        px = (px + size) % size
        py = (py + size) % size
      } else if (px < 0 || py < 0 || px >= size || py >= size) continue
      dot(py * size + px, cover, at.vein, Math.hypot(x, y))
    }
}
