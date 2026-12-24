import * as THREE from 'three'
import { ramp, type Kit, type P3 } from '../kit'
import { DECK, LOOK, WATER } from './looks'

export const POND: [number, number] = [0, -3.6]
const RINGS = [-1.6, -0.6, -0.2, 0, 0.18, 0.45, 0.8, 1.2, 1.7, 2.3, 3.2, 4.6, 7, 13, 28]
const TURNS = 144

const near = (angle: number, at: number, wide: number) => {
  const d = Math.atan2(Math.sin(angle - at), Math.cos(angle - at))
  return Math.exp(-((d / wide) ** 2))
}

export function shore(angle: number) {
  const x = Math.cos(angle)
  const z = Math.sin(angle)
  const base = 1 / Math.sqrt((x / (x > 0 ? 8.2 : 9.4)) ** 2 + (z / (z > 0 ? 9.6 : 8.9)) ** 2)
  return base + 0.42 * Math.sin(angle * 3 + 1) + 0.24 * Math.sin(angle * 7 + 2) + 0.1 * Math.sin(angle * 17) - 1.5 * near(angle, -0.86, 0.17)
}

export function past(x: number, z: number) {
  const dx = x - POND[0]
  const dz = z - POND[1]
  return Math.hypot(dx, dz) - shore(Math.atan2(dz, dx))
}

export function ground(x: number, z: number) {
  const t = past(x, z)
  if (t < 0) return WATER + Math.max(-0.7, t * 0.6)
  return WATER + 0.24 * ramp(t, 0, 0.45) + 0.16 * ramp(t, 0.4, 4) + 0.35 * ramp(t, 5, 26) + 0.05 * Math.sin(x * 1.3) * Math.cos(z * 1.1) * ramp(t, 0.3, 1.5)
}

export const onShore = (angle: number, beyond: number): P3 => {
  const r = shore(angle) + beyond
  const x = POND[0] + Math.cos(angle) * r
  const z = POND[1] + Math.sin(angle) * r
  return [x, ground(x, z), z]
}

export function boulder(kit: Kit, group: string, size: P3, at: P3, seed: number, shade = 1, flat = 1) {
  const fine = Math.max(...size) > 0.24
  const g = new THREE.SphereGeometry(1, fine ? 15 : 9, fine ? 7 : 4, 0, 2 * Math.PI, 0, 0.66 * Math.PI)
  const position = g.getAttribute('position') as THREE.BufferAttribute
  const v = new THREE.Vector3()
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i)
    const n = Math.sin(v.x * 2.3 + seed) * Math.sin(v.y * 2.1 + seed * 1.7) * Math.sin(v.z * 2.6 + seed * 0.6) + 0.35 * Math.sin(v.x * 5.1 + v.z * 4.3 + seed)
    v.multiplyScalar(1 + 0.18 * n)
    if (v.y > 0) v.y *= flat
    position.setXYZ(i, v.x * size[0], v.y * size[1], v.z * size[2])
  }
  g.computeVertexNormals()
  const moss = new THREE.Color(0x6d8a3e)
  kit.add(group, g.rotateY(seed * 1.7).translate(...at), LOOK.rock, {
    shade,
    ao: (p) => 0.55 + 0.45 * ramp(p.y, at[1] - size[1] * 0.4, at[1] + size[1] * 0.5),
    paint: (p, n, tint) => tint.lerp(moss, 0.75 * ramp(n.y, 0.35, 0.95) * (0.5 + 0.5 * Math.sin(p.x * 9 + seed) * Math.cos(p.z * 8))),
  })
}

