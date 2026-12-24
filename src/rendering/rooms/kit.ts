import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { MM_PER_SQUARE } from '@/rendering/board3d/framing'
import { LAYER, type TileName } from './tiles'

export const UNIT = 1000 / MM_PER_SQUARE
export const RECEIVER = 1
export const PAPER = 2
export const SWAY = 4
export const FOLIAGE = 8
export const CLOTH = 16

export type Look<T extends string = TileName> = { tile: T; size: number; tint: number; gloss?: number; glow?: number; flags?: number }
export type Shade = (p: THREE.Vector3, n: THREE.Vector3) => number
export type Paint = (p: THREE.Vector3, n: THREE.Vector3, tint: THREE.Color) => void
export type Options = { grain?: 'x' | 'y' | 'z'; shade?: number; ao?: Shade; flags?: number; tint?: THREE.Color; paint?: Paint; wrap?: [number, number] }
export type P3 = [number, number, number]

const AXES = { x: 0, y: 1, z: 2 }
const a = new THREE.Vector3()
const b = new THREE.Vector3()
const c = new THREE.Vector3()
const n = new THREE.Vector3()
const color = new THREE.Color()
const painted = new THREE.Color()

export function ramp(x: number, from: number, to: number) {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)))
  return t * t * (3 - 2 * t)
}

export const rise =
  (y0: number, y1: number, low = 0.55): Shade =>
  (p) =>
    low + (1 - low) * ramp(p.y, y0, y1)

export class Kit {
  private parts = new Map<string, THREE.BufferGeometry[]>()
  private seed = 7
  private frame: THREE.Matrix4 | null = null
  private layers: Record<string, number>

  constructor(layers: Record<string, number> = LAYER) {
    this.layers = layers
  }

  within(frame: THREE.Matrix4, build: () => void) {
    const before = this.frame
    this.frame = before ? before.clone().multiply(frame) : frame
    build()
    this.frame = before
  }

  random() {
    this.seed = (this.seed * 16807) % 2147483647
    return this.seed / 2147483647
  }

  add(group: string, geometry: THREE.BufferGeometry, look: Look<string>, options: Options = {}) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry
    if (!g.getAttribute('normal')) g.computeVertexNormals()
    const position = g.getAttribute('position') as THREE.BufferAttribute
    const normal = g.getAttribute('normal') as THREE.BufferAttribute
    const count = position.count
    const uv = new Float32Array(count * 2)
    const tint = new Float32Array(count * 4)
    const mat = new Float32Array(count * 4)
    const grain = AXES[options.grain ?? 'x']
    const base = options.tint ?? color.set(look.tint)
    const shade = options.shade ?? 1
    const flags = (look.flags ?? 0) | (options.flags ?? 0)
    const own = options.wrap ? (g.getAttribute('uv') as THREE.BufferAttribute) : null
    for (let i = 0; i < count; i += 3) {
      a.fromBufferAttribute(position, i)
      b.fromBufferAttribute(position, i + 1)
      c.fromBufferAttribute(position, i + 2)
      n.subVectors(b, a).cross(c.sub(a))
      const k = Math.abs(n.x) > Math.abs(n.y) ? (Math.abs(n.x) > Math.abs(n.z) ? 0 : 2) : Math.abs(n.y) > Math.abs(n.z) ? 1 : 2
      const rest = [0, 1, 2].filter((axis) => axis !== k)
      const u = rest.includes(grain) ? grain : rest[0]
      const v = rest.find((axis) => axis !== u)!
      for (let j = i; j < i + 3; j++) {
        a.fromBufferAttribute(position, j)
        n.fromBufferAttribute(normal, j)
        uv[j * 2] = own ? (own.getX(j) * options.wrap![0]) / look.size : a.getComponent(u) / look.size
        uv[j * 2 + 1] = own ? (own.getY(j) * options.wrap![1]) / look.size : a.getComponent(v) / look.size
        painted.copy(base)
        options.paint?.(a, n, painted)
        tint.set([painted.r * shade, painted.g * shade, painted.b * shade, options.ao ? options.ao(a, n) : 1], j * 4)
        mat.set([this.layers[look.tile], look.gloss ?? 0, look.glow ?? 0, flags], j * 4)
      }
    }
    const out = new THREE.BufferGeometry()
    out.setAttribute('position', position)
    out.setAttribute('normal', normal)
    out.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    out.setAttribute('aTint', new THREE.BufferAttribute(tint, 4))
    out.setAttribute('aMat', new THREE.BufferAttribute(mat, 4))
    if (this.frame) out.applyMatrix4(this.frame)
    out.scale(UNIT, UNIT, UNIT)
    const list = this.parts.get(group)
    if (list) list.push(out)
    else this.parts.set(group, [out])
  }

  box(group: string, look: Look<string>, lo: P3, hi: P3, options: Options & { bevel?: number } = {}) {
    const size = [Math.abs(hi[0] - lo[0]), Math.abs(hi[1] - lo[1]), Math.abs(hi[2] - lo[2])]
    const bevel = Math.min(options.bevel ?? 0, 0.45 * Math.min(...size))
    const geometry = bevel > 0 ? new RoundedBoxGeometry(size[0], size[1], size[2], 1, bevel) : new THREE.BoxGeometry(size[0], size[1], size[2])
    this.add(group, geometry.translate((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2), look, options)
  }

  lathe(group: string, look: Look<string>, profile: [number, number][], at: P3, options: Options & { segments?: number } = {}) {
    const points = profile.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.00001), y))
    const girth = 2 * Math.PI * Math.max(...points.map((point) => point.x))
    const length = points.reduce((sum, point, i) => (i ? sum + point.distanceTo(points[i - 1]) : 0), 0)
    this.add(group, new THREE.LatheGeometry(points, options.segments ?? 24).translate(at[0], at[1], at[2]), look, { wrap: [girth, length], ...options })
  }

  tube(group: string, look: Look<string>, path: P3[], radius: number, options: Options & { sides?: number; taper?: number } = {}) {
    const curve = new THREE.CatmullRomCurve3(path.map((p) => new THREE.Vector3(...p)))
    const geometry = new THREE.TubeGeometry(curve, Math.max(2, (path.length - 1) * 3), radius, options.sides ?? 6, false)
    if (options.taper !== undefined) taper(geometry, curve, radius, options.taper)
    this.add(group, geometry, look, { wrap: [curve.getLength(), 2 * Math.PI * radius], ...options })
  }

  async meshesInTurns(material: THREE.Material, rest: () => Promise<void>) {
    const out: Record<string, THREE.Mesh> = {}
    for (const [group, list] of this.parts) {
      out[group] = new THREE.Mesh(mergeGeometries(list), material)
      await rest()
    }
    this.parts.clear()
    return out
  }
}

function taper(geometry: THREE.TubeGeometry, curve: THREE.Curve<THREE.Vector3>, radius: number, end: number) {
  const position = geometry.getAttribute('position') as THREE.BufferAttribute
  const rows = geometry.parameters.tubularSegments + 1
  const ring = geometry.parameters.radialSegments + 1
  for (let i = 0; i < rows; i++) {
    const centre = curve.getPointAt(i / (rows - 1))
    const k = 1 + (end / radius - 1) * (i / (rows - 1))
    for (let j = 0; j < ring; j++) {
      const index = i * ring + j
      a.fromBufferAttribute(position, index).sub(centre).multiplyScalar(k).add(centre)
      position.setXYZ(index, a.x, a.y, a.z)
    }
  }
}
