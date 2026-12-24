import * as THREE from 'three'
import { ramp, rise, type Kit, type P3 } from '../kit'
import { CHAIR, H, LAMP, LAMP_R, LOOK, TABLE } from './looks'

export const THINGS = {
  cups: [
    [0.347, 0.244],
    [-0.347, -0.244],
  ],
  bowl: [-0.352, 0.216],
  plate: [0.352, -0.216],
} as const
export const CUP = 0.074

export function table(kit: Kit) {
  const { w, d, top, thick } = TABLE
  const round = thick / 2
  const boards = 3
  const run = (2 * (d - round)) / boards
  for (let k = 0; k < boards; k++) {
    const z0 = -d + round + k * run
    const shift: P3 = [k * 0.37 + 0.11, 0, k * 0.73 + 0.2]
    kit.within(new THREE.Matrix4().makeTranslation(-shift[0], 0, -shift[2]), () =>
      kit.box('table', LOOK.table, [-w + shift[0], top - thick, z0 + shift[2]], [w + shift[0], top, z0 + run + shift[2]], {
        bevel: 0.0012,
        shade: [1, 0.93, 1.05][k],
      }),
    )
  }
  for (const s of [-1, 1])
    kit.add(
      'table',
      new THREE.CylinderGeometry(round, round, 2 * w, 10, 1, false, 0, Math.PI)
        .rotateZ(Math.PI / 2)
        .rotateX((s * Math.PI) / 2)
        .translate(0, top - round, s * (d - round)),
      LOOK.table,
      { shade: s > 0 ? 1.05 : 1 },
    )
  const leg = 0.05
  const inset = 0.06
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const x = sx * (w - inset - leg / 2)
      const z = sz * (d - inset - leg / 2)
      kit.box('table', LOOK.tableLeg, [x - leg / 2, 0, z - leg / 2], [x + leg / 2, top - thick, z + leg / 2], {
        bevel: 0.006,
        grain: 'y',
        ao: rise(0, 0.1, 0.7),
      })
    }
  const drop = top - thick - 0.075
  for (const sz of [-1, 1])
    kit.box('table', LOOK.tableLeg, [-w + inset + leg, drop, sz * (d - inset - 0.012) - 0.01], [w - inset - leg, top - thick, sz * (d - inset - 0.012) + 0.01])
  for (const sx of [-1, 1])
    kit.box(
      'table',
      LOOK.tableLeg,
      [sx * (w - inset - 0.012) - 0.01, drop, -d + inset + leg],
      [sx * (w - inset - 0.012) + 0.01, top - thick, d - inset - leg],
      {
        grain: 'z',
      },
    )
}

export function chairs(kit: Kit) {
  const { z, seat, size } = CHAIR
  const half = size / 2
  const leg = 0.034
  for (const side of [1, -1]) {
    const cz = side * z
    kit.box('table', LOOK.chair, [-half, seat - 0.03, cz - half], [half, seat, cz + half], { bevel: 0.006 })
    kit.box('table', LOOK.seat, [-half + 0.012, seat - 0.004, cz - half + 0.012], [half - 0.012, seat + 0.035, cz + half - 0.012], { bevel: 0.016 })
    for (const sx of [-1, 1])
      for (const sz of [-1, 1]) {
        const back = sz === side
        const x = sx * (half - leg / 2 - 0.004)
        const lz = cz + sz * (half - leg / 2 - 0.004)
        kit.box('table', LOOK.chair, [x - leg / 2, 0, lz - leg / 2], [x + leg / 2, back ? seat + 0.4 : seat - 0.03, lz + leg / 2], {
          bevel: 0.005,
          grain: 'y',
          ao: rise(0, 0.1, 0.7),
        })
      }
    const bz = cz + side * (half - leg / 2 - 0.004)
    kit.box('table', LOOK.chair, [-half + leg, seat + 0.3, bz - 0.011], [half - leg, seat + 0.395, bz + 0.011], { bevel: 0.008 })
    kit.box('table', LOOK.chair, [-half + leg, seat + 0.14, bz - 0.008], [half - leg, seat + 0.19, bz + 0.008], { bevel: 0.006 })
    for (const sx of [-1, 1])
      kit.box(
        'table',
        LOOK.chair,
        [sx * (half - leg / 2 - 0.004) - 0.009, 0.16, cz - half + leg],
        [sx * (half - leg / 2 - 0.004) + 0.009, 0.19, cz + half - leg],
        {
          grain: 'z',
        },
      )
  }
}

