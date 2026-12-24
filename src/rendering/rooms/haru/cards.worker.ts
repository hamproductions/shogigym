import { clamp, random } from '../tiles/tools'

type Canvas = { size: number; rgb: Float32Array; alpha: Float32Array }
type Bloom = { x: number; y: number; r: number; turn: number; squash: number; lean: number; lum: number; rose: number; core?: number }

const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

function stamp(to: Canvas, cx: number, cy: number, reach: number, at: (dx: number, dy: number) => [number, number, number, number] | null) {
  const { size } = to
  const x0 = Math.max(1, Math.floor((cx - reach) * size))
  const x1 = Math.min(size - 2, Math.ceil((cx + reach) * size))
  const y0 = Math.max(1, Math.floor((cy - reach) * size))
  const y1 = Math.min(size - 2, Math.ceil((cy + reach) * size))
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const drawn = at((x + 0.5) / size - cx, (y + 0.5) / size - cy)
      if (!drawn || drawn[3] <= 0) continue
      const i = y * size + x
      const k = drawn[3]
      for (let c = 0; c < 3; c++) to.rgb[i * 3 + c] += (drawn[c] - to.rgb[i * 3 + c]) * k
      to.alpha[i] += (1 - to.alpha[i]) * k
    }
}

function flower(to: Canvas, { x, y, r, turn, squash, lean, lum, rose, core = 1 }: Bloom) {
  const cos = Math.cos(lean)
  const sin = Math.sin(lean)
  const soft = 1.2 / (to.size * r)
  stamp(to, x, y, r * 1.05, (dx, dy) => {
    const u = (dx * cos + dy * sin) / r
    const v = (-dx * sin + dy * cos) / (r * squash)
    const d = Math.hypot(u, v)
    if (d > 1.05) return null
    const a = ((((Math.atan2(v, u) + turn) / (2 * Math.PI)) * 5) % 5) + 5
    const petal = Math.abs((a % 1) - 0.5)
    const side = petal * 2
    const edge = 0.98 - 0.42 * side ** 3.2 - 0.13 * Math.exp(-((petal / 0.07) ** 2))
    const cover = 1 - smooth(edge - soft, edge + soft, d)
    if (cover <= 0) return null
    const fold = 0.13 * smooth(0.6, 1, side) * smooth(0.15, 0.5, d)
    const heart = core * Math.exp(-((d / 0.24) ** 2))
    const blush = 0.28 * Math.exp(-((d / 0.5) ** 2)) + rose
    const spark = Math.abs(((a * 2) % 1) - 0.5) < 0.12 && d > 0.16 && d < 0.4 ? 0.35 : 0
    const l = lum * (1 - fold) * (0.93 + 0.09 * d)
    return [
      l * (1 - 0.03 * blush - 0.2 * heart),
      l * (0.955 - 0.3 * blush - 0.52 * heart - 0.12 * spark),
      l * (0.965 - 0.17 * blush - 0.36 * heart - 0.2 * spark),
      cover,
    ]
  })
}

const twig = (to: Canvas, x0: number, y0: number, x1: number, y1: number, w: number, color: [number, number, number]) => {
  const length = Math.hypot(x1 - x0, y1 - y0)
  for (let s = 0; s <= length; s += w * 0.5) {
    const t = s / length
    stamp(to, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, w, (dx, dy) => [...color, 1 - smooth(w * 0.6, w, Math.hypot(dx, dy))] as [number, number, number, number])
  }
}

function leaf(to: Canvas, x: number, y: number, r: number, turn: number, thin: number, color: [number, number, number]) {
  const cos = Math.cos(turn)
  const sin = Math.sin(turn)
  stamp(to, x, y, r, (dx, dy) => {
    const u = (dx * cos + dy * sin) / r
    const v = (-dx * sin + dy * cos) / r
    const width = thin * (1 - u * u) ** 0.8
    const cover = 1 - smooth(width - 0.05, width + 0.03, Math.abs(v))
    const vein = 1 - 0.16 * Math.exp(-((v / 0.04) ** 2)) + 0.1 * Math.sign(v)
    return cover > 0 ? [color[0] * vein, color[1] * vein, color[2] * vein, cover] : null
  })
}

function blank(size: number, [r, g, b]: [number, number, number]): Canvas {
  const rgb = new Float32Array(size * size * 3)
  for (let i = 0; i < size * size; i++) rgb.set([r, g, b], i * 3)
  return { size, rgb, alpha: new Float32Array(size * size) }
}

