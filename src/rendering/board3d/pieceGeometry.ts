import * as THREE from 'three'
import type { PieceFinish } from '@/appearance/settings'
import { piecePolygon, type Poly } from '@/rendering/koma'
import { komaDepth, komaTaper, komaWidth } from './dimensions'
import { finishMask } from './relief'
import { cacheResource, evictResource } from './resources'
import { onFaceTexturesCleared, recall } from './textures'

const RIM = 0.025

const pieceShape = (scale: number) => new THREE.Shape(piecePolygon(scale).map(([x, y]) => new THREE.Vector2(x, y)))

const thinned = (scale: number, v: number) => 1 - (1 - komaTaper(scale)) * Math.min(1, Math.max(0, v))

function inside(poly: Poly, x: number, y: number) {
  let hit = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit
  }
  return hit
}

function nearestOnPolygon(poly: Poly, x: number, y: number): [number, number] {
  let best: [number, number] = poly[0]
  let bestD = Infinity
  for (let i = 0; i < poly.length; i++) {
    const [ax, ay] = poly[i]
    const [bx, by] = poly[(i + 1) % poly.length]
    const dx = bx - ax
    const dy = by - ay
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)))
    const px = ax + t * dx
    const py = ay + t * dy
    const d = (px - x) ** 2 + (py - y) ** 2
    if (d < bestD) {
      bestD = d
      best = [px, py]
    }
  }
  return best
}

const cached = (make: (scale: number) => THREE.BufferGeometry) => {
  const known = new Map<number, THREE.BufferGeometry>()
  return (scale: number) => {
    let geometry = known.get(scale)
    if (!geometry) known.set(scale, (geometry = cacheResource(make(scale))))
    return geometry
  }
}

function shell(scale: number) {
  const depth = komaDepth(scale)
  const geometry = new THREE.ExtrudeGeometry(pieceShape(scale), {
    depth,
    bevelEnabled: true,
    bevelThickness: RIM,
    bevelSize: RIM,
    bevelSegments: 2,
  })
  const pos = geometry.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setZ(i, pos.getZ(i) * thinned(scale, pos.getY(i) / scale + 0.5))
  geometry.computeVertexNormals()
  geometry.rotateX(-Math.PI / 2)
  return geometry
}

export const pieceBody = cached((scale) => {
  const whole = shell(scale)
  const { start, count } = whole.groups.find((group) => group.materialIndex === 1)!
  const walls = new THREE.BufferGeometry()
  for (const name of ['position', 'normal'])
    walls.setAttribute(name, new THREE.BufferAttribute((whole.attributes[name].array as Float32Array).slice(start * 3, (start + count) * 3), 3))
  whole.dispose()
  return walls
})

export const glassBody = cached((scale) => shell(scale).translate(0, 0.026, 0))

function fan(scale: number, height: (v: number) => number, under: boolean) {
  const poly = piecePolygon(scale)
  const w = komaWidth(scale)
  const outline = under ? [...poly].reverse() : poly
  const points: Poly = [[0, -0.04 * scale], ...outline]
  const side = under ? -1 : 1
  return {
    position: points.flatMap(([x, y]) => [x, height(y / scale + 0.5), -y]),
    uv: points.flatMap(([x, y]) => [0.5 + (side * x) / w, y / scale + 0.5]),
    inset: points.map((_, i) => (i ? 0 : 1)),
    index: outline.flatMap((_, i) => [0, i + 1, ((i + 1) % outline.length) + 1]),
  }
}

function fans(...parts: ReturnType<typeof fan>[]) {
  const geometry = new THREE.BufferGeometry()
  const all = (name: 'position' | 'uv' | 'inset') => parts.flatMap((part) => part[name])
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(all('position'), 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(all('uv'), 2))
  geometry.setAttribute('inset', new THREE.Float32BufferAttribute(all('inset'), 1))
  let first = 0
  const index: number[] = []
  for (const part of parts) {
    index.push(...part.index.map((i) => i + first))
    first += part.inset.length
  }
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return geometry
}

const topFan = (scale: number, lift: number) => fan(scale, (v) => (komaDepth(scale) + lift) * thinned(scale, v), false)

export const pieceFaces = cached((scale) =>
  fans(
    topFan(scale, RIM),
    fan(scale, (v) => -RIM * thinned(scale, v), true),
  ),
)
export const flatTop = cached((scale) => fans(topFan(scale, 0.024)))
export const pieceBottom = cached((scale) => fans(fan(scale, () => -0.02, true)))

let TOP_LIMIT = 48
export const setTopCacheLimit = (n: number) => {
  TOP_LIMIT = n
}
const topCache = new Map<object, Map<string, THREE.BufferGeometry>>()

const disposeTops = (tops: Map<string, THREE.BufferGeometry>) => tops.forEach(evictResource)

onFaceTexturesCleared(() => {
  topCache.forEach(disposeTops)
  topCache.clear()
})

export function carvedTop(scale: number, map: THREE.Texture, segments: number, { relief: depth, kind }: { relief: number; kind: PieceFinish }) {
  if (!depth) return flatTop(scale)
  const glyph = map.userData.glyphCanvas ?? map
  let tops = recall(topCache, glyph)
  if (!tops) {
    topCache.set(glyph, (tops = new Map()))
    if (topCache.size > TOP_LIMIT) {
      const [oldKey, old] = topCache.entries().next().value!
      topCache.delete(oldKey)
      disposeTops(old)
    }
  }
  const key = `${scale}|${depth}|${segments}|${kind}`
  const known = tops.get(key)
  if (known) return known
  const ink = finishMask(map, kind)
  const relief = depth * scale
  const w = komaWidth(scale)
  const poly = piecePolygon(scale)
  const top = komaDepth(scale) + 0.024
  const n = segments
  const positions: number[] = []
  const uvs: number[] = []
  for (let j = 0; j <= n; j++)
    for (let i = 0; i <= n; i++) {
      let x = -w / 2 + (w * i) / n
      let y = -scale / 2 + (scale * j) / n
      if (!inside(poly, x, y)) [x, y] = nearestOnPolygon(poly, x, y)
      const u = x / w + 0.5
      const v = y / scale + 0.5
      positions.push(x, y, top * thinned(scale, v) + ink(u, v) * relief)
      uvs.push(u, v)
    }
  const index: number[] = []
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const a = j * (n + 1) + i
      index.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1)
    }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  geometry.rotateX(-Math.PI / 2)
  tops.set(key, cacheResource(geometry))
  return geometry
}
