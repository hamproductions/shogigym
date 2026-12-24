import * as THREE from 'three'
import { ramp, rise, type Kit, type P3 } from '../kit'
import { plank } from './planks'
import { BACK, EAVE, EDGE, ENGAWA, FRONT, GATE, GROUND, H, HEARTH, LEFT, LINTEL, LOOK, MATS, RIGHT, TRIM, W, type AutumnLook } from './looks'

const LAYOUT = [
  [0, 0, 1, 2],
  [1, 0, 2, 1],
  [3, 0, 1, 2],
  [1, 1, 1, 2],
  [2, 1, 1, 2],
  [0, 2, 1, 2],
  [3, 2, 1, 2],
  [1, 3, 2, 1],
]

function mats(kit: Kit) {
  for (const [x, y, w, h] of LAYOUT) {
    const wide = w === 2
    const cx = -MATS + (x + w / 2) * W
    const cz = -MATS + (y + h / 2) * W
    const sx = w * W - 0.0015
    const sz = h * W - 0.0015
    plank(kit, 'floor', LOOK.tatami, [cx - sx / 2, cx + sx / 2], [cz - sz / 2, cz + sz / 2], {
      bevel: 0.004,
      paint: (p, _, tint) => tint.multiplyScalar(p.y < -0.001 ? 0.3 : 1),
      grain: wide ? 'z' : 'x',
      shade: (wide ? 1 : 0.94) * (0.98 + kit.random() * 0.04),
    })
    for (const side of [-1, 1]) {
      const u = side * ((wide ? sz : sx) / 2 - 0.015)
      const edge = { y: 0.0008, bevel: 0.004 }
      if (wide) plank(kit, 'floor', LOOK.heri, [cx - sx / 2, cx + sx / 2], [cz + u - 0.015, cz + u + 0.015], edge)
      else plank(kit, 'floor', LOOK.heri, [cx + u - 0.015, cx + u + 0.015], [cz - sz / 2, cz + sz / 2], { ...edge, grain: 'z' })
    }
  }
}

type Hole = [number, number, number, number]

const edge = MATS + TRIM

function surround(kit: Kit) {
  for (const s of [-1, 1]) {
    kit.box('floor', LOOK.trim, [-edge, -0.03, s * (MATS + TRIM / 2) - TRIM / 2], [edge, 0.003, s * (MATS + TRIM / 2) + TRIM / 2], { bevel: 0.004 })
    kit.box('floor', LOOK.trim, [s * (MATS + TRIM / 2) - TRIM / 2, -0.03, -MATS], [s * (MATS + TRIM / 2) + TRIM / 2, 0.003, MATS], { bevel: 0.004, grain: 'z' })
  }
  kit.box('floor', LOOK.dark, [LEFT, -0.24, FRONT], [RIGHT, -0.2, BACK])
}

const boards =
  (x0: number, x1: number, count: number) =>
  (kit: Kit): void => {
    const { x, z, half } = HEARTH
    const holes: Hole[] = [
      [-edge, edge, -edge, edge],
      [x - half, x + half, z - half, z + half],
    ]
    for (let k = 0; k < count; k++) {
      const a = x0 + ((x1 - x0) * k) / count
      const b = x0 + ((x1 - x0) * (k + 1)) / count
      let at = FRONT + 0.05
      const cuts = holes.filter((hole) => hole[0] < b - 0.01 && hole[1] > a + 0.01).sort((p, q) => p[2] - q[2])
      for (const [, , z0, z1] of [...cuts, [0, 0, BACK, BACK]]) {
        if (z0 - at > 0.01) {
          const joint = z0 - at > 3 ? at + 1.4 + kit.random() * 1.6 : z0
          for (const [s, e] of [
            [at, joint],
            [joint, z0],
          ])
            if (e - s > 0.01) plank(kit, 'floor', LOOK.boards, [a, b], [s, e], { grain: 'z', shade: 0.72 + kit.random() * 0.5 })
        }
        at = z1
      }
    }
  }

export const floor = [surround, mats, boards(LEFT, -edge, 4), boards(-edge, edge, 14), boards(edge, RIGHT, 3)]

