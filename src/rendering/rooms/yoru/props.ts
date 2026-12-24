import * as THREE from 'three'
import { CLOTH, ramp, rise, type Kit, type P3 } from '../kit'
import { A, LOOK, STEP } from './looks'

export const TANSU = { x: A - 0.46, z0: -2.35, z1: -1.25, y: 0.98 }
export const ANDON: P3 = [-1.9, STEP.y + 0.3, -2.3]
export const CAT: P3 = [-1.17, STEP.y, -1.75]

export function tansu(kit: Kit) {
  const { x, z0, z1, y } = TANSU
  const g = 'px'
  kit.box(g, LOOK.tansu, [x, 0.03, z0], [A - 0.01, y, z1], { bevel: 0.006, grain: 'z', ao: rise(0, 0.2, 0.7) })
  kit.box(g, LOOK.dark, [x + 0.03, 0, z0 + 0.03], [A - 0.03, 0.03, z1 - 0.03])
  const rows = [0.06, 0.3, 0.54, 0.74, y - 0.025]
  for (let r = 0; r + 1 < rows.length; r++) {
    const split = r >= 2 ? 2 : 1
    for (let k = 0; k < split; k++) {
      const a = z0 + 0.03 + ((z1 - z0 - 0.06) * k) / split
      const b = z0 + 0.03 + ((z1 - z0 - 0.06) * (k + 1)) / split
      kit.box(g, LOOK.tansu, [x - 0.012, rows[r] + 0.006, a + 0.006], [x, rows[r + 1] - 0.006, b - 0.006], {
        bevel: 0.003,
        grain: 'z',
        shade: 0.95 + kit.random() * 0.16,
      })
      const mid = (a + b) / 2
      const at = (rows[r] + rows[r + 1]) / 2
      kit.box(g, LOOK.iron, [x - 0.016, at - 0.024, mid - 0.055], [x - 0.012, at + 0.024, mid + 0.055], { bevel: 0.001 })
      kit.add(
        g,
        new THREE.TorusGeometry(0.032, 0.0045, 6, 16, Math.PI)
          .rotateY(Math.PI / 2)
          .rotateX(Math.PI)
          .translate(x - 0.021, at + 0.008, mid),
        LOOK.iron,
      )
      for (const s of [-1, 1])
        for (const t of [-1, 1])
          kit.box(
            g,
            LOOK.iron,
            [x - 0.015, t > 0 ? rows[r + 1] - 0.046 : rows[r] + 0.006, s > 0 ? b - 0.046 : a + 0.006],
            [x - 0.011, t > 0 ? rows[r + 1] - 0.006 : rows[r] + 0.046, s > 0 ? b - 0.006 : a + 0.046],
          )
    }
  }
}

export function andon(kit: Kit) {
  const [x, y, z] = ANDON
  const half = 0.11
  const tall = 0.42
  const base = STEP.y
  kit.box('floor', LOOK.washi, [x - half + 0.008, base + 0.07, z - half + 0.008], [x + half - 0.008, base + tall, z + half - 0.008], {
    paint: (p, _, tint) => tint.multiplyScalar(0.35 + 0.65 * Math.exp(-(((p.y - y) / 0.14) ** 2))),
  })
  for (const sx of [-1, 1])
    for (const sz of [-1, 1])
      kit.box('floor', LOOK.beam, [x + sx * half - 0.009, base, z + sz * half - 0.009], [x + sx * half + 0.009, base + tall + 0.03, z + sz * half + 0.009], {
        grain: 'y',
      })
  for (const at of [base + 0.06, base + tall])
    for (const s of [-1, 1]) {
      kit.box('floor', LOOK.beam, [x - half, at, z + s * half - 0.007], [x + half, at + 0.014, z + s * half + 0.007])
      kit.box('floor', LOOK.beam, [x + s * half - 0.007, at, z - half], [x + s * half + 0.007, at + 0.014, z + half], { grain: 'z' })
    }
}

