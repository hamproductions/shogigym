import * as THREE from 'three'
import { random } from '../tiles/tools'
import type { P3 } from '../kit'
import { GROUND, SUNWARD } from './looks'

export type Wood = { path: P3[]; r: number; end: number }
export type Card = { at: THREE.Vector3; size: number; turn: number; tilt: number; lean: number; bend?: number; cell: number; tint: THREE.Color; light: number }
export type Tree = { wood: Wood[]; tips: THREE.Vector3[]; plan: Plan }
type Plan = {
  at: [number, number]
  tall: number
  reach: number
  limbs: number
  low: number
  card: number
  dense: number
  seed: number
  lean: [number, number]
  hue: [number, number]
  bare?: boolean
}

export const PLANS: Plan[] = [
  { at: [-0.62, -6.75], tall: 2.5, reach: 1.45, limbs: 9, low: 0.95, card: 0.21, dense: 9, seed: 11, lean: [-0.5, 0.1], hue: [0.05, 0.42] },
  { at: [2.75, -6.9], tall: 2.7, reach: 1.7, limbs: 10, low: 0.8, card: 0.21, dense: 9, seed: 23, lean: [-0.35, 0.25], hue: [0.35, 0.85] },
  { at: [-3.1, -6.1], tall: 2.6, reach: 1.6, limbs: 9, low: 0.7, card: 0.21, dense: 9, seed: 37, lean: [0.35, 0.1], hue: [0, 0.3] },
  { at: [-2.1, -8.7], tall: 3, reach: 1.8, limbs: 10, low: 0.7, card: 0.32, dense: 6, seed: 41, lean: [0.1, 0], hue: [0.55, 1] },
  { at: [3.9, -8.9], tall: 3, reach: 2, limbs: 10, low: 0.6, card: 0.32, dense: 6, seed: 59, lean: [-0.3, 0], hue: [0.05, 0.5] },
  { at: [-5, -8.3], tall: 3.2, reach: 2, limbs: 10, low: 0.5, card: 0.32, dense: 6, seed: 67, lean: [0.2, 0], hue: [0.25, 0.7] },
]

function grow(plan: Plan): Tree {
  const next = random(plan.seed)
  const [x, z] = plan.at
  const wood: Wood[] = []
  const spine = Array.from({ length: 7 }, (_, k) => {
    const t = k / 6
    return new THREE.Vector3(
      x + plan.lean[0] * t * t + 0.09 * Math.sin(plan.seed + t * 6),
      GROUND - 0.08 + t * plan.tall * 0.86,
      z + plan.lean[1] * t * t + 0.07 * Math.cos(plan.seed * 2 + t * 5),
    )
  })
  const tips = [spine[6].clone(), spine[6].clone(), spine[5].clone()]
  const curve = new THREE.CatmullRomCurve3(spine)
  const girth = 0.034 * plan.tall
  wood.push({ path: spine.map((p) => p.toArray()), r: girth, end: 0.007 })
  for (let k = 0; k < plan.limbs; k++) {
    const t = (plan.low / plan.tall) * 0.9 + (1 - plan.low / plan.tall) * ((k + 0.4) / plan.limbs)
    const root = curve.getPointAt(Math.min(0.98, t))
    const turn = k * 2.4 + next() * 0.7
    const reach = plan.reach * (1.02 - 0.55 * t) * (0.8 + 0.4 * next())
    const limb = Array.from({ length: 6 }, (_, j) => {
      const s = j / 5
      const swing = turn + 0.35 * Math.sin(s * 4 + k)
      return new THREE.Vector3(
        root.x + Math.cos(swing) * reach * s,
        root.y + 0.3 * Math.sin(s * 2.2) * reach * 0.6 + (next() - 0.5) * 0.05 * s,
        root.z + Math.sin(swing) * reach * s,
      )
    })
    const r = girth * (0.55 - 0.25 * t)
    wood.push({ path: limb.map((p) => p.toArray()), r, end: 0.005 })
    tips.push(limb[5], limb[4])
    for (let j = 1; j < 5; j++)
      for (const side of [-1, 1]) {
        const start = limb[j]
        const heading = turn + side * (0.7 + 0.5 * next())
        const length = reach * (0.24 + 0.2 * next())
        const twig = [0, 0.5, 1].map(
          (s) =>
            new THREE.Vector3(
              start.x + Math.cos(heading) * length * s,
              start.y + 0.05 * Math.sin(s * 3) - 0.03 * s + (next() - 0.4) * 0.06 * s,
              start.z + Math.sin(heading) * length * s,
            ),
        )
        wood.push({ path: twig.map((p) => p.toArray()), r: 0.007, end: 0.0025 })
        tips.push(twig[1], twig[2])
      }
  }
  return { wood, tips, plan }
}

