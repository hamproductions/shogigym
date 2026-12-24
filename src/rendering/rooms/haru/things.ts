import * as THREE from 'three'
import { ramp, rise, type Kit, type P3 } from '../kit'
import { LOOK, RAIL, SEAT } from './looks'

export const TRAY: [number, number] = [0.56, 0.56]
export const ANDON: [number, number] = [-1.45, 1.45]
export const BELL: P3 = [-0.5, 1.74, -RAIL - 0.02]

const bulge = (t: number) => 1 + 0.035 * Math.abs(t) ** 3

function turnCorners(index: THREE.BufferAttribute, n: number) {
  for (let q = 0; q < n * n; q++) {
    if (q % n < n / 2 !== Math.floor(q / n) < n / 2) continue
    const [a, b, d, c] = [0, 1, 2, 4].map((k) => index.getX(q * 6 + k))
    index.set([a, b, c, a, c, d], q * 6)
  }
}

function cushion(kit: Kit, z: number) {
  const shape = (u: number, v: number, top: boolean): P3 => {
    const rim = Math.max(0, 1 - Math.abs(u) ** 6) ** 0.3 * Math.max(0, 1 - Math.abs(v) ** 6) ** 0.3
    const dent = 0.18 * Math.exp(-(u * u + v * v) / 0.012)
    const seat = 0.2 * Math.exp(-(u * u + v * v) / 0.5) + 0.05 * Math.sin(5 * u + 2) * Math.sin(4 * v + 1)
    const thick = 0.092 * Math.max(0, rim * (1 - seat) - dent * rim)
    return [0.3 * u * bulge(v), 0.0184 * rim + thick * (top ? 0.8 : -0.2), 0.3175 * v * bulge(u)]
  }
  for (const top of [true, false]) {
    const n = top ? 20 : 6
    const g = new THREE.PlaneGeometry(2, 2, n, n).rotateX(top ? -Math.PI / 2 : Math.PI / 2)
    turnCorners(g.index!, n)
    const position = g.getAttribute('position') as THREE.BufferAttribute
    for (let i = 0; i < position.count; i++) position.setXYZ(i, ...shape(position.getX(i), position.getZ(i), top))
    g.computeVertexNormals()
    kit.add('items', g.translate(0, 0.001, z), LOOK.cushion, { ao: rise(0, 0.03, 0.6) })
  }
  const rim: P3[] = Array.from({ length: 29 }, (_, k) => {
    const t = k / 7
    const f = Math.sin((t - Math.floor(t) - 0.5) * Math.PI)
    const [u, v] = [
      [f, -1],
      [1, f],
      [-f, 1],
      [-1, -f],
    ][Math.floor(t) % 4]
    return [0.299 * u * bulge(v), 0.007, z + 0.3165 * v * bulge(u)]
  })
  kit.tube('items', LOOK.piping, rim, 0.0045, { sides: 4 })
  kit.add('items', new THREE.SphereGeometry(0.009, 10, 6).scale(1, 0.5, 1).translate(0, 0.053, z), LOOK.tassel)
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      for (let k = 0; k < 5; k++) {
        const spread = (k - 2) * 0.007
        const start: P3 = [a * 0.303, 0.016, z + b * 0.32]
        kit.tube(
          'items',
          LOOK.tassel,
          [start, [a * 0.32 + spread, 0.01, z + b * 0.336], [a * 0.33 + spread * 1.6, 0.002, z + b * 0.352 - a * b * spread]],
          0.0022,
          {
            sides: 3,
            taper: 0.0012,
          },
        )
      }
}

function tray(kit: Kit, sign: number) {
  const x = sign * TRAY[0]
  const z = sign * TRAY[1]
  kit.lathe(
    'items',
    LOOK.lacquer,
    [
      [0.0001, 0],
      [0.15, 0],
      [0.158, 0.004],
      [0.162, 0.02],
      [0.158, 0.021],
      [0.151, 0.008],
      [0.0001, 0.0075],
    ],
    [x, 0.001, z],
    { segments: 48 },
  )
  kit.lathe(
    'items',
    LOOK.lacquerRed,
    [
      [0.15, 0.0084],
      [0.0001, 0.0079],
    ],
    [x, 0.001, z],
    {
      segments: 48,
      ao: (p) => 0.75 + 0.25 * ramp(Math.hypot(p.x - x, p.z - z), 0.15, 0.1),
    },
  )
  const [cx, cz] = [x + sign * 0.075, z - sign * 0.055]
  kit.lathe(
    'items',
    LOOK.celadon,
    [
      [0.0001, 0],
      [0.022, 0],
      [0.024, 0.005],
      [0.037, 0.03],
      [0.039, 0.052],
      [0.0365, 0.052],
      [0.034, 0.03],
      [0.02, 0.008],
      [0.0001, 0.007],
    ],
    [cx, 0.009, cz],
    { segments: 32, ao: rise(0.009, 0.03, 0.7) },
  )
  kit.add('items', new THREE.CircleGeometry(0.0355, 28).rotateX(-Math.PI / 2).translate(cx, 0.053, cz), LOOK.tea)
  const [px, pz] = [x - sign * 0.045, z + sign * 0.02]
  kit.lathe(
    'items',
    LOOK.porcelain,
    [
      [0.0001, 0],
      [0.05, 0],
      [0.082, 0.009],
      [0.081, 0.011],
      [0.05, 0.004],
      [0.0001, 0.0035],
    ],
    [px, 0.009, pz],
    { segments: 36 },
  )
  for (const [k, turn] of [-0.35, 0.05].entries()) {
    const frame = new THREE.Matrix4().makeRotationY(turn + (sign < 0 ? Math.PI : 0)).setPosition(px + (k - 0.5) * 0.045, 0.0265, pz)
    kit.within(frame, () => {
      kit.add('items', new THREE.CylinderGeometry(0.0016, 0.0016, 0.15, 6).rotateX(Math.PI / 2).translate(0, 0, 0.022), LOOK.bamboo, { grain: 'z' })
      for (const [i, look] of [LOOK.dangoRose, LOOK.dangoWhite, LOOK.dangoGreen].entries())
        kit.add('items', new THREE.SphereGeometry(0.0158, 14, 9).scale(1, 0.94, 1).translate(0, 0, -0.033 + i * 0.0305), look, { ao: rise(-0.016, 0.004, 0.6) })
    })
  }
}