const ORANGE = new THREE.Color(0xc77a3a)
const BLACK = new THREE.Color(0x2b2623)
const PATCHES: [number, number, number, number, THREE.Color][] = [
  [-0.1, 0.11, -0.04, 0.085, ORANGE],
  [0.04, 0.13, -0.07, 0.062, BLACK],
  [-0.02, 0.1, 0.1, 0.05, BLACK],
  [0.13, 0.115, 0.05, 0.04, ORANGE],
  [0.07, 0.11, 0.13, 0.036, BLACK],
  [-0.16, 0.05, 0.06, 0.05, BLACK],
  [-0.05, 0.03, 0.15, 0.04, ORANGE],
]

export function cat(kit: Kit) {
  const [x, y, z] = CAT
  kit.box('floor', LOOK.zabuton, [x - 0.27, y, z - 0.27], [x + 0.27, y + 0.075, z + 0.27], { bevel: 0.034, ao: rise(y, y + 0.04, 0.6) })
  const top = y + 0.07
  const g = 'cat'
  const fur = { ...LOOK.fur, flags: CLOTH }
  const paint = (p: THREE.Vector3, _: THREE.Vector3, tint: THREE.Color) => {
    for (const [dx, dy, dz, r, color] of PATCHES) tint.lerp(color, 1 - ramp(Math.hypot(p.x - x - dx, p.y - top - dy + 0.03, p.z - z - dz), r * 0.78, r))
  }
  const ao = rise(top, top + 0.05, 0.6)
  const blob = (sx: number, sy: number, sz: number, at: P3, fine = 28) =>
    kit.add(g, new THREE.SphereGeometry(1, fine, Math.round(fine * 0.7)).scale(sx, sy, sz).translate(x + at[0], top + at[1], z + at[2]), fur, { paint, ao })
  blob(0.165, 0.075, 0.125, [-0.02, 0.066, -0.02], 44)
  blob(0.1, 0.082, 0.1, [-0.1, 0.07, 0.0], 32)
  blob(0.085, 0.07, 0.09, [0.07, 0.062, 0.02], 32)
  const head = new THREE.Vector3(x + 0.105, top + 0.06, z + 0.092)
  const face = new THREE.Vector3(0.42, 0, 0.9).normalize()
  const side = new THREE.Vector3(face.z, 0, -face.x)
  const size = new THREE.Vector3(0.06, 0.052, 0.058)
  const on = (forward: number, across: number, up: number, lift = 1): P3 => {
    const d = face.clone().multiplyScalar(forward).addScaledVector(side, across).setY(up).normalize()
    return [head.x + d.x * size.x * lift, head.y + d.y * size.y * lift, head.z + d.z * size.z * lift]
  }
  blob(size.x, size.y, size.z, [0.105, 0.06, 0.092], 32)
  const muzzle = on(1, 0, -0.28, 0.82)
  kit.add(g, new THREE.SphereGeometry(1, 16, 12).scale(0.03, 0.02, 0.026).translate(...muzzle), fur)
  kit.add(g, new THREE.SphereGeometry(1, 10, 8).scale(0.0075, 0.0055, 0.006).translate(...on(1, 0, -0.14, 1.2)), LOOK.skin)
  for (const s of [-1, 1]) {
    const lid: P3[] = [-1, -0.5, 0, 0.5, 1].map((k) => on(0.9, s * (0.42 + k * 0.2), 0.16 - 0.07 * (1 - k * k), 1.015))
    kit.tube(g, { ...LOOK.dark, tint: 0x2a1f1a }, lid, 0.0019, { sides: 5 })
    const base = on(0.25, s * 0.62, 0.86, 0.92)
    const lean = new THREE.Matrix4().makeRotationAxis(face, -s * 0.32).setPosition(...base)
    kit.within(lean, () => {
      kit.add(g, new THREE.ConeGeometry(0.024, 0.044, 14).translate(0, 0.02, 0), fur, { paint: (_, __, tint) => tint.copy(s > 0 ? BLACK : ORANGE) })
      kit.add(g, new THREE.ConeGeometry(0.015, 0.032, 12).translate(face.x * 0.009, 0.017, face.z * 0.009), LOOK.skin)
    })
    kit.add(
      g,
      new THREE.SphereGeometry(1, 12, 8)
        .scale(0.024, 0.015, 0.032)
        .translate(head.x + face.x * 0.034 + side.x * s * 0.022, top + 0.015, head.z + face.z * 0.034 + side.z * s * 0.022),
      fur,
    )
  }
  const tail: P3[] = [
    [x - 0.17, top + 0.04, z - 0.03],
    [x - 0.175, top + 0.03, z + 0.06],
    [x - 0.12, top + 0.026, z + 0.125],
    [x - 0.04, top + 0.024, z + 0.15],
    [x + 0.04, top + 0.024, z + 0.158],
  ]
  kit.tube(g, fur, tail, 0.021, { sides: 10, taper: 0.014, paint })
}

