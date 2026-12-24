import * as THREE from 'three'
import { ramp, rise, type Kit, type Look, type P3 } from '../kit'
import { GROUND, LOOK } from './looks'

const MOSS = new THREE.Color(0x3f5226)

export function rock(kit: Kit, group: string, look: Look, size: P3, at: P3, seed: number, flat = 1, shade = 1, mossy = 0.5) {
  const g = new THREE.SphereGeometry(1, 20, 14)
  const position = g.getAttribute('position') as THREE.BufferAttribute
  const v = new THREE.Vector3()
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i)
    const n = Math.sin(v.x * 2.3 + seed) * Math.sin(v.y * 2.1 + seed * 1.7) * Math.sin(v.z * 2.6 + seed * 0.6) + 0.35 * Math.sin(v.x * 5.1 + v.z * 4.3 + seed)
    v.multiplyScalar(1 + 0.16 * n)
    if (v.y < -0.35) v.y = -0.35
    if (v.y > 0) v.y *= flat
    position.setXYZ(i, v.x * size[0], v.y * size[1], v.z * size[2])
  }
  g.computeVertexNormals()
  const foot = at[1] - 0.35 * size[1]
  kit.add(group, g.rotateY(seed * 1.7).translate(...at), look, {
    shade,
    ao: (p) => 0.5 + 0.5 * ramp(p.y, foot, foot + size[1] * 0.6),
    paint: (p, n, tint) => tint.lerp(MOSS, mossy * (1 - ramp(p.y, foot + 0.02, foot + 0.05 + size[1] * 0.45)) * (0.5 + 0.5 * Math.max(n.y, 0))),
  })
}

export function lantern(kit: Kit) {
  const at: P3 = [4.5, GROUND + 0.04, -3.3]
  const six = { segments: 6 }
  kit.lathe(
    'garden',
    LOOK.granite,
    [
      [0.0001, 0],
      [0.24, 0],
      [0.25, 0.05],
      [0.2, 0.1],
      [0.12, 0.13],
      [0.0001, 0.13],
    ],
    at,
    { ...six, ao: rise(GROUND, GROUND + 0.15, 0.6) },
  )
  kit.lathe(
    'garden',
    LOOK.granite,
    [
      [0.085, 0.13],
      [0.075, 0.36],
      [0.08, 0.6],
      [0.09, 0.62],
    ],
    at,
    { segments: 12 },
  )
  kit.lathe(
    'garden',
    LOOK.granite,
    [
      [0.0001, 0.62],
      [0.1, 0.62],
      [0.2, 0.69],
      [0.21, 0.74],
      [0.0001, 0.74],
    ],
    at,
    six,
  )
  for (let k = 0; k < 6; k++) {
    const a = (2 * Math.PI * (k + 0.5)) / 6
    kit.add(
      'garden',
      new THREE.BoxGeometry(0.035, 0.2, 0.035).rotateY(-a).translate(at[0] + 0.15 * Math.cos(a), at[1] + 0.84, at[2] + 0.15 * Math.sin(a)),
      LOOK.granite,
    )
  }
  kit.lathe(
    'garden',
    LOOK.dark,
    [
      [0.09, 0.74],
      [0.09, 0.94],
    ],
    at,
    six,
  )
  kit.lathe(
    'garden',
    LOOK.granite,
    [
      [0.0001, 0.93],
      [0.19, 0.94],
      [0.33, 0.97],
      [0.34, 1.0],
      [0.2, 1.06],
      [0.1, 1.14],
      [0.06, 1.16],
      [0.0001, 1.16],
    ],
    at,
    six,
  )
  kit.lathe(
    'garden',
    LOOK.granite,
    [
      [0.0001, 1.16],
      [0.05, 1.18],
      [0.062, 1.22],
      [0.04, 1.27],
      [0.01, 1.31],
      [0.0001, 1.31],
    ],
    at,
    { segments: 10 },
  )
}