function parasol(kit: Kit) {
  const foot = new THREE.Vector3(0.93, 0.012, -1.66)
  const head = new THREE.Vector3(1.09, 0.5, -RAIL + 0.03)
  const axis = head.clone().sub(foot).normalize()
  const frame = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis)).setPosition(foot)
  kit.within(frame, () => {
    const folds = 26
    const profile: [number, number][] = [
      [0.026, 0.0],
      [0.036, 0.05],
      [0.045, 0.2],
      [0.04, 0.38],
      [0.026, 0.52],
      [0.017, 0.585],
      [0.0001, 0.6],
    ]
    for (let k = 0; k + 1 < profile.length; k++) {
      const at: number[] = []
      const [r0, y0] = profile[k]
      const [r1, y1] = profile[k + 1]
      const point = (r: number, y: number, i: number) => {
        const a = (Math.PI * i) / folds
        const w = r * (i % 2 ? 0.74 : 1)
        return [Math.cos(a) * w, y, Math.sin(a) * w]
      }
      for (let i = 0; i < folds * 2; i++)
        at.push(...point(r0, y0, i), ...point(r1, y1, i), ...point(r0, y0, i + 1), ...point(r1, y1, i), ...point(r1, y1, i + 1), ...point(r0, y0, i + 1))
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3))
      kit.add('items', g, k === 2 ? LOOK.parasolBand : LOOK.parasol, { grain: 'y' })
    }
    kit.add('items', new THREE.CylinderGeometry(0.009, 0.009, 0.2, 8).translate(0, 0.64, 0), LOOK.bamboo, { grain: 'y' })
    kit.lathe(
      'items',
      LOOK.dark,
      [
        [0.02, 0.57],
        [0.021, 0.6],
        [0.012, 0.615],
        [0.0001, 0.616],
      ],
      [0, 0, 0],
      { segments: 14 },
    )
    kit.add('items', new THREE.TorusGeometry(0.043, 0.003, 6, 24).rotateX(Math.PI / 2).translate(0, 0.27, 0), LOOK.tassel)
  })
}

function andon(kit: Kit) {
  const [x, z] = ANDON
  const s = 0.13
  kit.box('items', LOOK.andonWood, [x - s - 0.02, 0, z - s - 0.02], [x + s + 0.02, 0.035, z + s + 0.02], { bevel: 0.006 })
  kit.box('items', LOOK.washi, [x - s + 0.012, 0.07, z - s + 0.012], [x + s - 0.012, 0.54, z + s - 0.012], { ao: rise(0.05, 0.3, 0.8) })
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      kit.box('items', LOOK.andonWood, [x + a * s - 0.009, 0.03, z + b * s - 0.009], [x + a * s + 0.009, 0.58, z + b * s + 0.009], { bevel: 0.002, grain: 'y' })
  for (const y of [0.07, 0.3, 0.54])
    for (const e of [-1, 1]) {
      kit.box('items', LOOK.andonWood, [x - s, y - 0.007, z + e * s - 0.007], [x + s, y + 0.007, z + e * s + 0.007])
      kit.box('items', LOOK.andonWood, [x + e * s - 0.007, y - 0.007, z - s], [x + e * s + 0.007, y + 0.007, z + s], { grain: 'z' })
    }
  const handle: P3[] = [
    [x, 0.57, z - s],
    [x, 0.68, z - s * 0.8],
    [x, 0.71, z],
    [x, 0.68, z + s * 0.8],
    [x, 0.57, z + s],
  ]
  kit.tube('items', LOOK.andonWood, handle, 0.006, { sides: 8 })
}

function bell(kit: Kit) {
  const [x, y, z] = BELL
  const cord = { sides: 5 }
  kit.tube(
    'nz',
    LOOK.dark,
    [
      [x, y + 0.08, z],
      [x, 2.02, z],
      [x, 2.15, z],
    ],
    0.0018,
    cord,
  )
  kit.lathe(
    'nz',
    LOOK.bronze,
    [
      [0.0001, 0.085],
      [0.012, 0.083],
      [0.03, 0.068],
      [0.038, 0.04],
      [0.042, 0.012],
      [0.05, 0],
      [0.046, 0],
      [0.037, 0.012],
      [0.0001, 0.06],
    ],
    [x, y, z],
    { segments: 28 },
  )
  kit.tube(
    'nz',
    LOOK.dark,
    [
      [x, y + 0.05, z],
      [x, y - 0.03, z],
      [x, y - 0.1, z],
    ],
    0.0012,
    cord,
  )
  kit.box('nz', LOOK.strip, [x - 0.022, y - 0.27, z - 0.0008], [x + 0.022, y - 0.1, z + 0.0008], { grain: 'y' })
}

export function things(kit: Kit) {
  for (const sign of [1, -1]) {
    cushion(kit, sign * SEAT)
    tray(kit, sign)
  }
  parasol(kit)
  andon(kit)
  bell(kit)
}
