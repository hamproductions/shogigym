import * as THREE from 'three'
import type { P3 } from '../kit'
import { random } from '../tiles/tools'
import { autumn, type Card } from './maples'
import { level } from './terrain'

type Shrub = { at: P3; r: number; tall: number; hue: number; dense: number }

const place = (x: number, z: number, r: number, tall: number, hue: number): Shrub => ({
  at: [x, level(x, z), z],
  r,
  tall,
  hue,
  dense: Math.round(130 + 760 * r * r),
})

function row() {
  const next = random(951)
  const out: Shrub[] = []
  for (let x = -6.4; x < 6.2; x += 0.62 + 0.3 * next()) {
    const gap = Math.exp(-(((x - 1.3) / 0.9) ** 2))
    const r = (0.42 + 0.24 * next()) * (1 - 0.35 * gap)
    out.push(place(x, -9.1 - 0.35 * next(), r, (0.42 + 0.26 * next()) * (1 - 0.5 * gap), 0.12 + 0.62 * next()))
  }
  return out
}

export const shrubs: Shrub[] = [
  place(-1.45, -8.1, 0.36, 0.34, 0.3),
  place(-3.9, -7.0, 0.44, 0.42, 0.12),
  place(2.35, -7.8, 0.4, 0.36, 0.5),
  place(4.3, -6.9, 0.45, 0.42, 0.22),
  place(0.1, -8.75, 0.32, 0.26, 0.62),
  ...row(),
]

export function leafing({ at, r, tall, hue, dense }: Shrub, index: number, sun: THREE.Vector3): Card[] {
  const next = random(961 + index)
  const n = new THREE.Vector3()
  return Array.from({ length: dense }, () => {
    const turn = next() * 6.283
    const high = -0.08 + 1.08 * next() ** 0.8
    const flat = Math.sqrt(Math.max(0, 1 - high * high))
    const bump = 1 + 0.12 * Math.sin(turn * 5 + hue * 30) * flat + 0.1 * Math.sin(high * 9 + turn * 3)
    const deep = 0.78 + 0.3 * next()
    n.set(Math.cos(turn) * flat, high, Math.sin(turn) * flat)
    const facing = Math.max(0, n.dot(sun))
    const edge = Math.max(0, 1 - Math.abs(n.z) * 1.1) * 0.5 + 0.5 * high
    const outer = (deep - 0.78) / 0.3
    const light = (0.16 + 0.55 * facing + 0.5 * edge) * (0.35 + 0.65 * outer)
    const single = next() < 0.55
    return {
      at: new THREE.Vector3(at[0] + n.x * r * bump * deep, at[1] + n.y * tall * bump * deep + 0.02, at[2] + n.z * r * bump * deep),
      size: single ? 0.07 + 0.03 * next() : 0.12 + 0.05 * next(),
      turn: next() * 6.283,
      tilt: 0.55 + 0.75 * next(),
      lean: 1.7 * (next() - 0.5),
      cell: single ? 3 : Math.floor(next() * 3),
      tint: autumn(hue + 0.3 * (next() - 0.5) + 0.18 * light, new THREE.Color()).multiplyScalar(0.45 + 0.55 * outer),
      light,
    }
  })
}