export function pendant(kit: Kit) {
  const [x, y, z] = LAMP
  const rings = 40
  const tall = 0.17
  const profile: [number, number][] = []
  for (let k = 0; k <= rings; k++) {
    const t = 0.09 + (0.84 * k) / rings
    const angle = Math.PI * t
    const rib = k % 2 ? 0.985 : 1
    profile.push([LAMP_R * Math.sin(angle) ** 0.85 * rib, -tall * Math.cos(angle)])
  }
  kit.lathe('lamp', LOOK.washi, profile, [x, y, z], {
    segments: 40,
    wrap: [1.5, 0.6],
    paint: (p, _, tint) => {
      const band = Math.exp(-(((p.y - y + 0.03) / 0.1) ** 2))
      const ring = Math.round(((Math.acos(Math.max(-1, Math.min(1, -(p.y - y) / tall))) / Math.PI - 0.09) / 0.84) * rings)
      tint.multiplyScalar((0.34 + 0.66 * band) * (ring % 2 ? 0.86 : 1))
    },
  })
  kit.add('lamp', new THREE.SphereGeometry(0.03, 16, 10).translate(x, y - 0.03, z), LOOK.bulb)
  kit.lathe(
    'lamp',
    LOOK.brass,
    [
      [0.0001, 0.02],
      [0.03, 0.018],
      [0.034, 0],
      [0.07, -0.004],
      [0.07, -0.012],
      [0.0001, -0.012],
    ],
    [x, y + tall * 0.96, z],
    { segments: 20 },
  )
  kit.add('lamp', new THREE.CylinderGeometry(0.003, 0.003, H - 0.14 - y - tall, 5).translate(x, (H - 0.14 + y + tall) / 2, z), LOOK.cord)
  kit.lathe(
    'up',
    LOOK.brass,
    [
      [0.0001, 0],
      [0.045, 0],
      [0.04, 0.02],
      [0.0001, 0.022],
    ],
    [x, H - 0.162, z],
    { segments: 16 },
  )
}

const RIM = new THREE.Color(0x6a4428)
const CLAY = new THREE.Color(0x8a6a4e)

function yunomi(kit: Kit, x: number, z: number) {
  const y = TABLE.top
  kit.lathe(
    'table',
    LOOK.lacquer,
    [
      [0.0001, 0],
      [0.045, 0],
      [0.056, 0.005],
      [0.055, 0.008],
      [0.044, 0.004],
      [0.0001, 0.004],
    ],
    [x, y, z],
    { segments: 40 },
  )
  const base = y + 0.004
  kit.lathe(
    'table',
    LOOK.glaze,
    [
      [0.0001, 0.002],
      [0.021, 0.002],
      [0.022, 0],
      [0.025, 0],
      [0.027, 0.004],
      [0.0305, 0.016],
      [0.0345, 0.042],
      [0.0365, 0.066],
      [0.037, 0.0715],
      [0.0362, 0.073],
      [0.0352, 0.0715],
      [0.0335, 0.064],
      [0.0315, 0.04],
      [0.027, 0.014],
      [0.0001, 0.01],
    ],
    [x, base, z],
    {
      segments: 44,
      ao: rise(base, base + 0.02, 0.72),
      paint: (p, _, tint) => {
        const drip = 0.004 * Math.sin(Math.atan2(p.z - z, p.x - x) * 5 + x * 9)
        tint.lerp(RIM, ramp(p.y, base + 0.063 + drip, base + 0.07 + drip)).lerp(CLAY, 1 - ramp(p.y, base + 0.003, base + 0.007))
      },
    },
  )
  const tea = new THREE.CircleGeometry(0.0338, 36).rotateX(-Math.PI / 2).translate(x, base + 0.062, z)
  kit.add('table', tea, LOOK.tea, { paint: (p, _, tint) => tint.multiplyScalar(1 - 0.6 * (Math.hypot(p.x - x, p.z - z) / 0.0338) ** 2) })
}

function mikan(kit: Kit, at: P3) {
  const r = 0.034
  const fruit = new THREE.SphereGeometry(r, 36, 24)
  const position = fruit.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < position.count; i++) {
    const px = position.getX(i)
    const pz = position.getZ(i)
    const out = Math.hypot(px, pz) / r
    const lobes = 1 + 0.012 * Math.sin(Math.atan2(pz, px) * 7)
    const y = position.getY(i) * 0.8
    position.setXYZ(i, px * lobes, y - Math.sign(y) * 0.0045 * Math.exp(-((out / 0.3) ** 2)), pz * lobes)
  }
  fruit.computeVertexNormals()
  kit.add('table', fruit.translate(...at), LOOK.mikan, {
    ao: (p) => 0.55 + 0.45 * ramp(p.y, at[1] - 0.028, at[1] + 0.006),
    paint: (p, _, tint) => tint.multiplyScalar(0.9 + 0.1 * ramp(p.y, at[1] - 0.02, at[1] + 0.02)),
  })
  const star = new THREE.Shape()
  for (let k = 0; k < 10; k++) {
    const a = (k * Math.PI) / 5
    const reach = k % 2 ? 0.0024 : 0.0058
    star[k ? 'lineTo' : 'moveTo'](reach * Math.cos(a), reach * Math.sin(a))
  }
  kit.add('table', new THREE.ShapeGeometry(star).rotateX(-Math.PI / 2).translate(at[0], at[1] + r * 0.8 - 0.0038, at[2]), LOOK.leaf)
  kit.add('table', new THREE.CylinderGeometry(0.0014, 0.0019, 0.003, 8).translate(at[0], at[1] + r * 0.8 - 0.0025, at[2]), { ...LOOK.leaf, tint: 0x6a6a3a })
}

