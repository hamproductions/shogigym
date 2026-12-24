import * as THREE from 'three'
import { ramp, type Kit, type P3 } from '../kit'
import { random } from '../tiles/tools'
import type { Card } from './blossoms'
import { fromBridge, ground, onShore, POND, WEEPING } from './land'
import { LOOK, SUN, WATER } from './looks'

type Tone = [number, number, number]
type Puff = { at: THREE.Vector3; r: number; flat: number }
type Palette = { deep: Tone; mid: Tone; light: Tone }

const ROSE: Palette = { deep: [0.6, 0.26, 0.35], mid: [1.4, 0.84, 0.98], light: [2.4, 2.02, 2.08] }
const PALE: Palette = { deep: [0.68, 0.36, 0.44], mid: [1.55, 1.1, 1.2], light: [2.5, 2.3, 2.3] }
const WARM: Palette = { deep: [0.62, 0.18, 0.28], mid: [1.45, 0.62, 0.78], light: [2.35, 1.66, 1.78] }
const PINE: Palette = { deep: [0.03, 0.06, 0.045], mid: [0.12, 0.2, 0.1], light: [0.42, 0.55, 0.24] }
const PHLOX: Palette = { deep: [0.62, 0.14, 0.4], mid: [1.7, 0.56, 1.12], light: [2.4, 1.3, 1.95] }
const LILAC: Palette = { deep: [0.4, 0.26, 0.62], mid: [1.2, 0.86, 1.6], light: [2.1, 1.8, 2.4] }
const FRESH: Palette = { deep: [0.09, 0.13, 0.04], mid: [0.36, 0.5, 0.13], light: [1.0, 1.15, 0.42] }

const sun = new THREE.Vector3(...SUN).normalize()
let next = random(77)
const between = (a: number, b: number) => a + (b - a) * next()

function tone({ deep, mid, light }: Palette, lum: number): Tone {
  const low = ramp(lum, 0, 0.5)
  const high = ramp(lum, 0.42, 1)
  return [0, 1, 2].map((c) => {
    const base = deep[c] + (mid[c] - deep[c]) * low
    return base + (light[c] - base) * high
  }) as Tone
}

function sphere() {
  const y = between(-1, 1)
  const a = between(0, 6.283)
  const r = Math.sqrt(1 - y * y)
  return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r)
}

function fill(
  out: Card[],
  puffs: Puff[],
  heart: THREE.Vector3,
  density: number,
  size: [number, number],
  palette: Palette,
  tiles: number[],
  low: number,
  high: number,
) {
  const n = new THREE.Vector3()
  for (const puff of puffs) {
    const count = Math.round(density * puff.r * puff.r)
    const mood = between(-0.07, 0.07)
    for (let k = 0; k < count; k++) {
      const dir = sphere()
      const stray = next() < 0.16
      const deep = stray ? between(1, 1.28) : 1 - 0.5 * next() ** 1.6
      const at = puff.at.clone().add(new THREE.Vector3(dir.x, dir.y * puff.flat, dir.z).multiplyScalar(puff.r * deep))
      n.copy(at).sub(heart).normalize().multiplyScalar(0.7).add(dir).normalize()
      let open = 1
      for (const other of puffs) {
        if (other === puff) continue
        const d = at
          .clone()
          .addScaledVector(sun, other.r * 0.8)
          .sub(other.at)
        d.y /= other.flat
        open *= 1 - 0.42 * (1 - ramp(d.length() / other.r, 0.35, 1.05))
      }
      const lit = 0.56 * ramp(n.dot(sun), -0.6, 0.9) * open + 0.26 * ramp(n.y, -0.8, 0.9) + 0.18 * ramp(at.y, low, high)
      const outer = ramp(deep, 0.5, 0.86)
      const lum = 0.45 * lit * (1 - outer) + (0.2 + 0.74 * lit) * outer
      out.push({
        at: [at.x, at.y, at.z],
        size: between(...size) * (stray ? 0.62 : 1),
        tile: tiles[Math.floor(next() * tiles.length)],
        turn: between(-1.2, 1.2),
        color: tone(palette, lum + mood + between(-0.035, 0.035)),
        sway: 0.012,
        thin: 0.6 * ramp(deep, 0.6, 1),
      })
    }
  }
}

