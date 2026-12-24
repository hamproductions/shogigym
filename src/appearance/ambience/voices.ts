import { between, drop, glide, place, puff, ring, samples, soften, stereo, type Random, type Range, type Stereo } from './sound'

const arch = (part: number) => Math.sin(Math.PI * part)
const side = (random: Random, width: number) => (random() * 2 - 1) * width

export function dove(random: Random): Stereo {
  const rounds = 2 + Math.floor(random() * 3)
  const pitch = between(random, [440, 500])
  const dry = samples(rounds * 2.5)
  for (let round = 0; round < rounds; round++) {
    const at = round * between(random, [2.05, 2.3])
    const call = (from: number, seconds: number, tone: number, loud: number, rough: number) =>
      glide(
        dry,
        at + from,
        seconds,
        (part) => pitch * tone * (1 + 0.05 * arch(part)),
        (part) => loud * arch(part) ** 0.7 * (1 - rough + rough * Math.sin(part * seconds * 160)),
      )
    call(0, 0.34, 0.86, 0.6, 0.3)
    call(0.5, 0.36, 0.88, 0.75, 0.3)
    call(1.02, 0.17, 1.08, 0.8, 0)
    call(1.28, 0.27, 1, 1, 0)
  }
  return place(dry, side(random, 0.8), 0.7, 1.4)
}

export function smallBird(random: Random): Stereo {
  const times = 2 + Math.floor(random() * 4)
  const pitch = between(random, [3000, 3500])
  const pace = between(random, [0.26, 0.36])
  const dry = samples(times * pace + 0.3)
  for (let i = 0; i < times; i++) {
    const at = i * pace * between(random, [0.98, 1.02])
    const loud = between(random, [0.6, 1])
    glide(
      dry,
      at,
      0.075,
      (part) => pitch * (1.28 - 0.06 * part),
      (part) => loud * 0.7 * arch(part),
    )
    glide(
      dry,
      at + 0.1,
      0.12,
      (part) => pitch * (1 - 0.05 * part),
      (part) => loud * arch(part),
    )
  }
  soften(dry, 4000)
  return place(dry, side(random, 0.95), 0.8, 1.2)
}

export function warbler(random: Random): Stereo {
  const hold = between(random, [0.75, 1.15])
  const pitch = between(random, [1080, 1320])
  const dry = samples(hold + 0.75)
  glide(
    dry,
    0,
    hold,
    () => pitch,
    (part) => 0.75 * part ** 1.6 * Math.min(1, (1 - part) * 30),
  )
  const note = (from: number, seconds: number, start: number, end: number, loud: number) =>
    glide(
      dry,
      hold + from,
      seconds,
      (part) => pitch * (start + (end - start) * part),
      (part) => loud * arch(part) ** 0.6,
    )
  note(0.03, 0.09, 1.55, 1.95, 0.8)
  note(0.14, 0.12, 2.75, 2.05, 1)
  note(0.29, 0.07, 1.9, 2.35, 0.7)
  note(0.37, 0.21, 2.3, 1.35, 0.85)
  soften(dry, 3800)
  return place(dry, side(random, 0.8), 0.9, 1.6)
}

type Metal = { pitch: Range; parts: readonly (readonly [tone: number, decay: number, gain: number])[]; strikes: Range; gap: Range; dark: number }

export const GLASS: Metal = {
  pitch: [1750, 2050],
  parts: [
    [1, 0.55, 1],
    [1.006, 0.5, 0.5],
    [2.62, 0.2, 0.28],
    [4.1, 0.07, 0.12],
  ],
  strikes: [1, 5],
  gap: [0.16, 0.95],
  dark: 3600,
}

export const BRONZE: Metal = {
  pitch: [610, 690],
  parts: [
    [1, 0.95, 1],
    [1.004, 0.9, 0.6],
    [2.03, 0.5, 0.42],
    [2.94, 0.28, 0.3],
    [4.6, 0.09, 0.14],
  ],
  strikes: [1, 3.4],
  gap: [0.5, 1.7],
  dark: 3000,
}

export function bell({ pitch, parts, strikes, gap, dark }: Metal, random: Random): Stereo {
  const base = between(random, pitch)
  const hits: [at: number, loud: number][] = []
  for (let at = 0, left = Math.floor(between(random, strikes)); left > 0; left--) {
    hits.push([at, between(random, [0.35, 1])])
    at += between(random, gap)
  }
  const dry = samples(hits[hits.length - 1][0] + parts[0][1] * 5)
  for (const [at, loud] of hits) for (const [tone, decay, gain] of parts) ring(dry, at, base * tone, decay, gain * loud * between(random, [0.7, 1]))
  soften(dry, dark)
  return place(dry, 0.55 + side(random, 0.15), 0.35, 0.9)
}

export function spout(random: Random): Stereo {
  const flow = between(random, [0.9, 1.3])
  const dry = samples(flow + 0.8)
  puff(dry, random, 0, flow, [1100, 620], (part) => 0.1 * arch(part) ** 1.5)
  for (let drops = 9; drops > 0; drops--) drop(dry, between(random, [0.2, flow]), between(random, [480, 1100]), 0.018, 0.07, 0.25)
  const pitch = between(random, [375, 440])
  const knock = (at: number, loud: number) => {
    ring(dry, at, pitch, between(random, [0.038, 0.056]), loud)
    ring(dry, at, pitch * between(random, [2.2, 2.5]), between(random, [0.02, 0.03]), loud * between(random, [0.45, 0.7]))
    ring(dry, at, pitch * between(random, [3.8, 4.3]), 0.011, loud * 0.35)
    puff(dry, random, at, 0.012, [1500, 900], (part) => loud * 0.4 * (1 - part))
  }
  knock(flow + 0.06, 1)
  knock(flow + 0.06 + between(random, [0.12, 0.16]), 0.22)
  soften(dry, 3400)
  return place(dry, -0.6 + side(random, 0.05), 0.4, 0.8)
}

