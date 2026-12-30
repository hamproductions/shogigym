import { whenSettled } from '@/utils/settled'
import { playBattlefieldSound, type BattlefieldActor } from '../battlefieldSound'
import { watchForRoom } from './roomSound'
import { current } from './store'

let audio: AudioContext | null = null
const audioSources = new Set<AudioScheduledSourceNode>()
let heard: (() => void) | null = null

export const onSound = (run: (() => void) | null) => {
  heard = run
}

export function audioContext() {
  if (!audio) {
    audio = new AudioContext()
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) return
      for (const source of audioSources) source.stop()
      audioSources.clear()
    })
  }
  if (audio.state === 'suspended') void audio.resume()
  return audio
}

let clack: typeof import('../clack') | null = null
let clackLoad: Promise<void> | null = null

function wakeAudioProcess() {
  if (!audio && current.sound) void navigator.mediaDevices?.enumerateDevices().catch(() => undefined)
}

export function loadSounds() {
  if (!clackLoad) {
    whenSettled(wakeAudioProcess)
    watchForRoom()
    document.addEventListener('pointerdown', wakeAudioProcess, { once: true, capture: true })
  }
  clackLoad ??= import('../clack').then(
    (module) => {
      clack = module
      if (current.sound) void module.draftClacks()
    },
    (error) => {
      clackLoad = null
      console.warn('piece sounds not loaded', error)
    },
  )
  return clackLoad
}

function playClack(kind: 'board' | 'komadai', volume: number) {
  if (clack) clack.playClack(audioContext(), kind, volume, trackAudio)
  else void loadSounds().then(() => clack?.playClack(audioContext(), kind, volume, trackAudio))
}

export function trackAudio(source: AudioScheduledSourceNode) {
  audioSources.add(source)
  source.addEventListener('ended', () => audioSources.delete(source), { once: true })
}

function knock(when: number, pitch: number, gain: number, length: number) {
  const ac = audioContext()
  const source = ac.createBufferSource()
  const buffer = ac.createBuffer(1, Math.floor(ac.sampleRate * length), ac.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 6)
  source.buffer = buffer
  const filter = ac.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = pitch
  filter.Q.value = 2.2
  const amp = ac.createGain()
  amp.gain.value = gain * current.volume
  source.connect(filter).connect(amp).connect(ac.destination)
  trackAudio(source)
  source.start(ac.currentTime + when)
}

function tone(when: number, freq: number, gain: number, length: number) {
  const ac = audioContext()
  const osc = ac.createOscillator()
  osc.type = 'sine'
  osc.frequency.value = freq
  const amp = ac.createGain()
  amp.gain.setValueAtTime(gain * current.volume, ac.currentTime + when)
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + length)
  osc.connect(amp).connect(ac.destination)
  trackAudio(osc)
  osc.start(ac.currentTime + when)
  osc.stop(ac.currentTime + when + length)
}

function sweep(when: number, from: number, to: number, gain: number, length: number) {
  const ac = audioContext()
  const osc = ac.createOscillator()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(from, ac.currentTime + when)
  osc.frequency.exponentialRampToValueAtTime(to, ac.currentTime + when + length)
  const amp = ac.createGain()
  amp.gain.setValueAtTime(0.0001, ac.currentTime + when)
  amp.gain.exponentialRampToValueAtTime(gain * current.volume, ac.currentTime + when + 0.008)
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + length)
  osc.connect(amp).connect(ac.destination)
  trackAudio(osc)
  osc.start(ac.currentTime + when)
  osc.stop(ac.currentTime + when + length)
}

export function playSound(
  kind: 'move' | 'capture' | 'komadai' | 'right' | 'wrong' | 'complete' | 'bang' | 'clatter' | 'thump' | 'heartbeat' | 'boom',
  actor?: BattlefieldActor,
) {
  if (!current.sound || document.hidden) return
  heard?.()
  try {
    if (current.environment === 'battlefield' && (kind === 'move' || kind === 'capture' || kind === 'komadai')) {
      playBattlefieldSound(audioContext(), kind, current.volume, trackAudio, actor)
      return
    }
    if (kind === 'komadai') playClack('komadai', 0.45 * current.volume)
    else if (kind === 'move') playClack('board', current.volume)
    else if (kind === 'thump') {
      sweep(0, 150, 38, 0.8, 0.5)
      knock(0, 110, 6, 0.3)
      knock(0, 1250, 2, 0.12)
    } else if (kind === 'heartbeat')
      for (const beat of [0, 0.75]) {
        sweep(beat, 95, 42, 0.75, 0.2)
        sweep(beat + 0.2, 80, 38, 0.55, 0.22)
      }
    else if (kind === 'boom') {
      sweep(0, 130, 26, 0.9, 1.8)
      knock(0, 80, 10, 1.1)
      knock(0, 420, 5, 0.5)
      knock(0.02, 1600, 2.5, 0.2)
      for (const [i, f] of [523, 784, 1046].entries()) tone(0.35 + i * 0.08, f, 0.05, 2.2)
    } else if (kind === 'capture') playClack('board', current.volume)
    else if (kind === 'bang') {
      knock(0, 140, 9, 0.45)
      knock(0, 420, 5, 0.25)
      knock(0.02, 1100, 2.5, 0.12)
    } else if (kind === 'clatter') for (let i = 0; i < 4; i++) knock(i * 0.035 + Math.random() * 0.03, 1400 + Math.random() * 1400, 0.9, 0.07)
    else if (kind === 'right') {
      tone(0, 880, 0.12, 0.18)
      tone(0.09, 1320, 0.1, 0.22)
    } else if (kind === 'wrong') tone(0, 220, 0.14, 0.32)
    else {
      tone(0, 660, 0.1, 0.3)
      tone(0.12, 880, 0.1, 0.3)
      tone(0.24, 1320, 0.1, 0.45)
    }
  } catch (error) {
    console.warn('sound failed', error)
  }
}
