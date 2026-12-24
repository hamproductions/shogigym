import { AIR_RATE, OVERLAP, airOf } from './air'
import type { Recipe } from './rooms'
import { RATE, between, type Random, type Stereo } from './sound'

export const FADE_IN = 2
export const FADE_OUT = 1

const AHEAD = 3
const SOON = 0.05

export type Player = ReturnType<typeof playRoom>

type Stage = { ac: BaseAudioContext; out: AudioNode; fade: number; random: Random; onEnd: () => void }

export function playRoom(recipe: Recipe, { ac, out, fade, random, onEnd }: Stage) {
  const begun = ac.currentTime
  const bus = ac.createGain()
  bus.gain.setValueAtTime(0, begun)
  bus.gain.linearRampToValueAtTime(1, begun + fade)
  bus.connect(out)
  const nextAir = airOf(recipe.beds, random)
  const calls = recipe.calls.map((call) => ({ ...call, next: begun + between(random, call.first) }))
  const sources = new Map<AudioBufferSourceNode, number>()
  let airAt = begun
  let left = false

  const release = (source: AudioBufferSourceNode) => {
    source.disconnect()
    if (!sources.delete(source) || !left || sources.size) return
    bus.disconnect()
    onEnd()
  }

  const start = (channels: Stereo, sampleRate: number, when: number, rate = 1) => {
    const buffer = ac.createBuffer(2, channels[0].length, sampleRate)
    channels.forEach((channel, ear) => buffer.copyToChannel(channel, ear))
    const source = ac.createBufferSource()
    source.buffer = buffer
    source.playbackRate.value = rate
    source.connect(bus)
    source.addEventListener('ended', () => release(source), { once: true })
    sources.set(source, when)
    source.start(when)
    return buffer.duration
  }

  const advance = () => {
    if (left) return
    const now = ac.currentTime
    if (airAt < now + AHEAD) {
      const channels = nextAir()
      airAt = Math.max(airAt, ac.currentTime)
      airAt += start(channels, AIR_RATE, airAt) - OVERLAP
      return
    }
    const call = calls.reduce((first, other) => (other.next < first.next ? other : first))
    if (call.next >= now + AHEAD) return
    const channels = call.make(random)
    const gain = between(random, call.gain)
    for (const channel of channels) for (let i = 0; i < channel.length; i++) channel[i] *= gain
    call.next = Math.max(call.next, ac.currentTime + SOON)
    start(channels, RATE, call.next, between(random, [0.97, 1.03]))
    call.next += between(random, call.every)
  }

  const leave = (seconds = FADE_OUT) => {
    const now = ac.currentTime
    left = true
    bus.gain.cancelScheduledValues(now)
    bus.gain.setValueAtTime(bus.gain.value, now)
    bus.gain.linearRampToValueAtTime(0, now + seconds)
    for (const [source, when] of sources)
      if (when > now) {
        source.stop()
        source.disconnect()
      } else source.stop(now + seconds)
  }

  advance()
  return { advance, leave }
}