function sprig(size: number, seed: number, count: number, r: number, spread: number) {
  const to = blank(size, [0.95, 0.78, 0.83])
  const next = random(seed)
  const spots = Array.from({ length: count }, (_, k) => {
    const angle = k * 2.4 + next() * 0.7
    const far = spread * Math.sqrt((k + 0.4) / count)
    return { x: 0.5 + Math.cos(angle) * far, y: 0.5 + Math.sin(angle) * far * 0.86 }
  }).reverse()
  for (const { x, y } of spots) if (next() < 0.5) twig(to, 0.5, 0.5, x, y, 0.008, [0.42, 0.3, 0.24])
  for (let k = 0; k < 5; k++) {
    const angle = next() * 6.28
    leaf(to, 0.5 + Math.cos(angle) * spread * 1.02, 0.5 + Math.sin(angle) * spread * 0.95, r * 0.8, angle, 0.26, [0.62, 0.42, 0.26])
  }
  spots.forEach(({ x, y }, k) => {
    const depth = k / count
    const lean = Math.atan2(y - 0.5, x - 0.5)
    const off = Math.hypot(x - 0.5, y - 0.5) / spread
    const size1 = r * (0.8 + 0.35 * next())
    flower(to, { x, y, r: size1, turn: next() * 6.28, squash: 1, lean, lum: 0.7 + 0.3 * depth, rose: 0.42 * (1 - depth) + next() * 0.14 })
    if (off > 0.75 && next() < 0.5) {
      const bud = off * spread + r * 1.1
      leaf(to, 0.5 + Math.cos(lean) * bud, 0.5 + Math.sin(lean) * bud, r * 0.42, lean, 0.55, [0.93, 0.5, 0.6])
    }
  })
  return to
}

function cloud(size: number, seed: number) {
  const to = blank(size, [0.94, 0.76, 0.82])
  const next = random(seed)
  const lobes = Array.from({ length: 7 }, (_, k) => {
    const angle = (k / 7) * 6.28 + next()
    const far = k ? 0.12 + 0.11 * next() : 0
    return { x: 0.5 + Math.cos(angle) * far, y: 0.5 + Math.sin(angle) * far * 0.85, r: 0.13 + 0.07 * next() }
  })
  const blooms: Bloom[] = []
  for (let k = 0; k < 360; k++) {
    const lobe = lobes[Math.floor(next() * lobes.length)]
    const angle = next() * 6.28
    const far = Math.sqrt(next()) * lobe.r * (next() < 0.22 ? 1.55 : 0.95)
    const x = lobe.x + Math.cos(angle) * far
    const y = lobe.y + Math.sin(angle) * far
    const front = k / 360
    const high = clamp((lobe.y + lobe.r - y) / (2 * lobe.r))
    const r = 0.024 + 0.016 * next()
    if (Math.hypot(x - 0.5, y - 0.5) > 0.49 - r) continue
    const lum = 0.7 + 0.15 * front + 0.15 * high + 0.06 * (next() - 0.5)
    blooms.push({
      x,
      y,
      r,
      turn: next() * 6.28,
      squash: 0.62 + 0.38 * next(),
      lean: next() * 3.14,
      lum: Math.min(1, lum),
      rose: 0.45 * (1 - lum) + 0.1 * next(),
      core: 0.26,
    })
  }
  for (const bloom of blooms) flower(to, bloom)
  return to
}

function leaves(size: number, seed: number) {
  const to = blank(size, [0.6, 0.72, 0.42])
  const next = random(seed)
  for (let k = 0; k < 620; k++) {
    const angle = next() * 6.28
    const far = 0.4 * Math.sqrt(next()) * (0.75 + 0.25 * Math.sin(angle * 5 + seed))
    const front = k / 620
    const l = 0.5 + 0.5 * front - 0.12 * Math.sin(angle) + 0.1 * (next() - 0.5)
    leaf(to, 0.5 + Math.cos(angle) * far, 0.5 + Math.sin(angle) * far * 0.8, 0.024 + 0.018 * next(), next() * 6.28, 0.34, [l * 0.82, l, l * 0.6])
  }
  return to
}

self.onmessage = (event: MessageEvent<number>) => {
  const size = event.data
  const sheets = [sprig(size, 601, 15, 0.125, 0.33), sprig(size, 602, 9, 0.14, 0.27), cloud(size, 603), cloud(size, 604), leaves(size, 605)]
  const data = new Uint8Array(size * size * 4 * sheets.length)
  sheets.forEach(({ rgb, alpha }, layer) => {
    for (let i = 0; i < size * size; i++) {
      const at = (layer * size * size + i) * 4
      for (let c = 0; c < 3; c++) data[at + c] = 255 * clamp(rgb[i * 3 + c])
      data[at + 3] = 255 * clamp(alpha[i])
    }
  })
  self.postMessage(data, { transfer: [data.buffer] })
}