function scatter(seconds: number, times: number, random: Random, draw: (into: Float32Array, at: number) => void, spread: number, when: () => number): Stereo {
  const out = stereo(seconds)
  const spots = [-spread, -spread / 3, spread / 3, spread]
  const drawn = spots.map(() => samples(seconds))
  for (let i = 0; i < times; i++) draw(drawn[Math.floor(random() * spots.length)], when())
  spots.forEach((spot, k) => {
    const angle = ((spot + 1) * Math.PI) / 4
    for (let i = 0; i < out[0].length; i++) {
      out[0][i] += drawn[k][i] * Math.cos(angle)
      out[1][i] += drawn[k][i] * Math.sin(angle)
    }
  })
  return out
}

export function lapping(random: Random): Stereo {
  const seconds = between(random, [2.2, 4.2])
  const waves = [0, 1, 2].map(() => between(random, [0.3, seconds - 0.9]))
  const near = () => Math.max(0, waves[Math.floor(random() * 3)] + (random() + random() - 1) * 0.55)
  const bubble = (into: Float32Array, at: number) => {
    const pitch = 260 + 620 * random() ** 1.7
    drop(into, at, pitch, 9 / pitch, 0.25 + 0.75 * random() ** 3, 0.12 + 0.2 * random())
  }
  const out = scatter(seconds, Math.round(between(random, [9, 22])), random, bubble, 0.85, near)
  for (const channel of out) soften(channel, 1500)
  return out
}

export function crackle(random: Random): Stereo {
  const seconds = between(random, [2.5, 5.5])
  const bursts = [0, 1].map(() => random() * (seconds - 0.8))
  const when = () => (random() < 0.4 ? bursts[Math.floor(random() * 2)] + random() ** 2 * 0.5 : random() * (seconds - 0.2))
  const pop = (into: Float32Array, at: number) => {
    const loud = Math.min(1, 0.07 * random() ** -0.75)
    const length = between(random, [0.004, 0.014]) * (1 + loud)
    const pitch = between(random, [700, 2300])
    puff(into, random, at, length, [pitch, pitch * 0.7], (part) => loud * (1 - part) ** 3)
    if (loud > 0.45) ring(into, at, between(random, [170, 320]), 0.014, loud * 0.35)
  }
  const out = scatter(seconds, Math.round(seconds * between(random, [3, 8])), random, pop, 0.5, when)
  for (const channel of out) soften(channel, 3200)
  return out
}

export function leaves(random: Random): Stereo {
  const seconds = between(random, [1.8, 4.5])
  const gusts = Array.from({ length: 1 + Math.floor(random() * 3) }, () => ({ at: between(random, [0.15, 0.8]), wide: between(random, [0.12, 0.5]) }))
  const when = () => {
    const { at, wide } = gusts[Math.floor(random() * gusts.length)]
    return Math.max(0, Math.min(0.97, at + (random() + random() - 1) * wide)) * seconds
  }
  const tick = (into: Float32Array, at: number) => {
    const pitch = between(random, [1300, 3000])
    const loud = 0.15 + 0.85 * random() ** 3
    puff(into, random, at, between(random, [0.006, 0.03]), [pitch, pitch * 0.85], (part) => loud * arch(part))
  }
  const out = scatter(seconds, Math.round(seconds * between(random, [28, 60])), random, tick, 0.9, when)
  for (const channel of out) soften(channel, 3400)
  return out
}

export function cricket(pan: number, pitch: Range, pace: Range, random: Random): Stereo {
  const seconds = between(random, [3.5, 8])
  const dry = samples(seconds + 0.3)
  const tone = between(random, pitch)
  const gap = between(random, pace)
  const pulses = 3 + Math.floor(random() * 2)
  for (let at = 0; at < seconds; at += gap * between(random, [0.88, 1.16])) {
    if (random() < 0.07) continue
    const loud = Math.min(1, at / 1.2, (seconds - at) / 1.2) * between(random, [0.75, 1])
    for (let k = 0; k < pulses; k++)
      glide(
        dry,
        at + k * 0.034,
        0.024,
        (part) => tone * (1 - 0.012 * part),
        (part) => loud * (0.6 + 0.13 * k) * arch(part),
      )
  }
  soften(dry, 3600)
  return place(dry, pan + side(random, 0.1), 1.1, 1)
}

export function purr(random: Random): Stereo {
  const breaths = 4 + Math.floor(random() * 4)
  const dry = samples(breaths * 2.8)
  let at = 0.05
  for (let i = 0; i < breaths * 2; i++) {
    const out = i % 2
    const length = between(random, out ? [1.15, 1.45] : [0.85, 1.05])
    const rate = between(random, out ? [22.5, 24] : [25, 27])
    const ends = Math.min(1, (i + 1) / 3, (breaths * 2 - i) / 3)
    for (let beat = 0; beat < length * rate; beat++) {
      const part = beat / (length * rate)
      const loud = ends * (out ? 0.7 : 1) * arch(0.06 + 0.88 * part) ** 0.6 * between(random, [0.8, 1])
      const when = at + (beat + side(random, 0.06)) / rate
      ring(dry, when, between(random, [105, 125]), 0.009, loud)
      puff(dry, random, when, 0.022, [330, 220], (age) => loud * 0.5 * (1 - age) ** 2)
    }
    at += length + between(random, [0.08, 0.2])
  }
  soften(dry, 700)
  return place(dry, 0.6, 0.12, 0.3)
}
