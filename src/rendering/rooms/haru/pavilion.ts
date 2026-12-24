import * as THREE from 'three'
import { ramp, rise, type Kit, type P3 } from '../kit'
import { petalShape } from './life'
import { DECK, EAVE, INNER, LOOK, MATS, RAIL, W, WATER } from './looks'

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
const EAVE_Y = 2.0
const SLOPE = 0.36
const BEAM_Y = 2.12

const side = (turn: number) => new THREE.Matrix4().makeRotationY(turn).multiply(new THREE.Matrix4().makeTranslation(0, 0, -RAIL))
const SIDES = { nz: side(0), px: side(-Math.PI / 2), pz: side(Math.PI), nx: side(Math.PI / 2) }

export function mats(kit: Kit) {
  for (const [x, y, w, h] of LAYOUT) {
    const cx = -MATS + (x + w / 2) * W
    const cz = -MATS + (y + h / 2) * W
    const wide = w === 2
    const sx = w * W - 0.0015
    const sz = h * W - 0.0015
    const shade = (wide ? 1 : 0.94) * (0.98 + kit.random() * 0.04)
    kit.box('floor', LOOK.tatami, [cx - sx / 2, -0.03, cz - sz / 2], [cx + sx / 2, 0, cz + sz / 2], { bevel: 0.004, grain: wide ? 'z' : 'x', shade })
    for (const s of [-1, 1]) {
      const mid = wide ? cz + s * (sz / 2 - 0.015) : cx + s * (sx / 2 - 0.015)
      const lo: P3 = wide ? [cx - sx / 2, -0.03, mid - 0.015] : [mid - 0.015, -0.03, cz - sz / 2]
      const hi: P3 = wide ? [cx + sx / 2, 0.0008, mid + 0.015] : [mid + 0.015, 0.0008, cz + sz / 2]
      kit.box('floor', LOOK.heri, lo, hi, { bevel: 0.004, grain: wide ? 'x' : 'z' })
    }
  }
}

export function deck(kit: Kit) {
  const rows = 4
  const wide = (DECK - MATS - 0.03) / rows
  for (const turn of [0, 1, 2, 3])
    kit.within(new THREE.Matrix4().makeRotationY((turn * Math.PI) / 2), () => {
      kit.box('floor', LOOK.hinoki, [-MATS - 0.03, -0.05, -MATS - 0.03], [MATS + 0.03, 0.002, -MATS], { bevel: 0.003 })
      for (let k = 0; k < rows; k++) {
        const z1 = -MATS - 0.03 - k * wide
        const reach = -z1 + wide
        kit.box('floor', LOOK.deck, [-reach + 0.001, -0.045, z1 - wide + 0.002], [reach - wide - 0.001, -0.006, z1 - 0.001], {
          shade: 0.9 + kit.random() * 0.2,
        })
      }
      kit.box('floor', LOOK.beam, [-DECK, -0.2, -DECK], [DECK, -0.045, -DECK + 0.05], { bevel: 0.004, shade: 0.8, ao: rise(-0.22, -0.05, 0.5) })
      for (const x of [-RAIL, -INNER, INNER])
        kit.add('floor', new THREE.CylinderGeometry(0.055, 0.06, 0.95, 10).translate(x, -0.62, -DECK + 0.12), LOOK.beam, {
          grain: 'y',
          shade: 0.7,
          ao: rise(WATER, -0.1, 0.35),
        })
    })
  kit.box('floor', LOOK.dark, [-DECK + 0.05, -0.12, -DECK + 0.05], [DECK - 0.05, -0.1, DECK - 0.05])
}

function rail(kit: Kit, group: string, u0: number, u1: number) {
  const span = u1 - u0
  const bar = (y: number, r: number) =>
    kit.add(group, new THREE.CylinderGeometry(r, r, span, 12).rotateZ(Math.PI / 2).translate((u0 + u1) / 2, y, 0), LOOK.hinoki)
  bar(0.425, 0.024)
  kit.box(group, LOOK.hinoki, [u0, 0.25, -0.013], [u1, 0.284, 0.013], { bevel: 0.004 })
  kit.box(group, LOOK.hinoki, [u0, 0.045, -0.02], [u1, 0.088, 0.02], { bevel: 0.004 })
  const parts = Math.max(1, Math.round(span / 0.44))
  for (let k = 1; k < parts; k++) {
    const u = u0 + (span * k) / parts
    kit.box(group, LOOK.hinoki, [u - 0.018, 0, -0.018], [u + 0.018, 0.405, 0.018], { grain: 'y' })
  }
}

function newel(kit: Kit, group: string, u: number) {
  kit.add(group, new THREE.CylinderGeometry(0.036, 0.036, 0.5, 14).translate(u, 0.25, 0), LOOK.hinoki, { grain: 'y' })
  const cap: [number, number][] = [
    [0.041, 0.49],
    [0.041, 0.52],
    [0.026, 0.535],
    [0.028, 0.545],
    [0.042, 0.575],
    [0.036, 0.6],
    [0.014, 0.622],
    [0.0001, 0.64],
  ]
  kit.lathe(group, LOOK.bronze, cap, [u, 0, 0], { segments: 16 })
}