type Log = { from: P3; to: P3; r: number; seed: number }

function along({ from, to, r, seed }: Log, t: number): P3 {
  const sway = 0.35 * r
  const [x, y, z] = from.map((a, k) => a + (to[k] - a) * t)
  return [x + Math.sin(seed + t * 5) * sway * 0.4, y + Math.sin(seed * 2 + t * 4) * sway, z + Math.cos(seed + t * 4) * sway]
}

function log(kit: Kit, group: string, look: AutumnLook, beam: Log) {
  const { r, seed } = beam
  const points = [0, 0.33, 0.66, 1].map((t) => along(beam, t))
  kit.tube(group, look, points, r, { sides: 12, taper: r * (0.9 + 0.08 * Math.sin(seed)), shade: 1.3 + kit.random() * 0.4 })
}

function lashing(kit: Kit, under: Log, over: Log) {
  const low = along(under, (over.from[0] - LEFT) / (RIGHT - LEFT))
  const high = along(over, (under.from[2] - FRONT) / (BACK - FRONT))
  const rings = [
    { y: low[1], r: under.r + 0.006 },
    { y: high[1], r: over.r + 0.006 },
  ]
  for (const side of [-1, 1])
    for (const k of [-0.5, 0.5]) {
      const off = (k * 0.034) / Math.SQRT2
      const loop: P3[] = Array.from({ length: 9 }, (_, j) => {
        const sin = Math.sin((j / 4) * Math.PI)
        const cos = Math.cos((j / 4) * Math.PI)
        const [{ y, r, reach }] = rings
          .map((ring) => ({ ...ring, reach: ring.r * Math.hypot(Math.SQRT2 * cos, sin) }))
          .sort((p, q) => q.y * sin + q.reach - p.y * sin - p.reach)
        const out = (Math.SQRT2 * r * r * cos) / reach
        return [high[0] + out + off * side, y + (r * r * sin) / reach, low[2] + out * side - off]
      })
      kit.tube('up', LOOK.rope, loop, 0.0165, { sides: 4, shade: 1 + kit.random() * 0.3 })
    }
}

const POSTS = [LEFT + 0.08, GATE.post, RIGHT - 0.08]

const UNDER: Log[] = [-2.7, -1.0, 0.9, 2.3].map((z, k) => ({ from: [LEFT, H, z], to: [RIGHT, H, z], r: 0.115, seed: k + 1 }))
const OVER: Log[] = [-1.5, 0.2, 1.6].map((x, k) => ({ from: [x, H + 0.21, FRONT], to: [x, H + 0.21, BACK], r: 0.09, seed: k + 7 }))
const RIDGE = 4.1

function beams(kit: Kit) {
  for (const beam of [...UNDER, ...OVER]) log(kit, 'up', LOOK.beam, beam)
}

const ropes = OVER.map((over) => (kit: Kit) => {
  for (const under of UNDER.slice(0, 3)) lashing(kit, under, over)
})

function firelit(p: THREE.Vector3, _: THREE.Vector3, tint: THREE.Color) {
  const far = (p.x - HEARTH.x) ** 2 + (p.z - HEARTH.z) ** 2
  tint.multiplyScalar(0.75 + 1.5 * Math.exp(-far / 2.6))
}

function thatching(kit: Kit) {
  const ridge = RIDGE
  for (const s of [-1, 1]) {
    const run = (BACK - FRONT) / 2
    const middle = (BACK + FRONT) / 2
    const slope = Math.atan2(ridge - H, run)
    const sheet = new THREE.PlaneGeometry(RIGHT - LEFT, run / Math.cos(slope), 9, 6)
      .rotateX(Math.PI / 2 + s * slope)
      .translate((LEFT + RIGHT) / 2, (ridge + H) / 2 + 0.11, middle + (s * run) / 2)
    kit.add('up', sheet, LOOK.roof, { grain: 'z', paint: firelit })
    for (let k = 0; k < 14; k++) {
      const x = LEFT + 0.2 + (k * (RIGHT - LEFT - 0.4)) / 13
      const pole = new THREE.CylinderGeometry(0.028, 0.032, run / Math.cos(slope), 7)
        .rotateX(Math.PI / 2 + s * slope)
        .translate(x, (ridge + H) / 2 + 0.07, middle + (s * run) / 2)
      kit.add('up', pole, LOOK.bamboo, { grain: 'z', shade: 1.5 + kit.random() * 0.5, paint: firelit })
    }
  }
}