let grown: Tree[] | null = null
export function trees() {
  grown ??= PLANS.map(grow)
  return grown
}

const CRIMSON = new THREE.Color(0x7a0a10)
const SCARLET = new THREE.Color(0xc4200c)
const ORANGE = new THREE.Color(0xe85c0c)
const GOLD = new THREE.Color(0xf0a01c)
const STOPS = [CRIMSON, SCARLET, ORANGE, GOLD]

export function autumn(hue: number, out: THREE.Color) {
  const at = Math.min(2.999, Math.max(0, hue * 3))
  const k = Math.floor(at)
  return out.copy(STOPS[k]).lerp(STOPS[k + 1], at - k)
}

const DEEP = new THREE.Color(0x3a0508)

export const PARTS = 4

export function crown({ tips, plan }: Tree, part: number): Card[] {
  const sun = new THREE.Vector3(...SUNWARD)
  const toward = new THREE.Vector3()
  const next = random(plan.seed + 900 + part)
  const out: Card[] = []
  const around = (at: THREE.Vector3) => {
    let cover = 0
    let near = 0
    for (let k = 0; k < tips.length; k += 2) {
      toward.subVectors(tips[k], at)
      const gap = toward.lengthSq()
      if (gap < 0.2) near += 1 - gap / 0.2
      const along = toward.dot(sun)
      if (along < 0.05) continue
      const off = gap - along * along
      if (off < 0.09) cover += 1 - off / 0.09
    }
    return { light: Math.exp(-cover * 0.4), open: Math.exp(-Math.max(0, near - 1.6) * 0.27) }
  }
  for (const tip of tips.slice(Math.floor((tips.length * part) / PARTS), Math.floor((tips.length * (part + 1)) / PARTS))) {
    const pad = plan.hue[0] + (plan.hue[1] - plan.hue[0]) * next()
    const { light, open } = around(tip)
    const card = (single: boolean) => {
      const far = Math.sqrt(next()) * plan.card * (single ? 1.7 : 1.1)
      const turn = next() * 6.283
      const at = new THREE.Vector3(
        tip.x + Math.cos(turn) * far,
        tip.y + (next() - (single ? 0.75 : 0.35)) * plan.card * (single ? 0.8 : 0.42),
        tip.z + Math.sin(turn) * far,
      )
      const edge = Math.min(1, (far / plan.card) * 0.35 + 0.65)
      const tint = autumn(pad + (next() - 0.5) * 0.28 + 0.34 * light * open - 0.08, new THREE.Color())
      out.push({
        at,
        size: single ? 0.062 + 0.03 * next() + (plan.card > 0.3 ? 0.03 : 0) : plan.card * (0.7 + 0.5 * next()),
        turn: single ? next() * 6.283 : -turn - Math.PI / 2 + (next() - 0.5) * 1.6,
        tilt: single ? 0.5 + 1.4 * next() : (next() < 0.3 ? 0.3 : 0.85) * (0.6 + 0.8 * next()),
        lean: next() < 0.7 ? 1.8 * (next() - 0.5) : next() * 6.283,
        bend: plan.card > 0.3 ? 0 : 0.2 + 0.75 * next(),
        cell: single ? 3 : Math.floor(next() * 3),
        tint: tint.lerp(DEEP, 0.72 * (1 - open)),
        light: light * (0.35 + 0.65 * open) * edge * (0.8 + 0.4 * next()),
      })
    }
    for (let k = 0; k < plan.dense; k++) card(false)
    for (let k = 0; k < 3; k++) card(true)
  }
  return out
}