function limb(kit: Kit, from: THREE.Vector3, to: THREE.Vector3, r0: number, r1: number, sag: number, sides = 5) {
  const mid = from.clone().lerp(to, 0.5)
  mid.y += sag
  mid.x += between(-0.12, 0.12) * from.distanceTo(to)
  mid.z += between(-0.12, 0.12) * from.distanceTo(to)
  kit.tube('o-land', LOOK.bark, [from.toArray(), mid.toArray(), to.toArray()], r0, { sides, taper: r1 })
  return mid
}

function trunk(kit: Kit, foot: THREE.Vector3, fork: THREE.Vector3, r0: number, r1: number) {
  const mid = foot.clone().lerp(fork, 0.5)
  mid.x += between(-0.09, 0.09)
  mid.z += between(-0.09, 0.09)
  const rows = 9
  const sides = 15
  const curve = new THREE.CatmullRomCurve3([foot, mid, fork])
  const geometry = new THREE.TubeGeometry(curve, rows, 1, sides, false)
  const position = geometry.getAttribute('position') as THREE.BufferAttribute
  const p = new THREE.Vector3()
  const turn = between(0, 6.283)
  const moss = new THREE.Color(0x7c8a4a)
  for (let i = 0; i <= rows; i++) {
    const t = i / rows
    const centre = curve.getPointAt(t * t * 0.7 + t * 0.3)
    for (let j = 0; j <= sides; j++) {
      const root = Math.exp(-t * 5)
      const foothold = Math.exp(-t * 13)
      const ridge = 1 + (0.22 * root + 0.24 * foothold) * Math.cos((j / sides) * 2 * Math.PI * 5 + turn)
      const radius = (r0 + (r1 - r0) * t) * (1 + 0.6 * root + 0.55 * foothold) * ridge
      p.fromBufferAttribute(position, i * (sides + 1) + j)
        .sub(centre)
        .multiplyScalar(radius)
        .add(centre)
      const level = i ? centre.y : ground(p.x, p.z) - 0.06
      position.setXYZ(i * (sides + 1) + j, p.x, p.y + (level - p.y) * Math.exp(-t * 4), p.z)
    }
  }
  geometry.computeVertexNormals()
  kit.add('o-land', geometry, LOOK.bark, {
    wrap: [curve.getLength(), 2 * Math.PI * r0],
    ao: (at) => 0.7 + 0.3 * ramp(at.y, foot.y, foot.y + 0.5),
    paint: (at, _, tint) => tint.lerp(moss, 0.7 * (1 - ramp(at.y, foot.y + 0.1, foot.y + 0.34))),
  })
}

type Tree = { angle: number; beyond: number; high: number; wide: number; palette: Palette; density?: number }

