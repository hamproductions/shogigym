import { between, hiss, type Random, type Range, type Stereo } from './sound'

export type Bed = { pitch: number; q: number; gain: number; swell: Range; pace: Range }

export const AIR_RATE = 8000
export const OVERLAP = 1

const LENGTH = 5 * AIR_RATE
const EDGE = OVERLAP * AIR_RATE
const STEP = 40

function pink(random: Random) {
  const out = new Float32Array(LENGTH)
  let a = 0
  let b = 0
  let c = 0
  for (let i = 0; i < LENGTH; i++) {
    const white = hiss(random)
    a = 0.99648 * a + white * 0.121
    b = 0.945 * b + white * 0.363
    c = 0.43 * c + white * 1.2
    out[i] = 0.2 * (a + b + c + white * 0.1848)
  }
  return out
}

function addBand(from: Float32Array, into: Float32Array, pitch: number, q: number, loud: Float32Array) {
  const turn = (2 * Math.PI * pitch) / AIR_RATE
  const alpha = Math.sin(turn) / (2 * q)
  const gain = alpha / (1 + alpha)
  const one = (2 * Math.cos(turn)) / (1 + alpha)
  const two = (1 - alpha) / (1 + alpha)
  let x1 = 0
  let x2 = 0
  let y1 = 0
  let y2 = 0
  for (let i = 0; i < LENGTH; i++) {
    const x = from[i]
    const y = gain * (x - x2) + one * y1 - two * y2
    x2 = x1
    x1 = x
    y2 = y1
    y1 = y
    const step = (i / STEP) | 0
    into[i] += y * (loud[step] + ((loud[step + 1] - loud[step]) * (i % STEP)) / STEP)
  }
}

export function airOf(beds: readonly Bed[], random: Random) {
  const winds = beds.map((bed) => ({ ...bed, now: between(random, bed.swell), goal: 1, left: 0 }))
  let first = true
  const breath = (wind: (typeof winds)[number]) => {
    const loud = new Float32Array(LENGTH / STEP + 1)
    const seconds = STEP / AIR_RATE
    const ease = (seconds * 5) / (wind.pace[0] + wind.pace[1])
    for (let i = 0; i < loud.length; i++) {
      wind.left -= seconds
      if (wind.left <= 0) {
        wind.goal = between(random, wind.swell)
        wind.left = between(random, wind.pace)
      }
      wind.now += (wind.goal - wind.now) * ease
      loud[i] = wind.now * wind.gain
    }
    return loud
  }
  return (): Stereo => {
    const bands = winds.map((wind) => ({ pitch: wind.pitch * between(random, [0.88, 1.12]), q: wind.q, loud: breath(wind) }))
    const ear = () => {
      const from = pink(random)
      const out = new Float32Array(LENGTH)
      for (const { pitch, q, loud } of bands) addBand(from, out, pitch, q, loud)
      for (let i = 0; i < EDGE; i++) {
        const fade = Math.sin((Math.PI / 2) * (i / EDGE))
        if (!first) out[i] *= fade
        out[LENGTH - 1 - i] *= fade
      }
      return out
    }
    const both: Stereo = [ear(), ear()]
    first = false
    return both
  }
}
