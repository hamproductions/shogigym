import * as THREE from 'three'
import { ramp, rise, type Kit, type P3 } from '../kit'
import { BACK, EDGE, GROUND, HEARTH, LOOK, RIGHT, SEAT, type AutumnLook } from './looks'

function zabuton(kit: Kit, sign: number) {
  const z = sign * SEAT
  const [w, d, h] = [0.6, 0.635, 0.092]
  const n = 20
  const rim = (u: number, v: number) => (Math.max(0, 1 - u ** 6) * Math.max(0, 1 - v ** 6)) ** 0.3
  const spread = (v: number) => 1 + 0.035 * Math.abs(v) ** 3
  const pull = (u: number, v: number) => 1 - 0.27 * Math.max(0, Math.abs(u * v) - 0.78)
  for (const top of [true, false]) {
    const g = new THREE.PlaneGeometry(2, 2, n, n).rotateX(top ? -Math.PI / 2 : Math.PI / 2)
    const position = g.getAttribute('position') as THREE.BufferAttribute
    for (let i = 0; i < position.count; i++) {
      const u = position.getX(i)
      const v = position.getZ(i)
      const edge = rim(u, v)
      const sat = 1 - 0.2 * Math.exp(-(u * u + v * v) / 0.5) - 0.2 * Math.exp(-(u * u + v * v) / 0.01) + 0.03 * Math.sin(5 * u + 2) * Math.sin(4 * v + sign)
      const thick = h * edge * sat
      position.setXYZ(
        i,
        (w / 2) * u * spread(v) * pull(u, v),
        h * 0.2 * edge + 0.01 * (1 - edge) + (top ? thick * 0.8 : -thick * 0.2),
        (d / 2) * v * spread(u) * pull(u, v),
      )
    }
    g.computeVertexNormals()
    kit.add('items', g.translate(0, 0.001, z), LOOK.zabuton, { ao: rise(0, 0.03, 0.6) })
  }
  const seam: P3[] = Array.from({ length: 41 }, (_, k) => {
    const side = Math.floor(k / 10) % 4
    const f = ((k % 10) / 10) * 2 - 1
    const [u, v] = [
      [f, -1],
      [1, f],
      [-f, 1],
      [-1, -f],
    ][side]
    return [0.299 * u * spread(v) * pull(u, v), 0.016, z + 0.3165 * v * spread(u) * pull(u, v)]
  })
  kit.tube('items', LOOK.piping, seam, 0.0048, { sides: 4 })
}

export function enza(kit: Kit, group: string, x: number, z: number, y = 0, r = 0.24) {
  const rings = 7
  for (let k = 0; k < rings; k++) {
    const at = (r * (k + 0.5)) / rings
    const tube = r / rings / 1.75
    const ring = new THREE.TorusGeometry(at, tube, 5, 12 + k * 4).rotateX(Math.PI / 2)
    kit.add(group, ring.translate(x, y + tube * 1.1 + 0.003 * Math.sin(k * 2.3), z), LOOK.enza, {
      wrap: [2 * Math.PI * at, 0.11],
      shade: 0.88 + kit.random() * 0.22,
    })
  }
}

