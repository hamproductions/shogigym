import * as THREE from 'three'
import { ramp, rise, type Kit, type P3 } from '../kit'
import { ikebana, scroll, shelfThings } from './alcoveThings'
import { LOOK, SEAT } from './looks'

function cushion(w: number, d: number, h: number, n = 24) {
  const tufts = [
    [0, 0],
    [-0.46, -0.46],
    [0.46, -0.46],
    [-0.46, 0.46],
    [0.46, 0.46],
  ]
  const shape = (u: number, v: number, top: boolean): P3 => {
    const rim = Math.max(0, 1 - Math.abs(u) ** 6) ** 0.3 * Math.max(0, 1 - Math.abs(v) ** 6) ** 0.3
    const dent = tufts.reduce((sum, [a, b]) => sum + 0.16 * Math.exp(-((u - a) ** 2 + (v - b) ** 2) / 0.012), 0)
    const seat = 0.2 * Math.exp(-(u * u + v * v) / 0.5) + 0.05 * Math.sin(5 * u + 2) * Math.sin(4 * v + 1)
    const thick = h * Math.max(0, rim * (1 - seat) - dent * rim)
    return [
      (w / 2) * u * (1 + 0.035 * Math.abs(v) ** 3),
      h * 0.2 * rim + (top ? thick * 0.8 : -Math.min(thick, h) * 0.2),
      (d / 2) * v * (1 + 0.035 * Math.abs(u) ** 3),
    ]
  }
  const sides = [true, false].map((top) => {
    const g = new THREE.PlaneGeometry(2, 2, n, n).rotateX(top ? -Math.PI / 2 : Math.PI / 2)
    const position = g.getAttribute('position') as THREE.BufferAttribute
    for (let i = 0; i < position.count; i++) position.setXYZ(i, ...shape(position.getX(i), position.getZ(i), top))
    g.computeVertexNormals()
    return g
  })
  return sides
}

function zabuton(kit: Kit, sign: number) {
  const z = sign * SEAT
  for (const side of cushion(0.6, 0.635, 0.092)) kit.add('items', side.translate(0, 0.001, z), LOOK.zabuton, { ao: rise(0, 0.03, 0.6) })
  const rim: P3[] = Array.from({ length: 41 }, (_, k) => {
    const t = (k / 40) * 4
    const side = Math.floor(t) % 4
    const f = (t - Math.floor(t)) * 2 - 1
    const [u, v] = [
      [f, -1],
      [1, f],
      [-f, 1],
      [-1, -f],
    ][side]
    return [0.299 * u * (1 + 0.035 * Math.abs(v) ** 3), 0.007, z + 0.3165 * v * (1 + 0.035 * Math.abs(u) ** 3)]
  })
  kit.tube('items', LOOK.piping, rim, 0.0045, { sides: 5 })
  for (const [a, b] of [
    [0, 0],
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ])
    kit.lathe(
      'items',
      LOOK.tassel,
      [
        [0.0001, 0],
        [0.007, 0.001],
        [0.009, 0.004],
        [0.005, 0.008],
        [0.0001, 0.009],
      ],
      [a * 0.138, a === 0 ? 0.05 : 0.047, z + b * 0.146],
      { segments: 8 },
    )
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      for (let k = 0; k < 5; k++) {
        const out = new THREE.Vector3(a, 0, b).normalize()
        const start = new THREE.Vector3(a * 0.303, 0.016, z + b * 0.32)
        const sway = new THREE.Vector3(kit.random() - 0.5, 0, kit.random() - 0.5).multiplyScalar(0.012)
        const mid = start.clone().addScaledVector(out, 0.02).addScaledVector(sway, 0.5).setY(0.01)
        const end = start.clone().addScaledVector(out, 0.038).add(sway).setY(0.002)
        kit.tube('items', LOOK.tassel, [start.toArray(), mid.toArray(), end.toArray()], 0.0022, { sides: 5, taper: 0.0012 })
      }
}

function kyosoku(kit: Kit, sign: number) {
  const x = -sign * 0.475
  const z = sign * 0.72
  kit.box('items', LOOK.kyosoku, [x - 0.0625, 0.2475, z - 0.225], [x + 0.0625, 0.31, z + 0.225], { bevel: 0.022, grain: 'z' })
  kit.box('items', LOOK.kyosokuWood, [x - 0.05, 0.236, z - 0.2], [x + 0.05, 0.25, z + 0.2], { bevel: 0.003, grain: 'z' })
  for (const e of [-1, 1]) {
    kit.box('items', LOOK.kyosokuWood, [x - 0.055, 0.001, z + e * 0.16 - 0.008], [x + 0.055, 0.236, z + e * 0.16 + 0.008], {
      bevel: 0.003,
      grain: 'y',
      ao: rise(0, 0.08, 0.7),
    })
    kit.box('items', LOOK.kyosokuWood, [x - 0.075, 0, z + e * 0.16 - 0.015], [x + 0.075, 0.016, z + e * 0.16 + 0.015], { bevel: 0.004 })
  }
  kit.box('items', LOOK.kyosokuWood, [x - 0.01, 0.05, z - 0.16], [x + 0.01, 0.07, z + 0.16], { bevel: 0.003, grain: 'z' })
}