export const SHELF = { z0: -0.64, z1: 0.72, deep: 0.3, y: 0.62 }
const BOOKS = [0x33405f, 0x7a3a2c, 0x5c6440, 0xa9843f, 0x6f6a62, 0xd2c6a6, 0x2f4a40, 0x4a3a52, 0x8c5a36]

function books(kit: Kit, next: () => number, x1: number, y: number, z0: number, z1: number, room: number) {
  for (let z = z0; z < z1 - 0.03;) {
    const thick = 0.016 + next() * 0.022
    const tall = Math.min(room, 0.18 + next() * 0.075)
    const deep = 0.14 + next() * 0.05
    const tint = new THREE.Color(BOOKS[Math.floor(next() * BOOKS.length)])
    kit.box('nx', LOOK.book, [x1 - deep, y, z], [x1, y + tall, z + thick], { bevel: 0.002, tint, grain: 'y' })
    kit.box('nx', LOOK.paper, [x1 - deep + 0.004, y + tall - 0.001, z + 0.0025], [x1 - 0.003, y + tall + 0.0006, z + thick - 0.0025])
    if (next() < 0.7) kit.box('nx', LOOK.paper, [x1, y + tall * 0.58, z + 0.003], [x1 + 0.0006, y + tall * 0.84, z + thick - 0.003])
    z += thick + 0.0015
  }
}

function radio(kit: Kit, x: number, y: number, z: number) {
  const g = 'nx'
  kit.box(g, LOOK.tansu, [x - 0.055, y, z - 0.13], [x + 0.055, y + 0.16, z + 0.13], { bevel: 0.012, grain: 'z' })
  kit.box(g, LOOK.grille, [x + 0.054, y + 0.025, z - 0.1], [x + 0.058, y + 0.135, z + 0.03], { bevel: 0.001 })
  kit.add(g, new THREE.CylinderGeometry(0.036, 0.036, 0.006, 28).rotateZ(Math.PI / 2).translate(x + 0.057, y + 0.095, z + 0.08), LOOK.paper)
  kit.add(g, new THREE.TorusGeometry(0.037, 0.004, 6, 28).rotateY(Math.PI / 2).translate(x + 0.059, y + 0.095, z + 0.08), LOOK.brass)
  kit.box(g, { ...LOOK.lit, tint: 0xff5a3a, glow: 1.2 }, [x + 0.06, y + 0.094, z + 0.058], [x + 0.061, y + 0.097, z + 0.1])
  for (const dz of [0.055, 0.105])
    kit.add(g, new THREE.CylinderGeometry(0.011, 0.012, 0.014, 16).rotateZ(Math.PI / 2).translate(x + 0.062, y + 0.034, z + dz), LOOK.brass)
  kit.tube(
    g,
    LOOK.brass,
    [
      [x - 0.03, y + 0.16, z + 0.11],
      [x - 0.04, y + 0.3, z + 0.17],
      [x - 0.05, y + 0.43, z + 0.23],
    ],
    0.0022,
    { sides: 5 },
  )
}