export function basin(kit: Kit) {
  const x = 3.35
  const z = -2.25
  const y = GROUND
  rock(kit, 'garden', LOOK.stone, [0.3, 0.3, 0.28], [x, y + 0.12, z], 71, 0.8, 0.85)
  kit.lathe(
    'garden',
    LOOK.granite,
    [
      [0.14, 0.3],
      [0.16, 0.34],
      [0.15, 0.345],
      [0.12, 0.3],
      [0.0001, 0.29],
    ],
    [x, y + 0.02, z],
    { segments: 20 },
  )
  kit.add('garden', new THREE.CircleGeometry(0.146, 20).rotateX(-Math.PI / 2).translate(x, y + 0.345, z), LOOK.water)
  kit.tube(
    'garden',
    LOOK.bamboo,
    [
      [x + 0.42, y + 0.02, z + 0.1],
      [x + 0.42, y + 0.62, z + 0.1],
    ],
    0.022,
    { sides: 8 },
  )
  kit.tube(
    'garden',
    LOOK.bamboo,
    [
      [x + 0.46, y + 0.56, z + 0.11],
      [x + 0.1, y + 0.46, z + 0.02],
    ],
    0.014,
    { sides: 8 },
  )
  kit.tube(
    'garden',
    LOOK.bamboo,
    [
      [x - 0.16, y + 0.37, z - 0.2],
      [x + 0.2, y + 0.37, z + 0.14],
    ],
    0.005,
    { sides: 6 },
  )
  const stones = [
    [-0.42, -0.1, 0.16],
    [0.1, -0.45, 0.2],
    [-0.3, 0.36, 0.13],
    [0.38, 0.42, 0.15],
  ]
  stones.forEach(([dx, dz, r], i) => rock(kit, 'garden', LOOK.stone, [r, r * 0.6, r * 0.85], [x + dx, y + r * 0.2, z + dz], 80 + i, 1, 0.75))
}

export function maple(kit: Kit) {
  const tips: THREE.Vector3[] = []
  const grow = (start: THREE.Vector3, direction: THREE.Vector3, length: number, radius: number, depth: number) => {
    const points = [start]
    const d = direction.clone().normalize()
    for (let k = 1; k < 5; k++) {
      d.add(new THREE.Vector3(kit.random() - 0.5, (kit.random() - 0.5) * 0.5, kit.random() - 0.5).multiplyScalar(0.32)).normalize()
      points.push(points[k - 1].clone().addScaledVector(d, length / 4))
    }
    kit.tube(
      'tall',
      LOOK.bark,
      points.map((p) => p.toArray()),
      radius,
      { sides: depth < 2 ? 7 : 5, taper: radius * 0.55 },
    )
    if (depth >= 3) {
      tips.push(...points.slice(2))
      return
    }
    if (depth >= 2) tips.push(...points.slice(3))
    for (let i = 0; i < (depth < 1 ? 2 : 3); i++) {
      const side = new THREE.Vector3(kit.random() - 0.5, 0.1 + kit.random() * 0.25, kit.random() - 0.5).normalize()
      grow(
        points[4],
        d
          .clone()
          .multiplyScalar(0.55)
          .add(side)
          .normalize()
          .add(new THREE.Vector3(-0.12, 0, 0)),
        length * 0.72,
        radius * 0.55,
        depth + 1,
      )
    }
  }
  grow(new THREE.Vector3(5.0, GROUND, -0.6), new THREE.Vector3(-0.12, 1, 0.05), 1.35, 0.075, 0)
  const tint = new THREE.Color()
  for (const tip of tips)
    for (let k = 0; k < 9; k++) {
      const at = tip.clone().add(new THREE.Vector3(kit.random() - 0.5, (kit.random() - 0.5) * 0.6, kit.random() - 0.5).multiplyScalar(0.42))
      const size = 0.05 + kit.random() * 0.04
      const leaf = new THREE.CircleGeometry(size, 5)
      leaf
        .rotateX(-Math.PI / 2 + kit.random() - 0.5)
        .rotateZ(kit.random() - 0.5)
        .rotateY(kit.random() * 6.28)
      const warm = kit.random()
      const height = ramp(at.y, GROUND + 1.2, GROUND + 2.8)
      tint.setRGB(0.32 + 0.3 * warm, 0.5 + 0.14 * warm, 0.08 + 0.05 * warm)
      kit.add('tall', leaf.translate(at.x, at.y, at.z), LOOK.leaf, { tint, shade: 0.6 + 0.55 * height + kit.random() * 0.25 })
    }
}