export const roof = [beams, ...ropes, thatching, gables]

function gables(kit: Kit) {
  for (const [group, x] of [
    ['nx', LEFT],
    ['px', RIGHT],
  ] as const) {
    const g = new THREE.BufferGeometry()
    const [low, high, top, z0, z1] = [H, H + 0.18, RIDGE + 0.18, FRONT - 0.1, BACK + 0.1]
    const [a, b, c, d]: P3[] = [
      [x, low, z0],
      [x, low, z1],
      [x, high, z1],
      [x, high, z0],
    ]
    const peak: P3 = [x, top, (FRONT + BACK) / 2]
    g.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c, a, c, d, d, c, peak].flat(), 3))
    kit.add(group, g, LOOK.gable, { grain: 'z', shade: 0.8 })
  }
}

function clayWall(kit: Kit, group: string, lo: P3, hi: P3) {
  kit.box(group, LOOK.clay, lo, hi, { ao: (p) => (0.62 + 0.38 * ramp(p.y, 0, 0.5)) * (1 - 0.45 * ramp(p.y, 1.5, H)) })
}

function plaster(kit: Kit) {
  const deep = 0.05
  clayWall(kit, 'nx', [LEFT - deep, 0, FRONT], [LEFT, H + 0.1, BACK])
  clayWall(kit, 'px', [RIGHT, 0, FRONT], [RIGHT + deep, H + 0.1, BACK])
  clayWall(kit, 'pz', [LEFT, 0, BACK], [RIGHT, H + 0.2, BACK + deep])
  for (const [group, x, s] of [
    ['nx', LEFT, 1],
    ['px', RIGHT, -1],
  ] as const) {
    for (const z of [FRONT + 0.1, -1.0, 0.9, BACK - 0.09])
      kit.box(group, LOOK.soot, [x - s * 0.02, 0, z - 0.085], [x + s * 0.06, H, z + 0.085], { bevel: 0.01, grain: 'y' })
    kit.box(group, LOOK.soot, [x - s * 0.02, 1.72, FRONT], [x + s * 0.045, 1.86, BACK], { bevel: 0.008, grain: 'z' })
    kit.box(group, LOOK.soot, [x - s * 0.02, 0, FRONT], [x + s * 0.04, 0.12, BACK], { bevel: 0.006, grain: 'z' })
  }
  for (const x of [LEFT + 0.09, -0.62, 1.0, RIGHT - 0.09])
    kit.box('pz', LOOK.soot, [x - 0.085, 0, BACK - 0.06], [x + 0.085, H, BACK + 0.02], { bevel: 0.01, grain: 'y' })
  kit.box('pz', LOOK.soot, [LEFT, 1.8, BACK - 0.05], [RIGHT, 1.96, BACK + 0.02], { bevel: 0.008 })
}

export const walls = [plaster, doors, hiddenLattice]

function doors(kit: Kit) {
  const z = BACK - 0.03
  for (let k = 0; k < 2; k++) {
    const x0 = -2.72 + k * 1.02
    const x1 = x0 + 1.02
    const face = z - k * 0.02
    const boards = 5
    for (let b = 0; b < boards; b++) {
      const a = x0 + 0.04 + ((x1 - x0 - 0.08) * b) / boards
      kit.box('pz', LOOK.door, [a, 0.04, face - 0.01], [a + (x1 - x0 - 0.08) / boards - 0.002, 1.8, face + 0.01], {
        grain: 'y',
        shade: 0.8 + kit.random() * 0.35,
        ao: rise(0, 0.5, 0.7),
      })
    }
    for (const x of [x0, x1 - 0.045]) kit.box('pz', LOOK.doorFrame, [x, 0.02, face - 0.024], [x + 0.045, 1.8, face + 0.012], { bevel: 0.004, grain: 'y' })
    for (const y of [0.02, 0.5, 0.98, 1.4]) kit.box('pz', LOOK.doorFrame, [x0 + 0.04, y, face - 0.022], [x1 - 0.04, y + 0.05, face], { bevel: 0.004 })
  }
}

