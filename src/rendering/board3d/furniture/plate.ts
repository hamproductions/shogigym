import * as THREE from 'three'
import { STAND_SLAB } from '../dimensions'
import { slab, type Ring } from './shape'
import { Timber, mm, type Shade } from './timber'

export const MULBERRY = new THREE.Color(0x6c4c34)
export const BOX = mm(52)

export type StandShape = { width: number; depth: number; low: boolean }

const rim = (top: number, k: number): Ring[] => [
  [mm(3.2), top - mm(2.4)],
  [mm(2.9), top + mm(0.2)],
  [mm(2), top + mm(1.1)],
  [mm(0.6), top + mm(1.45)],
  [-mm(0.8 * k), top + mm(1.1)],
  [-mm(1.6 * k), top + mm(0.35)],
  [-mm(2.2 * k), top, true],
]

const cover = (w: number, d: number, top: number, k: number): Ring[] => [...rim(top, k), [-mm(6.5 * k), top, true], [-Math.max(w, d), top, true]]

const recess = (w: number, d: number, top: number, k: number): Shade => {
  const inner = mm(6 * k)
  return (p, n) => (n.y > 0.9 && p.y < top + mm(0.2) ? (Math.min(w - Math.abs(p.x), d - Math.abs(p.z)) < inner ? 0.7 : 1.04) : 1)
}

export function plate({ width, depth }: StandShape, middle: number, bottom: number, tint = MULBERRY) {
  const [w, d] = [width / 2, depth / 2]
  const top = middle + STAND_SLAB / 2
  const k = Math.min(1, Math.min(w, d) / mm(40))
  const sweep = Math.min(1, Math.max(mm(3), Math.min(w, d) - mm(26)) / mm(25))
  const cove = top - bottom - mm(8.6)
  const under: Ring[] = [
    [-Math.max(w, d), bottom, true],
    [-mm(25 * sweep), bottom, true],
    [-mm(23.5 * sweep), bottom + cove * 0.2],
    [-mm(19 * sweep), bottom + cove * 0.5],
    [-mm(11 * sweep), bottom + cove * 0.78],
    [-mm(1.5), bottom + cove, true],
    [mm(1.6), top - mm(8.6)],
    [mm(2.8), top - mm(7.8)],
    [mm(3.2), top - mm(6.4)],
  ]
  const inset = recess(w, d, top, k)
  return new Timber().add(slab(w, d, mm(3.2), [...under, ...cover(w, d, top, k)]), {
    tint,
    grain: width >= depth ? 'x' : 'z',
    end: 0.74,
    shift: [0.13, 0.31],
    shade: (p, n) => (n.y < -0.05 ? 0.5 + 0.3 * Math.min(1, (p.y - bottom) / Math.max(cove, 1e-6)) : inset(p, n)),
  })
}