function tea(kit: Kit, sign: number) {
  const x = sign * 0.546
  const z = sign * 0.544
  kit.lathe(
    'items',
    LOOK.tray,
    [
      [0.0001, 0],
      [0.135, 0],
      [0.15, 0.008],
      [0.156, 0.022],
      [0.15, 0.023],
      [0.14, 0.011],
      [0.0001, 0.009],
    ],
    [x, 0.001, z],
    { segments: 40 },
  )
  const cup = (cx: number, cz: number, tall: number) => {
    kit.lathe(
      'items',
      LOOK.cup,
      [
        [0.0001, 0],
        [0.022, 0],
        [0.025, 0.005],
        [0.035, 0.018],
        [0.039, tall * 0.6],
        [0.038, tall],
        [0.0355, tall + 0.001],
        [0.034, tall * 0.6],
        [0.02, 0.012],
        [0.0001, 0.01],
      ],
      [cx, 0.01, cz],
      {
        segments: 24,
        paint: (p, _, tint) => tint.lerp(new THREE.Color(0xf4e8d0), 0.95 * ramp(p.y + 0.006 * Math.sin(Math.atan2(p.z - cz, p.x - cx) * 5), 0.045, 0.055)),
      },
    )
    kit.add('items', new THREE.CircleGeometry(0.0345, 24).rotateX(-Math.PI / 2).translate(cx, 0.01 + tall * 0.82, cz), LOOK.tea)
  }
  cup(x - sign * 0.04, z + sign * 0.03, 0.066)
  const plate: P3 = [x + sign * 0.062, 0.01, z - sign * 0.045]
  kit.lathe(
    'items',
    LOOK.cup,
    [
      [0.0001, 0],
      [0.03, 0],
      [0.05, 0.007],
      [0.049, 0.009],
      [0.03, 0.004],
      [0.0001, 0.004],
    ],
    plate,
    { segments: 28 },
  )
  for (let k = 0; k < 3; k++) {
    const a = k * 2.1 + sign
    chestnut(kit, 'items', [plate[0] + Math.cos(a) * 0.018, 0.026, plate[2] + Math.sin(a) * 0.018], 0.0145, a)
  }
}

function chestnut(kit: Kit, group: string, at: P3, r: number, turn: number) {
  const body = (y0: number, y1: number, look: AutumnLook) =>
    kit.lathe(
      group,
      look,
      Array.from({ length: 5 }, (_, k): [number, number] => {
        const y = y0 + ((y1 - y0) * k) / 4
        return [Math.sqrt(Math.max(0, 1 - y * y)) * (y > 0.4 ? 1 - 0.35 * ((y - 0.4) / 0.6) : 1), y * 0.92]
      }),
      [0, 0, 0],
      { segments: 8 },
    )
  kit.within(
    new THREE.Matrix4()
      .makeRotationFromEuler(new THREE.Euler(1.1, turn, 0.3, 'YXZ'))
      .scale(new THREE.Vector3(r, r, r * 0.8))
      .setPosition(...at),
    () => {
      body(-1, -0.45, { ...LOOK.basket, tint: 0xc09468 })
      body(-0.45, 1.06, LOOK.chestnut)
    },
  )
}

const STEPS = 5

function chest(kit: Kit, k: number) {
  const g = 'pz'
  const deep = 0.44
  const wide = 0.32
  const tall = 0.3
  const x1 = RIGHT - 0.06
  const z0 = BACK - 0.07 - deep
  const b = x1 - k * wide
  const a = b - wide
  const y = (STEPS - k) * tall
  kit.box(g, LOOK.chestDark, [a, 0, z0 + 0.006], [b, y - 0.025, BACK - 0.07], { grain: 'y', ao: rise(0, 0.25, 0.7) })
  kit.box(g, LOOK.chest, [a - 0.018, y - 0.028, z0 - 0.014], [b, y, BACK - 0.07], { bevel: 0.006 })
  for (let row = 0; row < STEPS - k; row++) {
    const y0 = row * tall + 0.02
    const y1 = (row + 1) * tall - 0.036
    const split = (row + k) % 2
    const cells = split
      ? [
          [y0, (y0 + y1) / 2 - 0.004],
          [(y0 + y1) / 2 + 0.004, y1],
        ]
      : [[y0, y1]]
    for (const [lo, hi] of cells) {
      kit.box(g, LOOK.chest, [a + 0.016, lo, z0 - 0.004], [b - 0.016, hi, z0 + 0.01], { bevel: 0.004, shade: 0.85 + kit.random() * 0.3 })
      const ring = new THREE.TorusGeometry(0.019, 0.0028, 6, 16, Math.PI).rotateZ(Math.PI)
      kit.add(g, ring.translate((a + b) / 2, (lo + hi) / 2, z0 - 0.009), LOOK.iron)
      for (const s of [-1, 1])
        kit.add(
          g,
          new THREE.CylinderGeometry(0.0055, 0.0055, 0.006, 8).rotateX(Math.PI / 2).translate((a + b) / 2 + s * 0.019, (lo + hi) / 2, z0 - 0.006),
          LOOK.iron,
        )
    }
    for (const e of [a + 0.004, b - 0.016]) kit.box(g, LOOK.iron, [e, y1 - 0.03, z0 - 0.006], [e + 0.012, y1 + 0.012, z0 + 0.002])
  }
}

