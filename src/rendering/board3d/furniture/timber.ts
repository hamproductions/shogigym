import * as THREE from 'three'

type Axis = 'x' | 'y' | 'z'
type Point = [number, number, number]
export type Shade = (p: THREE.Vector3, n: THREE.Vector3) => number
export type Cut = {
  tint: THREE.Color
  grain?: Axis
  at?: Point
  shade?: Shade
  wrap?: boolean
  end?: number
  shift?: [number, number]
  uv?: (p: THREE.Vector3, n: THREE.Vector3) => [number, number]
}

export const mm = (n: number) => n / 35.2
export const TILE = mm(160)

const AXES = { x: 0, y: 1, z: 2 }
const a = new THREE.Vector3()
const b = new THREE.Vector3()
const c = new THREE.Vector3()

export const rgb = ([r, g, b]: [number, number, number], strength = 1) =>
  new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace).multiplyScalar(strength)

export class Timber {
  private position: number[] = []
  private normal: number[] = []
  private uv: number[] = []
  private color: number[] = []

  add(sheets: THREE.BufferGeometry | THREE.BufferGeometry[], { tint, grain = 'x', at = [0, 0, 0], shade, wrap, end = 0.8, shift = [0, 0], uv }: Cut) {
    const g = AXES[grain]
    for (const sheet of [sheets].flat()) {
      const flat = sheet.index ? sheet.toNonIndexed() : sheet
      const position = flat.getAttribute('position') as THREE.BufferAttribute
      const normal = flat.getAttribute('normal') as THREE.BufferAttribute
      const own = flat.getAttribute('uv') as THREE.BufferAttribute
      const face = new THREE.Vector3()
      for (let i = 0; i < position.count; i += 3) {
        a.fromBufferAttribute(position, i)
        b.fromBufferAttribute(position, i + 1)
        c.fromBufferAttribute(position, i + 2)
        face.subVectors(b, a).cross(c.sub(a))
        if (face.lengthSq() < 1e-14) continue
        face.normalize()
        const size = [Math.abs(face.x), Math.abs(face.y), Math.abs(face.z)]
        const k = size.indexOf(Math.max(...size))
        const u = k === g ? (g === 1 ? 0 : 1) : g
        const v = 3 - k - u
        for (let j = i; j < i + 3; j++) {
          a.fromBufferAttribute(position, j)
          b.fromBufferAttribute(normal, j)
          const light = (shade?.(a, b) ?? 1) * (k === g && !wrap ? end : 1)
          const mapped = uv?.(a, face) ?? (wrap ? [own.getX(j) / TILE, own.getY(j) / TILE] : [a.getComponent(u) / TILE, a.getComponent(v) / TILE])
          this.position.push(a.x + at[0], a.y + at[1], a.z + at[2])
          this.normal.push(b.x, b.y, b.z)
          this.uv.push(mapped[0] + shift[0], mapped[1] + shift[1])
          this.color.push(tint.r * light, tint.g * light, tint.b * light)
        }
      }
      if (flat !== sheet) flat.dispose()
      sheet.dispose()
    }
    return this
  }

  copies(places: { at: Point; shift: [number, number] }[]) {
    const one = { position: this.position, normal: this.normal, uv: this.uv, color: this.color }
    this.position = places.flatMap(({ at }) => one.position.map((n, i) => n + at[i % 3]))
    this.uv = places.flatMap(({ shift }) => one.uv.map((n, i) => n + shift[i % 2]))
    this.normal = places.flatMap(() => one.normal)
    this.color = places.flatMap(() => one.color)
    return this
  }

  get count() {
    return this.position.length / 3
  }

  build() {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.position, 3))
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(this.normal, 3))
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2))
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.color, 3))
    geometry.computeBoundingBox()
    return geometry
  }
}