export const terrain = (trunks: P3[]) => (kit: Kit) => {
  const at: number[] = []
  const index: number[] = []
  for (const ring of RINGS)
    for (let k = 0; k <= TURNS; k++) {
      const angle = (k / TURNS) * 2 * Math.PI
      const [x, y, z] = onShore(angle, ring)
      at.push(x, y, z)
    }
  for (let r = 0; r + 1 < RINGS.length; r++)
    for (let k = 0; k < TURNS; k++) {
      const a = r * (TURNS + 1) + k
      index.push(a, a + 1, a + TURNS + 1, a + 1, a + TURNS + 2, a + TURNS + 1)
    }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3))
  g.setIndex(index)
  g.computeVertexNormals()
  const wet = new THREE.Color(0x6a5a44)
  kit.add('o-land', g, LOOK.soil, {
    paint: (p, _, tint) => {
      tint.lerp(wet, 1 - ramp(past(p.x, p.z), 0.02, 0.3))
    },
    ao: (p) => {
      const t = past(p.x, p.z)
      const under = trunks.reduce((sum, [x, , z]) => sum + Math.exp(-((x - p.x) ** 2 + (z - p.z) ** 2) / 3.4), 0)
      const drift = 0.1 + 0.08 * Math.sin(p.x * 1.1) * Math.sin(p.z * 0.9 + 1) + 0.22 * ramp(t, 3, 7)
      return 1 - Math.min(0.92, ramp(t, 0.05, 0.5) * (drift + 0.85 * under))
    },
  })
  kit.add('o-land', new THREE.CircleGeometry(12, 40).rotateX(-Math.PI / 2).translate(POND[0], WATER - 0.72, POND[1]), LOOK.bed)
}

function islet(kit: Kit, x: number, z: number, r: number, seed: number) {
  const rings = new THREE.RingGeometry(0.001, 1, 28, 6).rotateX(-Math.PI / 2)
  const position = rings.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < position.count; i++) {
    const px = position.getX(i)
    const pz = position.getZ(i)
    const d = Math.hypot(px, pz)
    const wave = 1 + 0.12 * Math.sin(Math.atan2(pz, px) * 3 + seed)
    position.setXYZ(i, x + px * r * 1.2 * wave, WATER - 0.3 + 0.52 * (1 - ramp(d, 0.45, 1)), z + pz * r * 1.2 * wave)
  }
  rings.computeVertexNormals()
  kit.add('o-land', rings, { ...LOOK.soil, tile: 'moss', size: 0.9, tint: 0xd8e6b4, flags: 0 })
  for (let k = 0; k < 13; k++) {
    const angle = (k / 13) * 6.28 + kit.random() * 0.3
    const s = 0.13 + 0.15 * kit.random()
    boulder(
      kit,
      'o-land',
      [s * 1.2, s, s],
      [x + Math.cos(angle) * r * 1.02, WATER + s * 0.12, z + Math.sin(angle) * r * 1.02],
      seed + k,
      0.85 + 0.3 * kit.random(),
    )
  }
}

export const LANTERN: P3 = [0.95, WATER + 0.2, -8.0]
export const WEEPING: P3 = [-3.9, WATER + 0.18, -5.0]

export function islets(kit: Kit) {
  islet(kit, 1.35, -8.3, 0.95, 3)
  islet(kit, WEEPING[0], WEEPING[2], 1.0, 8)
  for (let k = 0; k < 44; k++) {
    const angle = (k / 44) * 2 * Math.PI + kit.random() * 0.1
    const s = 0.14 + 0.24 * kit.random() ** 2
    const [x, , z] = onShore(angle, 0.05)
    boulder(kit, 'o-land', [s * 1.3, s, s], [x, WATER + s * 0.15, z], 20 + k, 0.8 + 0.35 * kit.random())
  }
  const steps: [number, number, number][] = [
    [2.74, 1.7, 0.27],
    [3.35, 1.95, 0.3],
    [4.0, 1.7, 0.26],
    [4.62, 2.0, 0.31],
    [5.3, 1.75, 0.28],
    [5.95, 2.0, 0.3],
    [6.6, 1.8, 0.32],
  ]
  steps.forEach(([x, z, r], i) => boulder(kit, 'o-land', [r * 1.15, 0.24, r], [x, WATER + 0.02, z], 90 + i, 1.05, 0.35))
}

