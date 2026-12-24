import * as THREE from 'three'
import { ramp, rise, type Kit, type P3 } from '../kit'
import { H, HEARTH, LOOK } from './looks'

const { x: X, z: Z, half: R, rim } = HEARTH
const DEEP = -0.13
export const FIRE: P3 = [X, DEEP + 0.05, Z]
export const KETTLE: P3 = [X, 0.3, Z]

function ashes(kit: Kit) {
  const inner = R - rim
  const g = new THREE.PlaneGeometry(2 * inner, 2 * inner, 84, 12).rotateX(-Math.PI / 2)
  const position = g.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i)
    const z = position.getZ(i)
    const r = Math.hypot(x, z)
    const wall = inner - Math.max(Math.abs(x), Math.abs(z))
    const comb = 0.005 * Math.sin(x * 160) * ramp(r, 0.17, 0.25) * ramp(wall, 0.015, 0.07)
    position.setY(i, DEEP + comb + 0.035 * Math.exp(-(r * r) / 0.02) + 0.02 * ramp(r, inner * 0.8, inner * 1.3))
  }
  g.computeVertexNormals()
  kit.add('floor', g.translate(X, 0, Z), LOOK.ash, { ao: (p) => 0.55 + 0.45 * ramp(R - rim - Math.max(Math.abs(p.x - X), Math.abs(p.z - Z)), 0, 0.12) })
}

function embers(kit: Kit) {
  for (let k = 0; k < 23; k++) {
    const turn = kit.random() * 6.283
    const far = Math.sqrt(kit.random()) * 0.135
    const size = 0.014 + kit.random() * 0.02
    const hot = 1 - far / 0.15
    const g = new THREE.IcosahedronGeometry(size, 0).scale(1.3, 0.8, 1).rotateY(turn * 3)
    const look = kit.random() < 0.25 + 0.6 * hot ? { ...LOOK.coal, glow: 0.8 + 3.4 * hot * kit.random() } : LOOK.char
    kit.add('floor', g.translate(X + Math.cos(turn) * far, DEEP + 0.035 + hot * 0.018, Z + Math.sin(turn) * far), look)
  }
}

function logs(kit: Kit) {
  for (let k = 0; k < 5; k++) {
    const turn = (k / 5) * 6.283 + 0.4
    const out = 0.25 + 0.03 * Math.sin(k * 3)
    const end: P3 = [X + Math.cos(turn) * out, DEEP + 0.035, Z + Math.sin(turn) * out]
    const tip: P3 = [X + Math.cos(turn) * 0.035, DEEP + 0.085, Z + Math.sin(turn) * 0.035]
    const mid: P3 = [(end[0] + tip[0]) / 2, (end[1] + tip[1]) / 2 + 0.004, (end[2] + tip[2]) / 2]
    kit.tube('floor', LOOK.logs, [end, mid, tip], 0.023, {
      sides: 9,
      taper: 0.018,
      paint: (p, _, tint) => tint.multiplyScalar(0.12 + 0.88 * ramp(Math.hypot(p.x - X, p.z - Z), 0.07, 0.17)),
    })
    kit.add('floor', new THREE.CircleGeometry(0.022, 10).rotateY(Math.PI / 2 - turn).translate(...end), { ...LOOK.logs, tint: 0xc09a6a })
  }
}

function frame(kit: Kit) {
  const y = 0.012
  for (const s of [-1, 1]) {
    const a = s * (R - rim / 2)
    kit.box('floor', LOOK.chest, [X - R, -0.04, Z + a - rim / 2], [X + R, y, Z + a + rim / 2], { bevel: 0.007 })
    kit.box('floor', LOOK.chest, [X + a - rim / 2, -0.04, Z - R + rim], [X + a + rim / 2, y - 0.0008, Z + R - rim], { bevel: 0.007, grain: 'z' })
    const inner = R - rim
    kit.box('floor', LOOK.clayDark, [X - inner, DEEP - 0.02, Z + s * inner - 0.012], [X + inner, -0.02, Z + s * inner + 0.012], { ao: rise(DEEP, 0, 0.5) })
    kit.box('floor', LOOK.clayDark, [X + s * inner - 0.012, DEEP - 0.02, Z - inner], [X + s * inner + 0.012, -0.02, Z + inner], { ao: rise(DEEP, 0, 0.5) })
  }
}