export function sides(kit: Kit) {
  for (const [group, frame] of Object.entries(SIDES))
    kit.within(frame, () => {
      const lengthways = group === 'nz' || group === 'pz'
      const posts = lengthways ? [-RAIL, -INNER, INNER, RAIL] : [-INNER, INNER]
      for (const u of posts) {
        kit.box(group, LOOK.hinoki, [u - 0.045, -0.02, -0.045], [u + 0.045, BEAM_Y, 0.045], { bevel: 0.01, grain: 'y' })
        kit.box(group, LOOK.granite, [u - 0.06, -0.006, -0.06], [u + 0.06, 0.012, 0.06], { bevel: 0.004 })
        kit.box(group, LOOK.beam, [u - 0.16, BEAM_Y - 0.07, -0.035], [u + 0.16, BEAM_Y, 0.035], { bevel: 0.02 })
      }
      kit.box('up', LOOK.beam, [-RAIL - 0.2, BEAM_Y, -0.05], [RAIL + 0.2, BEAM_Y + 0.13, 0.05], { bevel: 0.008 })
      kit.box('up', LOOK.beam, [-RAIL, 1.9, -0.018], [RAIL, 1.955, 0.018], { bevel: 0.004 })
      rail(kit, group, -INNER + 0.045, INNER - 0.045)
      rail(kit, group, -RAIL + 0.045, -INNER - 0.045)
      if (group !== 'px') rail(kit, group, INNER + 0.045, RAIL - 0.045)
      else for (const u of [INNER + 0.11, RAIL - 0.11]) newel(kit, group, u)
    })
}

const height = (out: number) => EAVE_Y + (EAVE - out) * SLOPE

export function roof(kit: Kit) {
  const warm = (p: THREE.Vector3) => 0.72 + 0.28 * ramp(Math.max(Math.abs(p.x), Math.abs(p.z)), 0.6, EAVE)
  for (const turn of [0, 1, 2, 3])
    kit.within(new THREE.Matrix4().makeRotationY((turn * Math.PI) / 2), () => {
      const angle = Math.atan(SLOPE)
      const count = 25
      for (let k = 0; k <= count; k++) {
        const u = -EAVE + 0.07 + ((2 * EAVE - 0.14) * k) / count
        const inner = Math.max(Math.abs(u), 0.12)
        const length = (EAVE - inner) / Math.cos(angle)
        if (length < 0.1) continue
        const mid = (EAVE + inner) / 2
        kit.add('up', new THREE.BoxGeometry(0.042, 0.055, length).rotateX(-angle).translate(u, height(mid) + 0.03, -mid), LOOK.hinoki, { grain: 'z', ao: warm })
      }
      const planks = 14
      for (let k = 0; k < planks; k++) {
        const out0 = EAVE - (k * EAVE) / planks
        const out1 = EAVE - ((k + 1) * EAVE) / planks
        const at = [
          [-out0, height(out0), -out0],
          [out0, height(out0), -out0],
          [-out1, height(out1), -out1],
          [out0, height(out0), -out0],
          [out1, height(out1), -out1],
          [-out1, height(out1), -out1],
        ].flatMap(([x, y, z]) => [x, y + 0.06, z])
        const g = new THREE.BufferGeometry()
        g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3))
        kit.add('up', g, LOOK.board, { shade: 0.86 + 0.2 * kit.random(), ao: warm })
      }
      for (let k = 0; k < 4; k++) {
        const out = EAVE + 0.05 - k * 0.022
        const y = EAVE_Y + 0.05 + k * 0.026
        kit.box('up', LOOK.shingleEdge, [-out, y, -out], [out, y + 0.024, -out + 0.16], { shade: 0.75 + 0.12 * k })
      }
      const hip = new THREE.BoxGeometry(0.07, 0.09, Math.hypot(EAVE, EAVE) / Math.cos(Math.atan(SLOPE / Math.SQRT2)))
      hip
        .rotateX(-Math.atan(SLOPE / Math.SQRT2))
        .rotateY(Math.PI / 4)
        .translate(-EAVE / 2, height(EAVE / 2) + 0.02, -EAVE / 2)
      kit.add('up', hip, LOOK.beam, { ao: warm })
    })
  kit.lathe(
    'up',
    LOOK.beam,
    [
      [0.0001, 2.78],
      [0.06, 2.8],
      [0.1, 2.86],
      [0.1, 3.05],
    ],
    [0, 0, 0],
    { segments: 12 },
  )
}

export function fallen(kit: Kit) {
  const tint = new THREE.Color()
  const drop = (group: string, x: number, y: number, z: number, size: number) => {
    const g = petalShape()
      .scale(size, size * 0.35, size)
      .rotateY(kit.random() * 6.28)
      .translate(x, y, z)
    g.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: g.getAttribute('position').count }, () => [0, 1, 0]).flat(), 3))
    tint.setRGB(1, 0.72 + 0.16 * kit.random(), 0.8 + 0.1 * kit.random())
    kit.add(group, g, LOOK.petal, { tint })
  }
  for (let k = 0; k < 90; k++) {
    const edge = kit.random() < 0.72
    const reach = edge ? DECK - 0.62 * kit.random() ** 1.6 : 1.7
    const a = (kit.random() * 2 - 1) * reach
    const b = edge ? (kit.random() < 0.5 ? -reach : reach) : (kit.random() * 2 - 1) * reach
    const [x, z] = kit.random() < 0.5 ? [a, b] : [b, a]
    if (Math.abs(x) < 0.45 && Math.abs(z) < 1.1) continue
    drop('floor', x, Math.max(Math.abs(x), Math.abs(z)) > MATS ? -0.002 : 0.0035, z, 0.02 + 0.01 * kit.random())
  }
  for (const [group, frame] of Object.entries(SIDES))
    kit.within(frame, () => {
      for (let k = 0; k < 5; k++) drop(group, (kit.random() * 2 - 1) * 1.2, 0.4495, (kit.random() - 0.5) * 0.02, 0.022)
    })
}
