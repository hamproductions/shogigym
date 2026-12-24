import * as THREE from 'three'

export type Ring = [out: number, y: number, crease?: boolean]
export type Bend = (p: THREE.Vector3, angle: number) => void
type Turned = { corner?: number; edge?: [number, number]; bend?: Bend }

const QUARTER = Math.PI / 2
const SIGNS = [
  [1, 1],
  [-1, 1],
  [-1, -1],
  [1, -1],
]

function outline(core: [number, number], corner: number, edge: [number, number]) {
  const points: { x: number; z: number; angle: number }[] = []
  SIGNS.forEach(([sx, sz], k) => {
    for (let i = 0; i <= corner; i++) points.push({ x: sx, z: sz, angle: (k + i / corner) * QUARTER })
    const [nx, nz] = SIGNS[(k + 1) % 4]
    const steps = core[0] + core[1] > 0 ? edge[k % 2] : 1
    for (let i = 1; i < steps; i++) points.push({ x: sx + ((nx - sx) * i) / steps, z: sz + ((nz - sz) * i) / steps, angle: (k + 1) * QUARTER })
  })
  points.push({ ...points[0], angle: 4 * QUARTER })
  return points
}

function sheet(rows: THREE.Vector3[][], along: number[], across: number[]) {
  const columns = across.length
  const position = new Float32Array(rows.length * columns * 3)
  const uv = new Float32Array(rows.length * columns * 2)
  const index: number[] = []
  rows.forEach((row, i) =>
    row.forEach((p, j) => {
      const at = i * columns + j
      p.toArray(position, at * 3)
      uv.set([along[i], across[j]], at * 2)
      if (i + 1 < rows.length && j + 1 < columns) index.push(at, at + columns, at + 1, at + 1, at + columns, at + columns + 1)
    }),
  )
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  const normal = geometry.getAttribute('normal') as THREE.BufferAttribute
  const first = new THREE.Vector3()
  const last = new THREE.Vector3()
  for (let i = 0; i < rows.length; i++) {
    const [a, b] = [i * columns, (i + 1) * columns - 1]
    first.fromBufferAttribute(normal, a).add(last.fromBufferAttribute(normal, b)).normalize()
    normal.setXYZ(a, first.x, first.y, first.z)
    normal.setXYZ(b, first.x, first.y, first.z)
  }
  return geometry
}

export function turn(core: [number, number], rings: Ring[], { corner = 4, edge = [1, 1], bend }: Turned = {}) {
  const points = outline(core, corner, edge)
  const place = ([out, y]: Ring) => {
    const inset = Math.min(out, 0)
    const round = Math.max(out, 0)
    return points.map(({ x, z, angle }) => {
      const p = new THREE.Vector3(x * Math.max(core[0] + inset, 0) + round * Math.cos(angle), y, z * Math.max(core[1] + inset, 0) + round * Math.sin(angle))
      bend?.(p, angle)
      return p
    })
  }
  const rows = rings.map(place)
  const widest = Math.max(...rings.map(([out]) => out), 0)
  const across = [0]
  for (let j = 1; j < points.length; j++) {
    const [a, b] = [points[j - 1], points[j]]
    across.push(across[j - 1] + Math.hypot((b.x - a.x) * core[0], (b.z - a.z) * core[1]) + widest * (b.angle - a.angle))
  }
  const along = [0]
  for (let i = 1; i < rings.length; i++) along.push(along[i - 1] + Math.hypot(rings[i][0] - rings[i - 1][0], rings[i][1] - rings[i - 1][1]))
  const sheets: THREE.BufferGeometry[] = []
  let from = 0
  rings.forEach(([, , crease], i) => {
    if (i <= from || (!crease && i < rings.length - 1)) return
    sheets.push(sheet(rows.slice(from, i + 1), along.slice(from, i + 1), across))
    from = i
  })
  return sheets
}

export const slab = (halfX: number, halfZ: number, radius: number, rings: Ring[], options?: Turned) => turn([halfX - radius, halfZ - radius], rings, options)

export function profile(points: [number, number][], count: number): Ring[] {
  const curve = new THREE.SplineCurve(points.map(([out, y]) => new THREE.Vector2(out, y)))
  return curve.getPoints(count).map((p) => [Math.max(p.x, 0), p.y])
}