function cherry(kit: Kit, out: Card[], { angle, beyond, high, wide, palette, density = 102 }: Tree) {
  const [x, y, z] = onShore(angle, beyond)
  const inward = new THREE.Vector3(POND[0] - x, 0, POND[1] - z).normalize()
  const foot = new THREE.Vector3(x, y - 0.1, z)
  const fork = foot
    .clone()
    .addScaledVector(inward, 0.3)
    .add(new THREE.Vector3(between(-0.2, 0.2), high * 0.27, between(-0.2, 0.2)))
  trunk(kit, foot, fork, 0.2 * (high / 5), 0.14 * (high / 5))
  const heart = fork.clone().add(new THREE.Vector3(0, high * 0.22, 0))
  const puffs: Puff[] = []
  const count = 17
  for (let k = 0; k < count; k++) {
    const a = k * 2.4 + between(-0.4, 0.4)
    const far = wide * (k < 3 ? 0.25 : between(0.42, 0.9))
    const lift = k < 3 ? high * between(0.68, 0.84) : high * between(0.27, 0.7)
    const at = new THREE.Vector3(x + Math.cos(a) * far, y + lift, z + Math.sin(a) * far).addScaledVector(inward, 0.3 + (lift < high * 0.45 ? 0.55 : 0))
    puffs.push({ at, r: wide * between(0.19, 0.37), flat: between(0.42, 0.66) })
  }
  for (const puff of puffs) {
    const mid = limb(kit, fork, puff.at, 0.08 * (high / 5), 0.012, 0.12 * puff.at.distanceTo(fork), 4)
    const curve = new THREE.CatmullRomCurve3([fork, mid, puff.at])
    for (let k = 0; k < 4; k++) {
      const [px, py, pz] = curve
        .getPoint(0.64 + 0.1 * k)
        .add(sphere().multiplyScalar(0.12))
        .toArray()
      out.push({
        at: [px, py, pz],
        size: between(0.3, 0.5),
        tile: 2 + (k % 2),
        turn: between(0, 6.283),
        color: tone(palette, 0.3 + 0.3 * ramp(py, y + high * 0.3, y + high * 0.9) + between(-0.05, 0.08)),
        sway: 0.008,
        thin: 0.4,
      })
    }
  }
  fill(out, puffs, heart, density, [0.28, 0.68], palette, [2, 3], y + high * 0.2, y + high * 0.95)
  const skirts = Math.round(wide * 34)
  for (let k = 0; k < skirts; k++) {
    const puff = puffs[2 + Math.floor(next() * (count - 2))]
    const a = between(0, 6.283)
    const start = puff.at
      .clone()
      .add(new THREE.Vector3(Math.cos(a) * puff.r * 0.75, -puff.r * puff.flat * 0.55, Math.sin(a) * puff.r * 0.75))
      .addScaledVector(inward, 0.15)
    const drop = between(0.1, 0.32)
    for (let s = 0; s < 3; s++)
      out.push({
        at: [start.x + Math.cos(a) * s * 0.08, start.y - (drop * s) / 2, start.z + Math.sin(a) * s * 0.08],
        size: between(0.17, 0.3) * (1 - s * 0.16),
        tile: 2 + Math.round(next()),
        turn: between(0, 6.283),
        color: tone(palette, 0.5 + 0.12 * Math.cos(a - Math.atan2(sun.z, sun.x)) - 0.05 * s + between(-0.03, 0.05)),
        sway: 0.02,
        thin: 0.6,
      })
  }
}

const RING: Tree[] = [
  { angle: -2.46, beyond: 0.9, high: 5.2, wide: 2.7, palette: PALE },
  { angle: -2.14, beyond: 1.1, high: 5.6, wide: 2.9, palette: ROSE },
  { angle: -1.86, beyond: 0.9, high: 5.0, wide: 2.5, palette: PALE },
  { angle: -1.64, beyond: 1.2, high: 5.4, wide: 2.4, palette: ROSE },
  { angle: -0.9, beyond: 2.7, high: 5.2, wide: 2.3, palette: PALE },
  { angle: -0.6, beyond: 1.0, high: 5.4, wide: 2.8, palette: WARM },
  { angle: -0.22, beyond: 1.3, high: 5.2, wide: 2.7, palette: ROSE },
  { angle: 0.2, beyond: 1.5, high: 4.9, wide: 2.6, palette: PALE },
  { angle: 0.72, beyond: 1.1, high: 5.3, wide: 2.8, palette: ROSE },
  { angle: 1.18, beyond: 1.6, high: 5.0, wide: 2.5, palette: PALE },
  { angle: 1.58, beyond: 1.3, high: 5.2, wide: 2.5, palette: ROSE },
  { angle: 2.42, beyond: 1.3, high: 5.4, wide: 2.8, palette: ROSE },
  { angle: 2.86, beyond: 1.2, high: 5.2, wide: 2.7, palette: PALE },
  { angle: 3.35, beyond: 1.5, high: 5.3, wide: 2.8, palette: WARM },
]