export const ANDON: P3 = [1.42, 0.78, BACK - 0.29]

const EMBER = new THREE.Color(0xf08a34)

function andon(kit: Kit) {
  const [x, y, z] = ANDON
  const foot = y - 0.18
  const r = 0.088
  kit.box('pz', LOOK.chestDark, [x - 0.11, foot, z - 0.11], [x + 0.11, foot + 0.02, z + 0.11], { bevel: 0.004 })
  for (let side = 0; side < 4; side++) {
    const paper = new THREE.PlaneGeometry(2 * r, 0.285, 6, 8).translate(0, foot + 0.1875, r).rotateY((side * Math.PI) / 2)
    kit.add('pz', paper.translate(x, 0, z), LOOK.washi, {
      paint: (p, _, tint) => {
        const across = Math.min(Math.abs(p.x - x), Math.abs(p.z - z)) / r
        const near = Math.exp(-(((p.y - y + 0.02) / 0.13) ** 2) - 0.5 * across * across)
        tint.lerp(EMBER, 0.75 * (1 - near)).multiplyScalar(0.34 + 0.72 * near)
      },
    })
  }
  for (const a of [-1, 1]) {
    for (const b of [-1, 1])
      kit.box(
        'pz',
        LOOK.chestDark,
        [x + a * (r + 0.005) - 0.008, foot + 0.01, z + b * (r + 0.005) - 0.008],
        [x + a * (r + 0.005) + 0.008, foot + 0.35, z + b * (r + 0.005) + 0.008],
        { grain: 'y' },
      )
    for (const h of [0.04, 0.32]) {
      kit.box('pz', LOOK.chestDark, [x - r, foot + h, z + a * (r + 0.004) - 0.005], [x + r, foot + h + 0.012, z + a * (r + 0.004) + 0.005])
      kit.box('pz', LOOK.chestDark, [x + a * (r + 0.004) - 0.005, foot + h, z - r], [x + a * (r + 0.004) + 0.005, foot + h + 0.012, z + r], { grain: 'z' })
    }
  }
}

const BASKET = { x: 1.36, z: -2.3 }

function basket(kit: Kit) {
  const { x, z } = BASKET
  kit.lathe(
    'items',
    LOOK.basket,
    [
      [0.0001, 0.004],
      [0.12, 0],
      [0.155, 0.05],
      [0.168, 0.11],
      [0.17, 0.125],
      [0.16, 0.126],
      [0.15, 0.06],
      [0.115, 0.014],
      [0.0001, 0.014],
    ],
    [x, 0, z],
    { segments: 36, ao: rise(0, 0.06, 0.6) },
  )
  kit.add('items', new THREE.TorusGeometry(0.166, 0.0085, 8, 40).rotateX(Math.PI / 2).translate(x, 0.126, z), LOOK.basket, { wrap: [1.04, 0.05] })
}

function chestnuts(kit: Kit, half: number) {
  const { x, z } = BASKET
  for (let k = half * 12; k < half * 12 + 12; k++) {
    const a = k * 2.4
    const far = 0.135 * Math.sqrt((k + 0.5) / 24)
    chestnut(kit, 'items', [x + Math.cos(a) * far, 0.1 + 0.035 * (1 - far / 0.14) + kit.random() * 0.01, z + Math.sin(a) * far], 0.023, a * 1.7)
  }
}