export function lantern(kit: Kit) {
  const six = { segments: 6 }
  const at = LANTERN
  const g = 'o-land'
  const parts: [[number, number][], number][] = [
    [
      [
        [0.0001, 0],
        [0.24, 0],
        [0.25, 0.06],
        [0.19, 0.11],
        [0.11, 0.14],
        [0.0001, 0.14],
      ],
      6,
    ],
    [
      [
        [0.085, 0.13],
        [0.072, 0.36],
        [0.078, 0.6],
        [0.09, 0.62],
      ],
      12,
    ],
    [
      [
        [0.0001, 0.62],
        [0.1, 0.62],
        [0.2, 0.7],
        [0.21, 0.75],
        [0.0001, 0.75],
      ],
      6,
    ],
    [
      [
        [0.0001, 0.95],
        [0.19, 0.95],
        [0.35, 0.97],
        [0.36, 1.01],
        [0.21, 1.07],
        [0.1, 1.16],
        [0.06, 1.18],
        [0.0001, 1.18],
      ],
      6,
    ],
    [
      [
        [0.0001, 1.18],
        [0.05, 1.2],
        [0.064, 1.24],
        [0.04, 1.3],
        [0.008, 1.35],
        [0.0001, 1.35],
      ],
      10,
    ],
  ]
  for (const [profile, segments] of parts) kit.lathe(g, LOOK.granite, profile, at, { segments })
  kit.lathe(
    g,
    LOOK.dark,
    [
      [0.09, 0.74],
      [0.09, 0.96],
    ],
    at,
    six,
  )
  for (let k = 0; k < 6; k++) {
    const a = (2 * Math.PI * (k + 0.5)) / 6
    kit.add(
      g,
      new THREE.BoxGeometry(0.035, 0.21, 0.035).rotateY(-a).translate(at[0] + 0.155 * Math.cos(a), at[1] + 0.85, at[2] + 0.155 * Math.sin(a)),
      LOOK.granite,
    )
  }
}

const BRIDGE = { from: [2.15, -8.55], to: [5.75, -9.55], rise: 0.62, half: 0.5 }

export function fromBridge(x: number, y: number, z: number) {
  const [x0, z0] = BRIDGE.from
  const [dx, dz] = [BRIDGE.to[0] - x0, BRIDGE.to[1] - z0]
  const t = Math.min(1, Math.max(0, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz)))
  return Math.hypot(x - x0 - dx * t, Math.max(0, y - WATER - 1.6), z - z0 - dz * t)
}

export function bridge(kit: Kit) {
  const [x0, z0] = BRIDGE.from
  const [x1, z1] = BRIDGE.to
  const length = Math.hypot(x1 - x0, z1 - z0)
  const frame = new THREE.Matrix4().makeRotationY(-Math.atan2(z1 - z0, x1 - x0)).setPosition(x0, WATER + 0.26, z0)
  const high = (t: number) => BRIDGE.rise * Math.sin(Math.PI * t) ** 0.9
  const point = (t: number, y: number, z: number): P3 => [length * t, high(Math.min(1, Math.max(0, t))) + y, z]
  const curve = (y: number, z: number) => Array.from({ length: 9 }, (_, k) => point(k / 8, y, z))
  const g = 'o-land'
  kit.within(frame, () => {
    const planks = 30
    for (let k = 0; k < planks; k++) {
      const t = (k + 0.5) / planks
      const slope = Math.atan2(high(t + 0.01) - high(t - 0.01), 0.02 * length)
      kit.add(g, new THREE.BoxGeometry((length / planks) * 1.06, 0.04, BRIDGE.half * 2).rotateZ(slope).translate(...point(t, 0.02, 0)), LOOK.bridgeDeck, {
        grain: 'z',
        shade: 0.85 + kit.random() * 0.3,
      })
    }
    for (const side of [-1, 1]) {
      const z = side * BRIDGE.half
      kit.tube(g, LOOK.vermilion, curve(-0.08, z), 0.075, { sides: 6 })
      kit.tube(g, LOOK.vermilion, curve(0.62, z), 0.036, { sides: 6 })
      kit.tube(g, LOOK.vermilion, curve(0.38, z), 0.022, { sides: 5 })
      for (let k = 0; k <= 6; k++) {
        const [x, y] = point(k / 6, 0, z)
        const main = k % 6 === 0 || k === 3
        const tall = main ? 0.78 : 0.62
        kit.add(g, new THREE.CylinderGeometry(main ? 0.05 : 0.032, main ? 0.05 : 0.032, tall, 8).translate(x, y + tall / 2, z), LOOK.vermilion, { grain: 'y' })
        if (main)
          kit.lathe(
            g,
            LOOK.dark,
            [
              [0.058, 0],
              [0.058, 0.05],
              [0.035, 0.07],
              [0.055, 0.11],
              [0.03, 0.15],
              [0.0001, 0.18],
            ],
            [x, y + tall, z],
            { segments: 10 },
          )
      }
    }
    for (const t of [0.3, 0.7])
      for (const side of [-1, 1]) {
        const [x, y] = point(t, 0, side * 0.42)
        kit.add(g, new THREE.CylinderGeometry(0.05, 0.055, y + 0.9, 7).translate(x, (y - 0.9) / 2, side * 0.42), LOOK.vermilion, { grain: 'y', shade: 0.8 })
      }
  })
}