export const TRUNKS = RING.map(({ angle, beyond }) => onShore(angle, beyond))

export const trees = (out: Card[]) =>
  RING.map((tree, index) => (kit: Kit) => {
    if (!index) next = random(77)
    const own: Card[] = []
    cherry(kit, own, tree)
    for (const card of own) if (fromBridge(...card.at) > 0.5 + card.size / 2) out.push(card)
  })

export function woods(_: Kit, out: Card[]) {
  const row = (
    count: number,
    beyond: [number, number],
    high: [number, number],
    palettes: Palette[],
    density: number,
    size: [number, number],
    tiles: number[],
    gap = 0,
  ) => {
    for (let k = 0; k < count; k++) {
      const angle = (k / count) * 2 * Math.PI + between(-0.08, 0.08)
      const [x, , z] = onShore(angle, between(...beyond))
      if (gap && Math.abs(Math.atan2(x, -(z - 1.8)) - 0.18) < gap) continue
      const y = ground(x, z)
      const tall = between(...high)
      const palette = palettes[Math.floor(next() * palettes.length)]
      const puffs = [0, 1, 2].map((p) => ({
        at: new THREE.Vector3(x + between(-1, 1) * tall * 0.22, y + tall * (0.35 + p * 0.22), z + between(-1, 1) * tall * 0.2),
        r: tall * (0.42 - p * 0.08),
        flat: 0.75,
      }))
      fill(out, puffs, new THREE.Vector3(x, y + tall * 0.4, z), density, size, palette, tiles, y, y + tall)
    }
  }
  row(15, [7, 10], [3.2, 5], [PINE], 11, [1.1, 1.8], [4], 0.24)
  row(30, [3.6, 6], [3.2, 5], [ROSE, ROSE, PALE, WARM], 11, [0.9, 1.7], [2, 3], 0.1)
}

export function farRow(out: Card[]) {
  const count = 460
  for (let k = 0; k < count; k++) {
    const angle = (k / count) * 2 * Math.PI
    const [x, , z] = onShore(angle, between(17, 25))
    const crest = 1.5 + 0.55 * Math.sin(angle * 9 + 1) + 0.4 * Math.sin(angle * 23)
    const high = next()
    const green = Math.sin(angle * 13 + 2) + 0.6 * Math.sin(angle * 31) > 1.05
    const lum = 0.42 + 0.4 * high + 0.14 * Math.cos(angle - Math.atan2(sun.z, sun.x)) + between(-0.05, 0.05)
    out.push({
      at: [x, ground(x, z) + 0.35 + crest * high, z],
      size: between(1.7, 2.7),
      tile: green ? 4 : 2 + (k % 2),
      turn: between(-0.6, 0.6),
      color: tone(green ? FRESH : k % 3 ? ROSE : WARM, lum - 0.06),
      sway: 0,
      thin: 0.3,
    })
  }
}

export function phlox(out: Card[]) {
  const beds: [number, number, number, Palette][] = [
    [-1.4, 1.3, 1.1, PHLOX],
    [-1.27, 0.95, 0.8, LILAC],
    [-1.98, 0.95, 1, PHLOX],
    [-2.3, 1.2, 0.8, LILAC],
    [-0.42, 1.1, 1, PHLOX],
    [0.44, 1.1, 1, LILAC],
    [1.36, 1.0, 1, PHLOX],
    [1.75, 1.3, 1.1, PHLOX],
    [1.86, 0.9, 0.7, LILAC],
    [2.64, 1.1, 1, PHLOX],
    [3.08, 1.0, 1, LILAC],
  ]
  for (const [angle, beyond, wide, palette] of beds)
    for (let k = 0; k < 70 * wide; k++) {
      const a = between(0, 6.283)
      const far = Math.sqrt(next())
      const [x, y, z] = onShore(angle + (Math.cos(a) * far * wide * 0.85) / 10, beyond + Math.sin(a) * far * 0.42)
      out.push({
        at: [x, y + 0.03 + 0.07 * (1 - far * far), z],
        size: between(0.15, 0.25),
        tile: 2 + (k % 2),
        turn: between(0, 6.283),
        color: tone(palette, 0.6 + 0.2 * (1 - far) + between(-0.12, 0.12)),
        sway: 0,
        thin: 0.2,
      })
    }
}

