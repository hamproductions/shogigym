import * as THREE from 'three'
import { ramp, rise, type Kit, type P3, type Paint } from '../kit'
import { EDGE, GROUND, LOOK } from './looks'
import { PLANS, trees, type Tree } from './maples'
import { shrubs } from './shrubs'
import { level } from './terrain'

const MOSS = new THREE.Color(0x5f7a1e)
const GREEN = new THREE.Color(0x8a9a4a)
const FAR = -10.2

const STRIPS = 3

function ground(kit: Kit, strip: number) {
  const [x0, x1, z1] = [-8.5, 8.5, EDGE + 0.5]
  const g = new THREE.PlaneGeometry(x1 - x0, z1 - FAR, 56, 39).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z1 + FAR) / 2)
  const position = g.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < position.count; i++) position.setY(i, level(position.getX(i), position.getZ(i)))
  g.computeVertexNormals()
  const faces = g.getIndex()!
  const length = faces.count / STRIPS
  g.setIndex(new THREE.BufferAttribute(faces.array.slice(strip * length, (strip + 1) * length), 1))
  kit.add('garden', g, LOOK.ground, {
    paint: (p, _, tint) => tint.lerp(GREEN, 0.75 * ramp(-p.z, 8.3, 9)),
    ao: (p) => 0.5 + 0.5 * ramp(-p.z, -EDGE - 0.1, -EDGE + 0.7),
  })
}

export type Rock = { size: P3; at: P3; seed: number; flat: number }

export function onRock({ size, at, seed, flat }: Rock, v: THREE.Vector3) {
  const n =
    Math.sin(v.x * 2.3 + seed) * Math.sin(v.y * 2.1 + seed * 1.7) * Math.sin(v.z * 2.6 + seed * 0.6) +
    0.35 * Math.sin(v.x * 5.1 + v.z * 4.3 + seed) +
    0.14 * Math.sin(v.x * 11 + v.y * 9 + seed)
  const facet = 0.1 * Math.max(Math.sin(v.x * 3 + seed * 2), Math.cos(v.z * 3.4 + v.y * 2 + seed))
  v.multiplyScalar(0.96 + 0.16 * n + facet)
  if (v.y < -0.35) v.y = -0.35
  if (v.y > 0) v.y *= flat
  const turn = seed * 1.7
  const x = v.x * size[0]
  const z = v.z * size[2]
  return v.set(at[0] + x * Math.cos(turn) + z * Math.sin(turn), at[1] + v.y * size[1], at[2] - x * Math.sin(turn) + z * Math.cos(turn))
}

const blotch = (p: THREE.Vector3) => Math.sin(p.x * 9.1 + p.y * 7) * Math.sin(p.z * 8.3 - p.y * 5 + 1) + 0.5 * Math.sin(p.x * 21 + p.z * 17 + p.y * 13)

export function rock(kit: Kit, size: P3, at: P3, seed: number, flat = 1, shade = 1, mossy = 0.6) {
  const big = Math.max(size[0], size[2]) > 0.28
  const g = big ? new THREE.SphereGeometry(1, 28, 16) : new THREE.SphereGeometry(1, 20, 12)
  const position = g.getAttribute('position') as THREE.BufferAttribute
  const v = new THREE.Vector3()
  for (let i = 0; i < position.count; i++) position.setXYZ(i, ...onRock({ size, at, seed, flat }, v.fromBufferAttribute(position, i)).toArray())
  g.computeVertexNormals()
  const foot = at[1] - 0.35 * size[1]
  kit.add('garden', g, LOOK.stone, {
    shade,
    ao: (p) => 0.3 + 0.7 * ramp(p.y, foot, foot + size[1] * 0.8),
    paint: (p, n, tint) => {
      const shaded = 0.55 * Math.max(n.z, 0) + 0.75 * Math.max(n.y, 0) + 0.3 * (1 - ramp(p.y, foot, foot + size[1] * 0.7))
      tint.lerp(MOSS, 0.95 * ramp(shaded * (0.55 + mossy) + 0.2 * blotch(p), 0.42, 0.74))
    },
  })
}

function stones(kit: Kit) {
  kit.box('garden', LOOK.stone, [-0.3, GROUND - 0.05, EDGE - 0.52], [0.56, GROUND + 0.205, EDGE - 0.1], {
    bevel: 0.05,
    shade: 1.4,
    ao: rise(GROUND, GROUND + 0.16, 0.45),
    paint: (p, n, tint) => tint.lerp(MOSS, 0.8 * ramp(0.4 * (1 - ramp(p.y, GROUND, GROUND + 0.12)) + 0.15 * blotch(p) * (1 - n.y), 0.25, 0.5)),
  })
  const path = [
    [0.3, -5.35, 0.21],
    [0.72, -5.75, 0.19],
    [0.5, -6.3, 0.22],
    [0.95, -6.75, 0.18],
    [0.72, -7.3, 0.2],
    [1.15, -7.8, 0.18],
  ]
  path.forEach(([x, z, r], i) => rock(kit, [r * 1.2, 0.09, r], [x, level(x, z) + 0.006, z], 10 + i, 0.3, 0.95 + kit.random() * 0.2, -0.05))
}