function sweets(kit: Kit, x: number, y: number, z: number) {
  const pink = new THREE.Color(0xf7d3d8)
  const [bx, bz] = [x - 0.028, z + 0.008]
  kit.add('table', new THREE.SphereGeometry(1, 20, 12).scale(0.017, 0.011, 0.017).translate(bx, y + 0.011, bz), LOOK.sweet)
  for (let k = 0; k < 5; k++) {
    const a = (k * 2 * Math.PI) / 5 + 0.3
    kit.add(
      'table',
      new THREE.SphereGeometry(1, 16, 10).scale(0.0125, 0.009, 0.0125).translate(bx + Math.cos(a) * 0.0135, y + 0.012, bz + Math.sin(a) * 0.0135),
      LOOK.sweet,
      {
        paint: (p, _, tint) => tint.lerp(pink, ramp(Math.hypot(p.x - bx, p.z - bz), 0.008, 0.024)),
        ao: (p) => 0.75 + 0.25 * ramp(p.y, y + 0.004, y + 0.014),
      },
    )
  }
  kit.add('table', new THREE.SphereGeometry(0.0042, 10, 8).scale(1, 0.7, 1).translate(bx, y + 0.021, bz), { ...LOOK.sweet, tint: 0xe9c04a })
  const [lx, lz] = [x + 0.03, z - 0.006]
  const leaf = new THREE.SphereGeometry(1, 24, 12).scale(0.031, 0.011, 0.017)
  const position = leaf.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < position.count; i++) {
    const t = position.getX(i) / 0.031
    position.setZ(i, position.getZ(i) * (1 - 0.72 * Math.abs(t) ** 2.2) + 0.004 * t * t)
    position.setY(i, position.getY(i) - 0.0025 * Math.exp(-((position.getZ(i) / 0.003) ** 2)) * (position.getY(i) > 0 ? 1 : 0))
  }
  leaf.computeVertexNormals()
  kit.add(
    'table',
    leaf.rotateY(0.5).translate(lx, y + 0.011, lz),
    { ...LOOK.sweet, tint: 0x9bb565 },
    { ao: (p) => 0.75 + 0.25 * ramp(p.y, y + 0.004, y + 0.014) },
  )
  kit.box('table', LOOK.kamachi, [x - 0.05, y + 0.001, z + 0.03], [x + 0.045, y + 0.0045, z + 0.0345], { bevel: 0.001 })
}

export function tableThings(kit: Kit) {
  const y = TABLE.top
  for (const [x, z] of THINGS.cups) yunomi(kit, x, z)
  const [bx, bz] = THINGS.bowl
  kit.lathe(
    'table',
    LOOK.lacquer,
    [
      [0.0001, 0],
      [0.045, 0],
      [0.05, 0.004],
      [0.075, 0.022],
      [0.092, 0.045],
      [0.1, 0.066],
      [0.0985, 0.068],
      [0.096, 0.067],
      [0.086, 0.047],
      [0.068, 0.024],
      [0.044, 0.01],
      [0.0001, 0.008],
    ],
    [bx, y, bz],
    { segments: 48, ao: (p) => 0.55 + 0.45 * ramp(p.y, y + 0.01, y + 0.06) },
  )
  const fruit: P3[] = [
    [-0.036, 0.036, -0.016],
    [0.034, 0.036, -0.02],
    [0, 0.036, 0.036],
    [0.002, 0.084, 0],
  ]
  for (const [ox, oy, oz] of fruit) mikan(kit, [bx + ox, y + oy, bz + oz])
  const [px, pz] = THINGS.plate
  kit.box('table', { ...LOOK.glaze, tint: 0x2c2c30, gloss: 0.5 }, [px - 0.075, y, pz - 0.05], [px + 0.075, y + 0.01, pz + 0.05], { bevel: 0.004 })
  sweets(kit, px, y + 0.009, pz)
}