function blade(kit: Kit, look: typeof LOOK.reed, x: number, y: number, z: number, tall: number, wide: number, tint: THREE.Color) {
  const turn = kit.random() * 6.28
  const lean = 0.1 + 0.3 * kit.random()
  const dx = Math.cos(turn)
  const dz = Math.sin(turn)
  const at: number[] = []
  const spine = [0, 0.45, 0.8, 1].map((t) => [
    x + dx * lean * tall * t * t,
    y + tall * (t - 0.12 * t * t),
    z + dz * lean * tall * t * t,
    wide * (1 - t ** 2.2) * (0.7 + t * 0.6),
  ])
  for (let k = 0; k < 3; k++) {
    const [a, b] = [spine[k], spine[k + 1]]
    const p = [
      [a[0] - dz * a[3], a[1], a[2] + dx * a[3]],
      [a[0] + dz * a[3], a[1], a[2] - dx * a[3]],
      [b[0] - dz * b[3], b[1], b[2] + dx * b[3]],
      [b[0] + dz * b[3], b[1], b[2] - dx * b[3]],
    ]
    at.push(...p[0], ...p[1], ...p[2])
    if (k < 2) at.push(...p[1], ...p[3], ...p[2])
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3))
  kit.add('o-land', g, look, { tint, ao: (p) => 0.5 + 0.5 * ramp(p.y, y, y + tall * 0.6) })
}

export function reeds(kit: Kit) {
  const tint = new THREE.Color()
  const clump = (cx: number, cz: number, count: number, tall: number, blooms: number) => {
    for (let k = 0; k < count; k++) {
      const x = cx + (kit.random() + kit.random() - 1) * 0.55
      const z = cz + (kit.random() + kit.random() - 1) * 0.4
      const high = tall * (0.6 + 0.5 * kit.random())
      tint.setHSL(0.24 + 0.05 * kit.random(), 0.45, 0.17 + 0.13 * kit.random())
      blade(kit, LOOK.reed, x, WATER - 0.08, z, high, 0.011 + 0.008 * kit.random(), tint)
      if (k >= blooms) continue
      for (let petal = 0; petal < 6; petal++) {
        const up = petal % 2
        const g = new THREE.CircleGeometry(0.03, 5)
          .scale(1.4, 0.75, 1)
          .translate(0.032, 0, 0)
          .rotateX(-1.3)
          .rotateZ(up ? 1.15 : -0.65)
        kit.add('o-land', g.rotateY((petal / 6) * 6.28 + k).translate(x, WATER + high * 0.9, z), LOOK.iris, { shade: up ? 1.25 : 0.85 })
      }
    }
  }
  for (const [angle, count, tall, blooms] of [
    [-1.05, 22, 0.75, 3],
    [-1.32, 26, 0.9, 6],
    [-1.74, 30, 0.85, 8],
    [-2.0, 22, 0.7, 4],
    [-2.5, 26, 0.9, 5],
    [-0.35, 24, 0.8, 6],
    [0.25, 26, 0.8, 7],
    [1.2, 24, 0.7, 6],
    [1.8, 26, 0.8, 6],
    [2.7, 26, 0.9, 4],
  ]) {
    const [x, , z] = onShore(angle, -0.18)
    clump(x, z, count, tall, blooms)
  }
  clump(0.25, -7.75, 20, 0.62, 5)
  clump(-3.0, -4.35, 20, 0.6, 5)
  clump(DECK + 0.75, -DECK - 0.55, 20, 0.62, 5)
}