function branch(kit: Kit, x: number, y: number, z: number) {
  const g = 'nx'
  kit.lathe(
    g,
    LOOK.glaze,
    [
      [0.0001, 0],
      [0.036, 0],
      [0.05, 0.02],
      [0.06, 0.07],
      [0.052, 0.13],
      [0.028, 0.17],
      [0.022, 0.2],
      [0.03, 0.215],
      [0.024, 0.215],
      [0.017, 0.2],
    ],
    [x, y, z],
    { segments: 32, paint: (p, _, tint) => tint.lerp(new THREE.Color(0x6a4428), ramp(p.y, y + 0.18, y + 0.21)) },
  )
  const at = (dx: number, dy: number, dz: number): P3 => [x + dx, y + dy * 0.9, z - dz * 0.75]
  const stem: P3[] = [at(0, 0.15, 0), at(0.01, 0.32, 0.03), at(0.03, 0.46, 0.12), at(0.02, 0.55, 0.26), at(0.04, 0.6, 0.4)]
  kit.tube(g, LOOK.bark, stem, 0.008, { sides: 6, taper: 0.003 })
  const twigs: P3[][] = [
    [stem[2], at(0.06, 0.56, 0.1), at(0.07, 0.66, 0.14)],
    [stem[3], at(-0.02, 0.64, 0.3), at(-0.03, 0.7, 0.36)],
    [stem[1], at(-0.03, 0.4, -0.02), at(-0.05, 0.47, -0.05)],
  ]
  for (const twig of twigs) kit.tube(g, LOOK.bark, twig, 0.004, { sides: 5, taper: 0.0015 })
  const curve = new THREE.CatmullRomCurve3(stem.map((p) => new THREE.Vector3(...p)))
  const spots = [
    ...[0.45, 0.58, 0.7, 0.82, 0.93, 1].map((t) => curve.getPointAt(t)),
    ...twigs.flatMap((twig) => [new THREE.Vector3(...twig[1]), new THREE.Vector3(...twig[2])]),
  ]
  spots.forEach((spot, k) => {
    const bud = k % 3 === 2
    const r = bud ? 0.005 : 0.0085
    for (let petal = 0; petal < (bud ? 1 : 5); petal++) {
      const turn = (petal * 2 * Math.PI) / 5 + k
      kit.add(
        g,
        new THREE.SphereGeometry(r, 8, 6)
          .scale(1, 0.5, 1)
          .translate(spot.x + (bud ? 0 : Math.cos(turn) * r * 0.9), spot.y + 0.008, spot.z + (bud ? 0 : Math.sin(turn) * r * 0.9)),
        bud ? { ...LOOK.blossom, tint: 0xd77a8a } : LOOK.blossom,
      )
    }
    if (!bud) kit.add(g, new THREE.SphereGeometry(0.003, 6, 5).translate(spot.x, spot.y + 0.012, spot.z), { ...LOOK.blossom, tint: 0xe8c050 })
  })
}