export const boulders: Rock[] = [
  [-2.9, -6.6, 0.46, 0.4],
  [-2.2, -7.2, 0.3, 0.24],
  [2.95, -6.3, 0.4, 0.34],
  [3.6, -7.6, 0.55, 0.5],
  [-0.75, -8.4, 0.42, 0.3],
  [-4.6, -7.8, 0.6, 0.5],
  [1.9, -8.9, 0.4, 0.3],
].map(([x, z, s, h], i) => ({ size: [s, h, s * 0.8], at: [x, level(x, z) + h * 0.22, z], seed: 30 + i, flat: 1 }))

export const BASIN: P3 = [1.72, GROUND, -5.95]

function basin(kit: Kit) {
  const [x, y, z] = BASIN
  rock(kit, [0.34, 0.34, 0.31], [x, y + 0.13, z], 71, 0.75, 0.95, 0.5)
  kit.lathe(
    'garden',
    LOOK.stone,
    [
      [0.21, 0.27],
      [0.225, 0.38],
      [0.215, 0.392],
      [0.18, 0.385],
      [0.165, 0.34],
      [0.0001, 0.33],
    ],
    [x, y, z],
    { segments: 28, shade: 1.1 },
  )
  kit.add('garden', new THREE.CircleGeometry(0.178, 28).rotateX(-Math.PI / 2).translate(x, y + 0.372, z), LOOK.water)
  kit.tube(
    'garden',
    LOOK.bambooPale,
    [
      [x + 0.52, y, z - 0.16],
      [x + 0.52, y + 0.76, z - 0.16],
    ],
    0.028,
    { sides: 10, ao: rise(y, y + 0.3, 0.6) },
  )
  kit.tube(
    'garden',
    LOOK.bambooPale,
    [
      [x + 0.62, y + 0.72, z - 0.19],
      [x + 0.06, y + 0.6, z - 0.02],
    ],
    0.02,
    { sides: 10 },
  )
  const around = [
    [-0.46, 0.14, 0.17],
    [-0.12, 0.45, 0.19],
    [0.36, 0.42, 0.14],
    [0.62, 0.1, 0.18],
  ]
  around.forEach(([dx, dz, r], i) => rock(kit, [r, r * 0.6, r * 0.85], [x + dx, level(x + dx, z + dz) + r * 0.15, z + dz], 80 + i, 1, 0.85))
}

function sprig(kit: Kit, path: P3[], r: number, end: number) {
  const [a, b] = [path[0], path[path.length - 1]].map((p) => new THREE.Vector3(...p))
  const g = new THREE.CylinderGeometry(end, r, a.distanceTo(b), 3, 1, true)
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()))
  kit.add('garden', g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2), LOOK.bark, { grain: 'y' })
}

const mossy: Paint = (p, n, tint) =>
  tint.lerp(MOSS, 0.8 * ramp(0.6 * Math.max(0, n.z) + 0.8 * (1 - ramp(p.y, GROUND, GROUND + 0.9)) + 0.22 * blotch(p), 0.55, 0.95))
const isNear = (tree: Tree) => tree.plan.at[1] > -8

function trunk(kit: Kit, tree: Tree, half: number) {
  const near = isNear(tree)
  const middle = Math.ceil(tree.wood.length / 2)
  for (const { path, r, end } of tree.wood.slice(half * middle, (half + 1) * middle)) {
    if (r < 0.01) sprig(kit, path, r, end)
    else
      kit.tube('garden', LOOK.bark, path.length === 6 ? [path[0], path[2], path[4], path[5]] : path, r, {
        sides: near ? (r > 0.05 ? 11 : 6) : 4,
        taper: end,
        paint: r > 0.03 ? mossy : undefined,
      })
  }
}

function roots(kit: Kit, tree: Tree) {
  if (!isNear(tree)) return
  const [x, , z] = tree.wood[0].path[0]
  const girth = tree.wood[0].r
  for (let k = 0; k < 5; k++) {
    const turn = (k / 5) * 6.283 + kit.random() * 0.6
    const long = girth * (3 + 2.4 * kit.random())
    const at = (far: number, lift: number): P3 => {
      const [px, pz] = [x + Math.cos(turn + far) * far, z + Math.sin(turn + far) * far]
      return [px, level(px, pz) + lift, pz]
    }
    kit.tube('garden', LOOK.bark, [at(girth * 0.35, 0.24), at(girth * 1.05, 0.085), at(long * 0.6, 0.02), at(long, -0.03)], girth * 0.5, {
      sides: 6,
      taper: 0.008,
      paint: mossy,
    })
  }
}

function thickets(kit: Kit) {
  for (const { at, r, tall } of shrubs) {
    const g = new THREE.SphereGeometry(1, 12, 6).scale(r * 0.68, tall * 0.72, r * 0.64).translate(...at)
    kit.add('garden', g, LOOK.thicket, { ao: (p) => 0.35 + 0.4 * ramp(p.y, at[1], at[1] + tall) })
  }
}

export const garden: ((kit: Kit) => void)[] = [
  ...Array.from({ length: STRIPS }, (_, strip) => (kit: Kit) => ground(kit, strip)),
  stones,
  ...boulders.map(
    ({ size, at, seed, flat }) =>
      (kit: Kit) =>
        rock(kit, size, at, seed, flat, 0.95),
  ),
  basin,
  () => void trees(),
  ...PLANS.flatMap((_, k) => [(kit: Kit) => trunk(kit, trees()[k], 0), (kit: Kit) => trunk(kit, trees()[k], 1), (kit: Kit) => roots(kit, trees()[k])]),
  thickets,
]
