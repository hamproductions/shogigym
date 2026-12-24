import * as THREE from 'three'
import { LEG, STAND_SLAB, STAND_TOP, THICK } from '../dimensions'
import { lowStand } from './lowStand'
import { BOX, MULBERRY, plate, type StandShape } from './plate'
import { profile, slab, turn, type Ring } from './shape'
import { Timber, mm } from './timber'

export type { StandShape } from './plate'

const DEEP = new THREE.Color(0x4a3222)
const LEGS_AT = mm(58)

const NECK: [number, number][] = [
  [10.2, 0],
  [8.5, 0.1],
  [7.7, 0.28],
  [8.1, 0.5],
  [9.6, 0.76],
  [10.8, 0.92],
  [10.6, 1],
]

function column(wood: Timber, x: number, z: number, tall: number, k: number, half: number, widest: number) {
  const feet = mm(4.5)
  const slabTop = feet + mm(13)
  const reach = half - mm(8)
  for (const sx of [-1, 1])
    for (const sz of [-1, 1])
      wood.add(
        turn(
          [0, 0],
          [
            [mm(5), 0],
            [mm(6.2), mm(2)],
            [mm(6), feet + mm(1)],
          ],
          { corner: 3 },
        ),
        { tint: DEEP, wrap: true, at: [x + sx * reach, 0, z + sz * reach], shade: () => 0.55 },
      )
  wood.add(
    slab(half, half, mm(1.2), [
      [-half, feet, true],
      [-mm(0.6), feet, true],
      [mm(1.2), feet + mm(1.8), true],
      [mm(1.2), feet + mm(5.4), true],
      [-mm(1.6 * k), feet + mm(6.2), true],
      [-mm(2 * k), feet + mm(8)],
      [-mm(4.4 * k), feet + mm(10)],
      [-mm(8.5 * k), feet + mm(11.6)],
      [-mm(14 * k), slabTop, true],
      [-half, slabTop, true],
    ]),
    {
      tint: MULBERRY,
      grain: 'z',
      at: [x, 0, z],
      shift: [0.6, 0.2],
      shade: (p, n) => (n.y > 0.9 ? 0.6 + 0.4 * Math.min(1, Math.hypot(p.x, p.z) / mm(30)) : 1),
    },
  )
  const [from, to] = [slabTop + mm(11), tall - mm(27)]
  const shaft = profile(
    NECK.map(([r, t]) => [mm(r * k), from + (to - from) * t]),
    k < 1 ? 8 : 14,
  )
  const ring = (r: number, y: number, crease = false): Ring => [Math.min(mm(r * k), widest), y, crease]
  wood.add(
    turn(
      [0, 0],
      [
        ring(17.5, slabTop),
        ring(18.6, slabTop + mm(1.6)),
        ring(18.2, slabTop + mm(4)),
        ring(15.6, slabTop + mm(5.6), true),
        ring(13.6, slabTop + mm(7.2)),
        ring(11.6, slabTop + mm(9.4)),
        ...shaft,
        ring(11.4, tall - mm(26), true),
        ring(14, tall - mm(25)),
        ring(15.2, tall - mm(22.8)),
        ring(14, tall - mm(20.6), true),
        ring(12.4, tall - mm(19.6)),
        ring(12.8, tall - mm(14)),
        ring(15.4, tall - mm(7)),
        ring(20.5, tall - mm(2)),
        ring(22.5, tall),
      ],
      { corner: k < 1 ? 4 : 7 },
    ),
    {
      tint: MULBERRY,
      wrap: true,
      at: [x, 0, z],
      shift: [0.2, 0.7],
      shade: (p) => (0.62 + 0.38 * Math.min(1, (tall - p.y) / mm(34))) * (0.75 + 0.25 * Math.min(1, (p.y - slabTop) / mm(16))),
    },
  )
}

export const standHeight = () => THICK + LEG + STAND_TOP - STAND_SLAB

function support({ width, depth }: StandShape) {
  const tall = standHeight()
  const wood = new Timber()
  const long = Math.max(width, depth) / 2
  const pair = Math.min(width, depth) < mm(60)
  if (!pair) column(wood, 0, 0, tall, 1, mm(37), mm(30))
  else {
    const at = long - LEGS_AT
    const place = (t: number): [number, number] => (width >= depth ? [t, 0] : [0, t])
    for (const s of [-1, 1]) column(wood, ...place(s * at), tall, 0.72, mm(23), Math.min(width, depth) / 2 - mm(7))
    const rail = turn(
      width >= depth ? [at - mm(6), mm(1.6)] : [mm(1.6), at - mm(6)],
      [
        [-long, mm(41), true],
        [0, mm(41)],
        [mm(1.4), mm(42.4)],
        [mm(1.4), mm(50.6)],
        [0, mm(52)],
        [-long, mm(52), true],
      ],
      { corner: 2 },
    )
    wood.add(rail, { tint: MULBERRY, grain: width >= depth ? 'x' : 'z' })
  }
  const geometry = wood.build()
  geometry.translate(0, -tall / 2, 0)
  geometry.computeBoundingBox()
  return geometry
}

export const standSlab = (shape: StandShape) => (shape.low ? BOX : STAND_SLAB)
export const standGeometry = (shape: StandShape) => (shape.low ? lowStand(shape) : plate(shape, 0, -STAND_SLAB / 2).build())
export const supportGeometry = (shape: StandShape) => (shape.low ? null : support(shape))