function persimmons(kit: Kit, x: number, z: number, count: number, top: number, seed: number) {
  const step = 0.105
  kit.tube(
    'nz',
    LOOK.cord,
    [
      [x, top, z],
      [x + 0.004, top - count * step * 0.5, z],
      [x, top - count * step - 0.02, z],
    ],
    0.0022,
    { sides: 4 },
  )
  for (let k = 0; k < count; k++) {
    const s = 0.032 + 0.005 * Math.sin(seed * 3 + k * 2)
    const y = top - 0.12 - k * step
    const lean = 0.012 * Math.sin(seed + k * 1.9)
    kit.lathe(
      'nz',
      (k + seed) % 3 ? LOOK.persimmon : LOOK.persimmonDark,
      [
        [0.0001, -1.22 * s],
        [0.32 * s, -1.13 * s],
        [0.64 * s, -0.86 * s],
        [0.88 * s, -0.42 * s],
        [0.98 * s, 0.08 * s],
        [0.86 * s, 0.5 * s],
        [0.52 * s, 0.76 * s],
        [0.0001, 0.8 * s],
      ],
      [x + lean, y, z],
      { segments: 12, ao: (p) => 0.62 + 0.38 * ramp(p.y, y - 1.2 * s, y + 0.5 * s) },
    )
    const calyx = new THREE.CircleGeometry(0.98 * s, 8).rotateX(-Math.PI / 2)
    const rim = calyx.getAttribute('position')
    for (let i = 1; i < rim.count; i++) {
      const long = i % 2 ? 1 : 0.42
      rim.setXYZ(i, rim.getX(i) * long, i % 2 ? -0.3 * s : 0, rim.getZ(i) * long)
    }
    calyx.computeVertexNormals()
    kit.add('nz', calyx.rotateY(seed + k).translate(x + lean, y + 0.84 * s, z), LOOK.calyx)
  }
}

function sandals(kit: Kit) {
  for (const [dx, turn] of [
    [-0.075, 0.08],
    [0.075, -0.12],
  ]) {
    kit.within(new THREE.Matrix4().makeRotationY(turn).setPosition(0.12 + dx, GROUND + 0.215, EDGE - 0.34), () => {
      const sole = new THREE.CylinderGeometry(0.06, 0.056, 0.02, 24).scale(0.82, 1, 2.1)
      kit.add('garden', sole, LOOK.enza, { grain: 'z' })
      for (const s of [-1, 1])
        kit.tube(
          'garden',
          LOOK.rope,
          [
            [0, 0.012, -0.07],
            [s * 0.03, 0.036, -0.02],
            [s * 0.045, 0.012, 0.045],
          ],
          0.0062,
          { sides: 6 },
        )
    })
  }
}

function cushions(kit: Kit) {
  const { x, z, half } = HEARTH
  enza(kit, 'items', x - half - 0.36, z + 0.05)
  enza(kit, 'items', x + half + 0.36, z - 0.12)
}

const drying = [
  [1.3, 9, 1],
  [1.45, 8, 2],
  [1.6, 9, 3],
  [1.75, 7, 4],
  [-2.2, 7, 5],
  [-2.05, 8, 6],
].map(
  ([x, count, seed]) =>
    (kit: Kit) =>
      persimmons(kit, x, EDGE + 0.12, count, 1.95, seed),
)

const both = [1, -1]
export const props = [
  ...both.map((sign) => (kit: Kit) => zabuton(kit, sign)),
  ...both.map((sign) => (kit: Kit) => tea(kit, sign)),
  cushions,
  basket,
  ...[0, 1].map((half) => (kit: Kit) => chestnuts(kit, half)),
  ...drying,
  sandals,
]
export const furniture = [...Array.from({ length: STEPS }, (_, k) => (kit: Kit) => chest(kit, k)), andon]