function hiddenLattice(kit: Kit) {
  const [z0, z1, y0, y1] = [-0.55, 0.45, 0.85, 1.6]
  const x = RIGHT - 0.005
  const paper = new THREE.PlaneGeometry(z1 - z0, y1 - y0, 10, 8).rotateY(-Math.PI / 2).translate(x - 0.004, (y0 + y1) / 2, (z0 + z1) / 2)
  kit.add('px', paper, LOOK.washi, {
    paint: (p, _, tint) => tint.multiplyScalar(0.2 + 0.26 * Math.exp(-((p.z + 0.12) ** 2 / 0.1 + (p.y - 1.32) ** 2 / 0.12))),
  })
  for (let k = 0; k <= 9; k++) {
    const z = z0 + ((z1 - z0) * k) / 9
    kit.add('px', new THREE.CylinderGeometry(0.009, 0.009, y1 - y0, 7).translate(x - 0.02, (y0 + y1) / 2, z), LOOK.bamboo, { grain: 'y' })
  }
  for (const y of [y0, (y0 + y1) / 2, y1])
    kit.add('px', new THREE.CylinderGeometry(0.009, 0.009, z1 - z0, 7).rotateX(Math.PI / 2).translate(x - 0.034, y, (z0 + z1) / 2), LOOK.bamboo, { grain: 'z' })
  for (const y of [y0 - 0.05, y1]) kit.box('px', LOOK.soot, [x - 0.05, y, z0 - 0.05], [x + 0.01, y + 0.05, z1 + 0.05], { bevel: 0.005, grain: 'z' })
  for (const z of [z0 - 0.05, z1]) kit.box('px', LOOK.soot, [x - 0.05, y0, z], [x + 0.01, y1, z + 0.05], { bevel: 0.005, grain: 'y' })
}

export function opening(kit: Kit) {
  const g = 'nz'
  for (const [k, x] of POSTS.entries()) {
    const r = k === 1 ? 0.075 : 0.1
    kit.add(g, new THREE.CylinderGeometry(r * 0.94, r * 1.04, H, 20, 1, true).translate(x, H / 2, FRONT), LOOK.soot, { grain: 'y', shade: 1.15 })
  }
  log(kit, g, LOOK.soot, { from: [LEFT, LINTEL + 0.13, FRONT], to: [RIGHT, LINTEL + 0.13, FRONT], r: 0.125, seed: 3 })
  kit.box(g, LOOK.clayDark, [LEFT, LINTEL + 0.2, FRONT - 0.03], [RIGHT, H + 0.2, FRONT + 0.03], { shade: 0.6 })
  kit.box(g, LOOK.trim, [LEFT, -0.03, FRONT - 0.07], [RIGHT, 0.004, FRONT + 0.05], { bevel: 0.004 })
  shoji(kit, 1.94, 0.66, 0)
  shoji(kit, 2.14, 0.66, 1)
}

function shoji(kit: Kit, x: number, w: number, track: number) {
  const z = FRONT - 0.02 + track * 0.034
  const box = (x0: number, y0: number, x1: number, y1: number, depth: number, grain: 'x' | 'y') =>
    kit.box('nz', LOOK.shojiWood, [x0, y0, z - depth], [x1, y1, z + depth], { bevel: 0.002, grain })
  for (const e of [x - w / 2, x + w / 2 - 0.032]) box(e, 0, e + 0.032, LINTEL, 0.015, 'y')
  for (const y of [0, 0.34, LINTEL - 0.04]) box(x - w / 2 + 0.032, y, x + w / 2 - 0.032, y + 0.036, 0.015, 'x')
  kit.box('nz', LOOK.door, [x - w / 2 + 0.03, 0.03, z - 0.004], [x + w / 2 - 0.03, 0.35, z + 0.004])
  for (let c = 1; c < 4; c++) box(x - w / 2 + (w * c) / 4 - 0.004, 0.37, x - w / 2 + (w * c) / 4 + 0.004, LINTEL - 0.04, 0.008, 'y')
  for (let r = 1; r < 7; r++) box(x - w / 2 + 0.03, 0.37 + r * 0.22, x + w / 2 - 0.03, 0.378 + r * 0.22, 0.008, 'x')
  kit.add('nz', new THREE.PlaneGeometry(w - 0.06, LINTEL - 0.4).translate(x, 0.37 + (LINTEL - 0.4) / 2, z - 0.0085), LOOK.shojiPaper)
}

