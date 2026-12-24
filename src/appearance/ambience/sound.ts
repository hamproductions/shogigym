export type Random = () => number
export type Range = readonly [number, number]
export type Stereo = [Float32Array<ArrayBuffer>, Float32Array<ArrayBuffer>]

export const RATE = 16000

export const between = (random: Random, [low, high]: Range) => low + (high - low) * random()
export const samples = (seconds: number) => new Float32Array(Math.ceil(seconds * RATE))
export const stereo = (seconds: number): Stereo => [samples(seconds), samples(seconds)]

export const hiss = (random: Random) => random() * 2 - 1

export function glide(into: Float32Array, from: number, seconds: number, pitch: (part: number) => number, loud: (part: number) => number) {
  const start = Math.round(from * RATE)
  const length = Math.min(Math.round(seconds * RATE), into.length - start)
  let phase = 0
  for (let i = 0; i < length; i++) {
    const part = i / length
    phase += (2 * Math.PI * pitch(part)) / RATE
    into[start + i] += Math.sin(phase) * loud(part)
  }
}

export function ring(into: Float32Array, from: number, pitch: number, decay: number, gain: number) {
  const start = Math.round(from * RATE)
  const length = Math.min(Math.round(decay * 7 * RATE), into.length - start)
  const turn = (2 * Math.PI * pitch) / RATE
  const fall = Math.exp(-1 / (decay * RATE))
  const back = 2 * fall * Math.cos(turn)
  let before = (-gain * Math.sin(turn)) / fall
  let now = 0
  for (let i = 0; i < length; i++) {
    into[start + i] += i < 12 ? (now * i) / 12 : now
    const next = back * now - fall * fall * before
    before = now
    now = next
  }
}

export function drop(into: Float32Array, from: number, pitch: number, decay: number, gain: number, rise: number) {
  const start = Math.round(from * RATE)
  const length = Math.min(Math.round(decay * 5 * RATE), into.length - start)
  const fall = Math.exp(-1 / (decay * RATE))
  let turn = (2 * Math.PI * pitch) / RATE
  const faster = (turn * rise) / (decay * RATE)
  let phase = 0
  let loud = gain
  for (let i = 0; i < length; i++) {
    phase += turn
    turn += faster
    loud *= fall
    into[start + i] += Math.sin(phase) * loud * (i < 12 ? i / 12 : 1)
  }
}

export function puff(into: Float32Array, random: Random, from: number, seconds: number, pitch: Range, loud: (part: number) => number) {
  const start = Math.round(from * RATE)
  const length = Math.min(Math.round(seconds * RATE), into.length - start)
  let low = 0
  let band = 0
  for (let i = 0; i < length; i++) {
    const part = i / length
    const turn = 2 * Math.sin((Math.PI * (pitch[0] + (pitch[1] - pitch[0]) * part)) / RATE)
    low += turn * band
    band += turn * (hiss(random) - low - 0.7 * band)
    into[start + i] += band * loud(part)
  }
}

export function soften(channel: Float32Array, pitch: number) {
  const keep = Math.exp((-2 * Math.PI * pitch) / RATE)
  let first = 0
  let second = 0
  for (let i = 0; i < channel.length; i++) {
    first = channel[i] + (first - channel[i]) * keep
    second = first + (second - first) * keep
    channel[i] = second
  }
}

function echo(dry: Float32Array, wet: Float32Array, delay: number, seconds: number, gain: number) {
  const line = new Float32Array(Math.round(delay * RATE))
  const back = 10 ** ((-3 * delay) / seconds)
  let damp = 0
  for (let i = 0, at = 0; i < wet.length; i++) {
    const heard = line[at]
    damp = heard + (damp - heard) * 0.35
    line[at] = damp * back + (i < dry.length ? dry[i] : 0)
    wet[i] += heard * gain
    if (++at === line.length) at = 0
  }
}

const ECHOES = [
  [0.0297, 0.0411, 0.0531],
  [0.0313, 0.0433, 0.0563],
] as const

export function place(dry: Float32Array, pan: number, wet: number, tail: number): Stereo {
  const length = dry.length + Math.ceil(tail * RATE)
  const angle = ((pan + 1) * Math.PI) / 4
  return [Math.cos(angle), Math.sin(angle)].map((side, ear) => {
    const out = new Float32Array(length)
    for (const delay of ECHOES[ear]) echo(dry, out, delay, tail, 0.29 * wet)
    for (let i = 0; i < dry.length; i++) out[i] += dry[i] * side
    const end = Math.round(0.1 * RATE)
    for (let i = 1; i <= end; i++) out[length - i] *= i / end
    return out
  }) as Stereo
}
