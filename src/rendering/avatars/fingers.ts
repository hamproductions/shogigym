import type { HandPose } from './character'
import type { Rest } from './hands'
import type { Reach, Shape } from './stroke'

type Bend = [number, number, number]
/** How far each joint is bent, and how far the finger is spread to the side. Degrees. */
type Finger = [...Bend, number]
type Fingers = { Index: Finger; Middle: Finger; Ring: Finger; Little: Finger; thumb: Bend }

const JOINTS = ['Proximal', 'Intermediate', 'Distal'] as const

const SHAPES: Record<Shape, Fingers> = {
  rest: { Index: [14, 22, 12, -3], Middle: [18, 26, 14, 0], Ring: [24, 32, 18, 1], Little: [28, 34, 20, 3], thumb: [-6, -8, -8] },
  open: { Index: [6, 18, 10, -6], Middle: [2, 10, 6, 0], Ring: [8, 32, 18, 2], Little: [10, 38, 22, 5], thumb: [-10, -10, -8] },
  pick: { Index: [4, 17, 9, -6], Middle: [2, 8, 5, 0], Ring: [-6, 34, 18, 4], Little: [-12, 34, 18, 10], thumb: [-34, -26, -20] },
  hold: { Index: [13, 8, 4, -6], Middle: [0, 6, 4, 0], Ring: [0, 30, 16, 7], Little: [-4, 32, 18, 14], thumb: [-20, -22, -16] },
  strike: { Index: [-9, 36, 18, -4], Middle: [2, 8, 5, 0], Ring: [-8, 28, 15, 5], Little: [-16, 28, 15, 12], thumb: [-20, -20, -14] },
}

/** Resting fingers lie close together, only a little bent. */
const RESTS: Record<Rest, Fingers> = {
  laid: { Index: [10, 16, 8, -6], Middle: [10, 18, 9, 0], Ring: [12, 20, 10, 3], Little: [14, 22, 12, 9], thumb: [-18, -12, -10] },
  fist: { Index: [52, 74, 42, -6], Middle: [58, 80, 46, 0], Ring: [62, 82, 48, 3], Little: [64, 82, 48, 9], thumb: [-22, -30, -26] },
  chin: { Index: [30, 62, 34, -6], Middle: [46, 74, 42, 0], Ring: [54, 78, 44, 3], Little: [58, 78, 44, 9], thumb: [-4, -14, -12] },
  table: { Index: [12, 20, 10, -6], Middle: [14, 22, 12, 0], Ring: [16, 24, 13, 3], Little: [18, 26, 14, 9], thumb: [-16, -12, -10] },
}

/** The index finger goes round the edge of the piece on its way under it and out again. */
const ROUND: Bend = [-4, 26, 14]
const WIDE: Record<'Index' | 'Middle', number> = { Index: 7, Middle: -9 }
const KEYS = (['Index', 'Middle', 'Ring', 'Little'] as const).flatMap((finger) => JOINTS.map((joint, i) => ({ key: `Right${finger}${joint}`, finger, i })))
const THUMB = JOINTS.map((joint, i) => ({ key: `RightThumb${joint}`, i }))

const rad = (deg: number) => (deg * Math.PI) / 180
const mix = (a: number, b: number, w: number) => a + (b - a) * w

export const newHand = (): HandPose => Object.fromEntries([...KEYS, ...THUMB].map(({ key }) => [key, [0, 0, 0]]))

export function poseFingers(hand: HandPose, { shape, next, blend, wide }: Pick<Reach, 'shape' | 'next' | 'blend' | 'wide'>) {
  const a = SHAPES[shape]
  const b = SHAPES[next]
  const round = shape !== next && (shape === 'hold' || next === 'hold') ? Math.sin(Math.PI * blend) : 0
  for (const { key, finger, i } of KEYS) {
    hand[key][1] = i ? 0 : rad(mix(a[finger][3], b[finger][3], blend))
    const extra = (finger === 'Index' ? ROUND[i] * round : 0) + (i || (finger !== 'Index' && finger !== 'Middle') ? 0 : WIDE[finger] * wide)
    hand[key][2] = -rad(mix(a[finger][i], b[finger][i], blend) + extra)
  }
  for (const { key, i } of THUMB) hand[key][1] = rad(mix(a.thumb[i], b.thumb[i], blend))
  return hand
}

/** Mixes the resting shapes by their weights, which add up to one. */
export function restFingers(hand: HandPose, weights: Record<Rest, number>) {
  for (const key in hand) hand[key].fill(0)
  for (const rest in RESTS) {
    const weight = weights[rest as Rest]
    if (weight < 0.001) continue
    const shape = RESTS[rest as Rest]
    for (const { key, finger, i } of KEYS) {
      if (!i) hand[key][1] += rad(shape[finger][3]) * weight
      hand[key][2] -= rad(shape[finger][i]) * weight
    }
    for (const { key, i } of THUMB) hand[key][1] += rad(shape.thumb[i]) * weight
  }
  return hand
}