export function veranda(kit: Kit) {
  const planks = 6
  const x0 = LEFT - 0.9
  const x1 = RIGHT + 0.9
  for (let k = 0; k < planks; k++) {
    const z = EDGE + (ENGAWA * k) / planks
    kit.box('garden', LOOK.engawa, [x0, -0.075, z + 0.0015], [x1, -0.035, z + ENGAWA / planks - 0.0015], { bevel: 0.004, shade: 0.8 + kit.random() * 0.35 })
  }
  kit.box('garden', LOOK.soot, [x0, -0.2, EDGE + 0.01], [x1, -0.075, EDGE + 0.06], { bevel: 0.006 })
  kit.box('garden', LOOK.dark, [x0, GROUND, EDGE + 0.3], [x1, -0.075, FRONT])
  for (const x of [-2.4, -0.7, 1.02, 2.4])
    kit.box('garden', LOOK.soot, [x - 0.05, GROUND, EDGE + 0.05], [x + 0.05, -0.075, EDGE + 0.15], { bevel: 0.006, grain: 'y' })
}

function fringe(kit: Kit, x0: number, x1: number) {
  const reeds = 1300
  const points: number[] = []
  for (let k = 0; k < reeds; k++) {
    const x = x0 + ((x1 - x0) * (k + kit.random())) / reeds
    const z = EAVE.z + 0.02 + kit.random() * 0.08
    const wide = 0.008 + kit.random() * 0.006
    const tip = EAVE.y - 0.004 - 0.05 * kit.random() ** 2.2 - 0.012 * Math.sin(x * 5) ** 2
    points.push(x - wide, EAVE.y + 0.07, z, x + (kit.random() - 0.5) * 0.02, tip, z, x + wide, EAVE.y + 0.07, z)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
  kit.add('nz', g, LOOK.thatch, { grain: 'y', paint: (p, _, tint) => tint.multiplyScalar(0.45 + 0.6 * Math.abs(Math.sin(p.z * 9137))) })
}

export function eaves(kit: Kit) {
  const g = 'nz'
  const x0 = LEFT - 0.7
  const x1 = RIGHT + 0.7
  const inner = FRONT + 0.1
  const top = H + 0.2
  const slope = Math.atan2(top - EAVE.y, inner - EAVE.z)
  const length = (inner - EAVE.z) / Math.cos(slope)
  const middle: P3 = [(x0 + x1) / 2, (top + EAVE.y) / 2, (inner + EAVE.z) / 2]
  kit.add(g, new THREE.BoxGeometry(x1 - x0, 0.3, length, 1, 1, 1).rotateX(-slope).translate(middle[0], middle[1] + 0.2, middle[2]), LOOK.thatch, {
    grain: 'z',
    shade: 0.7,
  })
  fringe(kit, x0, x1)
  for (let k = 0; k < 16; k++) {
    const x = x0 + 0.15 + ((x1 - x0 - 0.3) * k) / 15
    kit.add(g, new THREE.CylinderGeometry(0.026, 0.03, length, 8).rotateX(Math.PI / 2 - slope).translate(x, middle[1] + 0.02, middle[2]), LOOK.bamboo, {
      grain: 'z',
    })
  }
  kit.add(g, new THREE.CylinderGeometry(0.055, 0.055, x1 - x0, 12).rotateZ(Math.PI / 2).translate(middle[0], 2.0, EDGE + 0.12), LOOK.soot)
  for (const x of [LEFT + 0.1, GATE.post, RIGHT - 0.1])
    kit.add(g, new THREE.CylinderGeometry(0.05, 0.058, 2.05, 12).translate(x, 0.98, EDGE + 0.12), LOOK.soot, { grain: 'y' })
}