function hut(kit: Kit) {
  const [x, y, z] = onShore(1.95, 4.2)
  const g = 'o-land'
  kit.within(new THREE.Matrix4().makeRotationY(2.75).setPosition(x, y, z), () => {
    kit.box(g, LOOK.wall, [-1.7, 0.2, -1.1], [1.7, 1.9, 1.1])
    for (const px of [-1.7, -0.6, 0.6, 1.7]) kit.box(g, LOOK.timber, [px - 0.06, 0, 1.08], [px + 0.06, 1.95, 1.18], { grain: 'y' })
    kit.box(g, LOOK.timber, [-1.9, 0.12, 0.9], [1.9, 0.22, 1.7])
    kit.box(g, LOOK.dark, [-0.52, 0.25, 1.1], [0.52, 1.6, 1.12])
    kit.box(g, LOOK.washi, [0.66, 0.6, 1.1], [1.6, 1.6, 1.13])
    for (const side of [-1, 1])
      kit.add(g, new THREE.BoxGeometry(5, 0.14, 2.25).rotateX(side * 0.62).translate(0, 2.35, side * 0.86), LOOK.roof, { wrap: [2, 1], shade: 0.95 })
    kit.box(g, LOOK.timber, [-2.55, 2.93, -0.12], [2.55, 3.1, 0.12])
  })
}

function pagoda(kit: Kit) {
  const g = 'o-land'
  const s = 0.66
  kit.within(new THREE.Matrix4().makeRotationY(0.32).setPosition(6.5, 0.7, -44), () => {
    for (let k = 0; k < 5; k++) {
      const wide = (0.98 - k * 0.1) * s
      const y = k * 1.42 * s
      const tall = 0.86 * s
      kit.box(g, LOOK.wall, [-wide, y, -wide], [wide, y + tall, wide])
      kit.box(g, LOOK.pagoda, [-wide * 1.24, y - 0.05, -wide * 1.24], [wide * 1.24, y + 0.05, wide * 1.24])
      kit.box(g, LOOK.pagoda, [-wide * 1.12, y + tall - 0.12, -wide * 1.12], [wide * 1.12, y + tall, wide * 1.12])
      for (const u of [-1, -0.36, 0.36, 1])
        for (const v of [-1, 1]) {
          kit.box(g, LOOK.pagoda, [u * wide - 0.04, y, v * wide - 0.04], [u * wide + 0.04, y + tall, v * wide + 0.04])
          kit.box(g, LOOK.pagoda, [v * wide - 0.04, y, u * wide - 0.04], [v * wide + 0.04, y + tall, u * wide + 0.04])
        }
      const eave = (2.55 - k * 0.24) * s
      const profile: [number, number][] = [
        [wide * 0.6, 0],
        [eave, 0.06],
        [eave * 0.99, 0.12],
        [eave * 0.7, 0.24 * s + 0.05],
        [eave * 0.42, 0.56 * s],
        [0.0001, 0.62 * s],
      ]
      const roof = new THREE.LatheGeometry(
        profile.map(([r, h]) => new THREE.Vector2(r, h)),
        4,
      ).rotateY(Math.PI / 4)
      kit.add(g, roof.translate(0, y + tall, 0), LOOK.roof, { shade: 0.5 })
    }
    kit.add(g, new THREE.CylinderGeometry(0.02, 0.05, 2.1 * s, 6).translate(0, 8.3 * s, 0), LOOK.dark)
    for (let k = 0; k < 5; k++)
      kit.add(g, new THREE.CylinderGeometry(0.1 - k * 0.012, 0.1 - k * 0.012, 0.03, 8).translate(0, (7.75 + k * 0.24) * s, 0), LOOK.dark)
  })
}

export function buildings(kit: Kit) {
  hut(kit)
  pagoda(kit)
}