export function weeping(kit: Kit, out: Card[]) {
  const foot = new THREE.Vector3(...WEEPING)
  const crown = foot.clone().add(new THREE.Vector3(0.35, 2.7, 0.35))
  const knee = limb(kit, foot, crown, 0.19, 0.11, 0, 8)
  const boughs = 15
  for (let b = 0; b < boughs; b++) {
    const a = b * 2.4 + 0.4
    const reach = between(1.3, 2.7)
    const start = b % 3 ? crown : knee.clone().lerp(crown, 0.6)
    const end = new THREE.Vector3(start.x + Math.cos(a) * reach, start.y + between(-0.1, 0.5), start.z + Math.sin(a) * reach)
    const bow = 0.55
    const top = limb(kit, start, end, 0.055, 0.014, bow, 5)
    const curve = new THREE.CatmullRomCurve3([start, top, end])
    const strands = 9
    for (let k = 0; k < 24; k++) {
      const [x, y, z] = curve
        .getPoint(0.12 + (0.9 * (k + next())) / 24)
        .add(sphere().multiplyScalar(0.07))
        .toArray()
      out.push({
        at: [x, y, z],
        size: between(0.18, 0.28),
        tile: next() < 0.6 ? 0 : 1,
        turn: between(0, 6.283),
        color: tone(ROSE, 0.55 + between(-0.12, 0.2)),
        sway: 0.002,
        thin: 0.65,
      })
    }
    for (let s = 0; s < strands; s++) {
      const from = curve.getPoint(0.3 + (0.7 * (s + next() * 0.6)) / strands)
      const drift = new THREE.Vector3(Math.cos(a) * between(0.05, 0.4) + between(-0.14, 0.14), 0, Math.sin(a) * between(0.05, 0.4) + between(-0.14, 0.14))
      const length = Math.min(from.y - WATER - between(0.12, 0.9), between(1.3, 3.3))
      const at = (t: number): P3 => [from.x + drift.x * Math.sqrt(t), from.y - length * t, from.z + drift.z * Math.sqrt(t)]
      const bend = [at(0), at(0.16), at(1)]
      const path = new THREE.CatmullRomCurve3(bend.map((p) => new THREE.Vector3(...p)))
      kit.tube('o-land', LOOK.twig, bend, 0.0042, { sides: 3, taper: 0.0009 })
      const cards = Math.round(length / 0.046)
      const shade = 0.5 + 0.3 * Math.cos(a - Math.atan2(sun.z, sun.x)) + between(-0.12, 0.12)
      for (let k = 0; k < cards; k++) {
        const t = k + 1 === cards ? 1 : (k + next()) / cards
        const p = path.getPointAt(t).toArray()
        const wide = 0.03 * (1 - t * 0.75)
        out.push({
          at: [p[0] + between(-wide, wide), p[1], p[2] + between(-wide, wide)],
          size: between(0.095, 0.165) * (1 - 0.45 * t),
          tile: next() < 0.6 ? 0 : 1,
          turn: between(0, 6.283),
          color: tone(ROSE, shade + 0.1 * (1 - t) + between(-0.08, 0.1)),
          sway: 0.002 + 0.01 * t,
          thin: 0.65,
        })
      }
    }
  }
}