function tea(kit: Kit, sign: number) {
  const x = sign * 0.546
  const z = sign * 0.544
  const at = (dx: number, dz: number, y = 0): P3 => [x + sign * dx, y, z + sign * dz]
  kit.lathe(
    'items',
    LOOK.lacquer,
    [
      [0.0001, 0],
      [0.148, 0],
      [0.156, 0.004],
      [0.16, 0.02],
      [0.156, 0.021],
      [0.15, 0.008],
      [0.0001, 0.0075],
    ],
    [x, 0.001, z],
    { segments: 48 },
  )
  kit.lathe(
    'items',
    LOOK.lacquerRed,
    [
      [0.149, 0.0084],
      [0.0001, 0.0079],
    ],
    [x, 0.001, z],
    { segments: 48, ao: (p) => 0.75 + 0.25 * ramp(Math.hypot(p.x - x, p.z - z), 0.15, 0.1) },
  )
  const [px, , pz] = at(-0.045, -0.034)
  const body: [number, number][] = [
    [0.0001, 0],
    [0.035, 0],
    [0.052, 0.006],
    [0.063, 0.022],
    [0.066, 0.04],
    [0.062, 0.058],
    [0.05, 0.072],
    [0.04, 0.078],
    [0.038, 0.082],
    [0.0001, 0.082],
  ]
  kit.lathe('items', LOOK.iron, body, [px, 0.008, pz], { segments: 32, ao: rise(0.008, 0.04, 0.6) })
  for (let ring = 0; ring < 5; ring++) {
    const r = 0.0645 - Math.abs(ring - 1.5) * 0.0045
    for (let k = 0; k < 24; k++) {
      const a = (2 * Math.PI * (k + 0.5 * (ring % 2))) / 24
      kit.add('items', new THREE.SphereGeometry(0.0024, 5, 4).translate(px + Math.cos(a) * r, 0.028 + ring * 0.011, pz + Math.sin(a) * r), LOOK.iron)
    }
  }
  kit.lathe(
    'items',
    LOOK.iron,
    [
      [0.037, 0],
      [0.036, 0.004],
      [0.02, 0.009],
      [0.008, 0.011],
      [0.006, 0.016],
      [0.009, 0.02],
      [0.006, 0.024],
      [0.0001, 0.025],
    ],
    [px, 0.09, pz],
    { segments: 20 },
  )
  const spout: P3[] = [
    [0.055, 0.048, 0],
    [0.075, 0.058, 0],
    [0.09, 0.074, 0],
    [0.098, 0.086, 0],
  ].map(([dx, y]) => [px + sign * dx, y, pz] as P3)
  kit.tube('items', LOOK.iron, spout, 0.012, { sides: 10, taper: 0.0055 })
  const arc: P3[] = Array.from({ length: 13 }, (_, k) => [px, 0.088 + 0.062 * Math.sin((Math.PI * k) / 12), pz + 0.048 * Math.cos((Math.PI * k) / 12)])
  kit.tube('items', LOOK.iron, arc, 0.0035, { sides: 6 })
  const [cx, , cz] = at(0.052, 0.046)
  kit.lathe(
    'items',
    LOOK.keyaki,
    [
      [0.0001, 0],
      [0.042, 0],
      [0.05, 0.005],
      [0.049, 0.007],
      [0.04, 0.003],
      [0.0001, 0.003],
    ],
    [cx, 0.008, cz],
  )
  kit.lathe(
    'items',
    LOOK.porcelain,
    [
      [0.0001, 0],
      [0.024, 0],
      [0.026, 0.004],
      [0.033, 0.058],
      [0.0305, 0.058],
      [0.024, 0.008],
      [0.0001, 0.007],
    ],
    [cx, 0.011, cz],
    { ao: rise(0.011, 0.03, 0.7) },
  )
  kit.add('items', new THREE.CircleGeometry(0.0295, 24).rotateX(-Math.PI / 2).translate(cx, 0.06, cz), LOOK.tea)
  const fan = new THREE.BoxGeometry(0.02, 0.012, 0.215).rotateY(-0.35 * sign).translate(x + sign * 0.2, 0.007, z - sign * 0.16)
  kit.add('items', fan, LOOK.bamboo, { grain: 'z' })
}

function clock(kit: Kit) {
  const x = -0.6
  kit.box('items', LOOK.keyaki, [x - 0.15, 0.07, -0.1], [x + 0.15, 0.082, 0.1], { bevel: 0.003 })
  for (const s of [-1, 1])
    kit.box('items', LOOK.keyaki, [x + s * 0.125 - 0.008, 0, -0.09], [x + s * 0.125 + 0.008, 0.07, 0.09], { bevel: 0.003, grain: 'z', ao: rise(0, 0.05, 0.7) })
  kit.box('items', LOOK.clock, [x - 0.0425, 0.082, -0.1075], [x + 0.0425, 0.16, 0.1075], { bevel: 0.008 })
  kit.box('items', LOOK.clockFace, [x + 0.0425, 0.1, -0.095], [x + 0.0435, 0.148, 0.095])
  for (const s of [-1, 1])
    kit.box('items', LOOK.clockButton, [x - 0.025, 0.16, s * 0.055 - 0.035], [x + 0.025, 0.172 - (s === 1 ? 0.004 : 0), s * 0.055 + 0.035], { bevel: 0.004 })
}

export function props(kit: Kit) {
  for (const sign of [1, -1]) {
    zabuton(kit, sign)
    kyosoku(kit, sign)
    tea(kit, sign)
  }
  clock(kit)
  ikebana(kit)
  shelfThings(kit)
  return scroll(kit)
}