function kettle(kit: Kit) {
  const [x, y, z] = KETTLE
  kit.lathe(
    'floor',
    LOOK.iron,
    [
      [0.0001, 0],
      [0.06, 0.002],
      [0.098, 0.02],
      [0.112, 0.048],
      [0.121, 0.052],
      [0.121, 0.06],
      [0.112, 0.066],
      [0.108, 0.1],
      [0.09, 0.135],
      [0.062, 0.152],
      [0.055, 0.156],
      [0.055, 0.163],
      [0.0001, 0.163],
    ],
    [x, y, z],
    { segments: 36 },
  )
  kit.lathe(
    'floor',
    LOOK.iron,
    [
      [0.057, 0.163],
      [0.054, 0.17],
      [0.03, 0.177],
      [0.008, 0.18],
      [0.007, 0.188],
      [0.013, 0.194],
      [0.012, 0.202],
      [0.0001, 0.206],
    ],
    [x, y, z],
    { segments: 24 },
  )
  for (let row = 0; row < 3; row++)
    for (let k = 0; k < 24; k++) {
      const a = (2 * Math.PI * (k + 0.5 * (row % 2))) / 24
      const r = [0.1108, 0.1092, 0.1068][row]
      const stud = new THREE.OctahedronGeometry(0.0042, 0)
      stud.setAttribute('normal', stud.getAttribute('position').clone())
      stud.normalizeNormals()
      kit.add('floor', stud.translate(x + Math.cos(a) * r, y + 0.075 + row * 0.013, z + Math.sin(a) * r), LOOK.iron)
    }
  kit.tube(
    'floor',
    LOOK.iron,
    [
      [x + 0.09, y + 0.075, z + 0.045],
      [x + 0.13, y + 0.092, z + 0.065],
      [x + 0.147, y + 0.12, z + 0.0735],
      [x + 0.162, y + 0.143, z + 0.081],
    ],
    0.02,
    { sides: 12, taper: 0.009 },
  )
  const bow: P3[] = Array.from({ length: 13 }, (_, k) => {
    const a = (Math.PI * k) / 12
    return [x - Math.cos(a) * 0.095 * 0.894, y + 0.125 + 0.15 * Math.sin(a), z - Math.cos(a) * 0.095 * 0.447]
  })
  kit.tube('floor', LOOK.iron, bow, 0.0065, { sides: 8 })
}

function fish(kit: Kit, y: number) {
  const g = new THREE.SphereGeometry(1, 28, 16)
  const position = g.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < position.count; i++) {
    const u = position.getX(i)
    const tail = ramp(-u, 0.45, 1)
    const girth = (1 - 0.72 * ramp(-u, 0.1, 0.72)) * (1 + 1.5 * tail * tail)
    position.setXYZ(i, u * 0.21, position.getY(i) * 0.052 * girth + 0.024 * Math.sin((u + 0.3) * 2.2), position.getZ(i) * 0.021 * (1 - 0.6 * tail))
  }
  g.computeVertexNormals()
  const turn = new THREE.Matrix4().makeRotationY(-0.35).setPosition(X, y, Z)
  kit.within(turn, () => {
    kit.add('floor', g, LOOK.bamboo, { shade: 1.25 })
    for (const s of [-1, 1]) {
      kit.add('floor', new THREE.SphereGeometry(0.0065, 10, 8).translate(0.155, 0.028, s * 0.013), LOOK.iron)
      const fin = new THREE.ConeGeometry(0.03, 0.09, 4)
        .scale(1, 1, 0.18)
        .rotateZ(s > 0 ? 2.5 : 0.7)
        .translate(0.02, s > 0 ? -0.045 : 0.07, 0)
      kit.add('floor', fin, LOOK.bamboo)
    }
  })
}

function hook(kit: Kit) {
  const [x, y, z] = KETTLE
  const top = y + 0.275
  kit.tube(
    'floor',
    LOOK.iron,
    [
      [x, top + 0.17, z],
      [x, top + 0.05, z],
      [x + 0.024, top + 0.004, z],
      [x, top - 0.012, z],
      [x - 0.024, top + 0.012, z],
      [x - 0.026, top + 0.04, z],
    ],
    0.0062,
    { sides: 8 },
  )
  fish(kit, top + 0.2)
  kit.tube(
    'up',
    LOOK.bamboo,
    [
      [x, top + 0.24, z],
      [x, top + 0.9, z],
      [x, H + 0.05, z],
    ],
    0.024,
    { sides: 12 },
  )
  for (const at of [top + 0.36, top + 0.75, top + 1.15, top + 1.55])
    kit.add('up', new THREE.TorusGeometry(0.0245, 0.0035, 6, 16).rotateX(Math.PI / 2).translate(x, at, z), LOOK.bamboo)
  for (const s of [-1, 1])
    kit.tube(
      'up',
      LOOK.rope,
      [
        [x + s * 0.026, top + 0.42, z],
        [x + s * 0.05, top + 0.32, z],
        [x + s * 0.02, top + 0.24, z],
      ],
      0.007,
      { sides: 6 },
    )
}

function tongs(kit: Kit) {
  for (const [dx, dz] of [
    [0.33, -0.3],
    [0.35, -0.24],
  ])
    kit.tube(
      'floor',
      LOOK.iron,
      [
        [X + dx, DEEP - 0.01, Z + dz],
        [X + dx - 0.01, 0.02, Z + dz + 0.01],
        [X + dx - 0.02, 0.15, Z + dz + 0.02],
      ],
      0.0035,
      { sides: 6 },
    )
}

export const hearth = [frame, ashes, embers, embers, logs, kettle, hook, tongs]