export function shelfWall(kit: Kit) {
  const g = 'nx'
  const { z0, z1, deep, y } = SHELF
  const x0 = -A + 0.005
  const x1 = -A + deep
  const board = 0.022
  let seed = 53
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  kit.box(g, LOOK.dark, [x0, 0, z0 + 0.03], [x1 - 0.03, 0.06, z1 - 0.03])
  kit.box(g, LOOK.shelf, [x0, y - board, z0 - 0.012], [x1 + 0.012, y, z1 + 0.012], { bevel: 0.004, grain: 'z' })
  kit.box(g, LOOK.shelf, [x0, 0.06, z0], [x1, 0.06 + board, z1], { bevel: 0.002, grain: 'z' })
  const mid = (z0 + z1) / 2
  for (const z of [z0, mid - board / 2, z1 - board]) kit.box(g, LOOK.shelf, [x0, 0.06 + board, z], [x1, y - board, z + board], { bevel: 0.002, grain: 'y' })
  kit.box(g, LOOK.shelf, [x0, 0.06, z0], [x0 + 0.008, y - board, z1], { shade: 0.6, grain: 'z' })
  const half = (0.06 + y) / 2
  kit.box(g, LOOK.shelf, [x0, half, mid + board / 2], [x1 - 0.01, half + 0.018, z1 - board], { bevel: 0.002, grain: 'z' })
  const floor = 0.06 + board
  books(kit, next, x1 - 0.02, floor, z0 + board + 0.004, mid - board / 2 - 0.09, y - board - floor - 0.03)
  kit.box(g, LOOK.book, [x1 - 0.19, floor, mid - board / 2 - 0.075], [x1 - 0.03, floor + 0.2, mid - board / 2 - 0.05], {
    bevel: 0.002,
    tint: new THREE.Color(0x7a3a2c),
  })
  books(kit, next, x1 - 0.025, floor, mid + board / 2 + 0.004, z1 - board - 0.2, half - floor - 0.02)
  for (let k = 0; k < 3; k++)
    kit.box(g, LOOK.book, [x1 - 0.2, floor + k * 0.026, z1 - board - 0.18 + k * 0.006], [x1 - 0.03, floor + 0.024 + k * 0.026, z1 - board - 0.03 + k * 0.004], {
      bevel: 0.002,
      tint: new THREE.Color(BOOKS[(k * 3 + 1) % BOOKS.length]),
      grain: 'z',
    })
  books(kit, next, x1 - 0.03, half + 0.018, mid + board / 2 + 0.2, z1 - board - 0.004, y - board - half - 0.04)
  kit.box(g, LOOK.kamachi, [x1 - 0.19, half + 0.018, mid + board / 2 + 0.03], [x1 - 0.06, half + 0.1, mid + board / 2 + 0.16], { bevel: 0.004 })
  kit.box(g, LOOK.kamachi, [x1 - 0.194, half + 0.1, mid + board / 2 + 0.026], [x1 - 0.056, half + 0.116, mid + board / 2 + 0.164], { bevel: 0.004, shade: 0.9 })
  radio(kit, x0 + 0.12, y, -0.4)
  branch(kit, x0 + 0.14, y, 0.14)
  const frame = { y: 1.34, z: -0.42, wide: 0.3, tall: 0.4 }
  kit.box(
    g,
    LOOK.paper,
    [-A + 0.002, frame.y - frame.tall / 2 - 0.035, frame.z - frame.wide / 2 - 0.035],
    [-A + 0.01, frame.y + frame.tall / 2 + 0.035, frame.z + frame.wide / 2 + 0.035],
  )
  for (const s of [-1, 1]) {
    kit.box(
      g,
      LOOK.beam,
      [-A, frame.y - frame.tall / 2 - 0.05, frame.z + s * (frame.wide / 2 + 0.042) - 0.009],
      [-A + 0.022, frame.y + frame.tall / 2 + 0.05, frame.z + s * (frame.wide / 2 + 0.042) + 0.009],
      { grain: 'y' },
    )
    kit.box(
      g,
      LOOK.beam,
      [-A, frame.y + s * (frame.tall / 2 + 0.042) - 0.009, frame.z - frame.wide / 2 - 0.05],
      [-A + 0.022, frame.y + s * (frame.tall / 2 + 0.042) + 0.009, frame.z + frame.wide / 2 + 0.05],
      { grain: 'z' },
    )
  }
  return { at: [-A + 0.0115, frame.y, frame.z] as P3, wide: frame.wide, tall: frame.tall }
}
