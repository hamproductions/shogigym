import { audioContext, getSettings, trackAudio } from '@/appearance/settings'

const BASE = `${import.meta.env.BASE_URL}voice/zundamon/`
let manifest: Promise<Record<string, string>> | null = null
const clips = new Map<string, Promise<AudioBuffer | null>>()
let playing: AudioBufferSourceNode | null = null
let playingUntil = 0
let sequence: GainNode | null = null
let turn = 0

const fetched = async (file: string) => {
  const response = await fetch(`${BASE}${file}`, { signal: AbortSignal.timeout(4000) })
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`)
  return response
}

const loadManifest = () =>
  (manifest ??= fetched('manifest.json')
    .then((response) => response.json() as Promise<Record<string, string>>)
    .catch((error: unknown) => {
      manifest = null
      throw error
    }))

const load = (text: string) => {
  let clip = clips.get(text)
  if (!clip) {
    clip = loadManifest()
      .then(async (files) => {
        const file = files[text]
        return file ? audioContext().decodeAudioData(await (await fetched(file)).arrayBuffer()) : null
      })
      .catch(() => {
        clips.delete(text)
        return null
      })
    clips.set(text, clip)
  }
  return clip
}

export function say(text: string, urgent = false) {
  const { sound, voice, volume } = getSettings()
  if (!sound || !voice || document.hidden) return
  let cancelled = false
  let active: AudioBufferSourceNode | null = null
  void load(text).then((buffer) => {
    if (!buffer || cancelled || document.hidden) return
    const ac = audioContext()
    if (!urgent && ac.currentTime < playingUntil) return
    playing?.stop()
    sequence?.disconnect()
    sequence = null
    const source = ac.createBufferSource()
    const gain = ac.createGain()
    gain.gain.value = Math.min(1, volume * 1.5)
    source.buffer = buffer
    source.connect(gain).connect(ac.destination)
    source.addEventListener(
      'ended',
      () => {
        if (playing !== source) return
        playing = null
        playingUntil = 0
      },
      { once: true },
    )
    trackAudio(source)
    source.start()
    active = source
    playing = source
    playingUntil = ac.currentTime + buffer.duration
  })
  return () => {
    cancelled = true
    if (active && playing === active) {
      active.stop()
      playing = null
      playingUntil = 0
    }
  }
}

export function sayFurigomaResult(pawns: number, spectator = false) {
  say(`${pawns >= 3 ? '歩' : 'と金'}が${pawns >= 3 ? pawns : 5 - pawns}枚出たので、${spectator ? '上手' : 'あなた'}は${pawns >= 3 ? '先手' : '後手'}です`, true)
}

const JOIN = 0.12

export async function sayParts(texts: string[]) {
  const { sound, voice, volume } = getSettings()
  if (!sound || !voice || document.hidden || !texts.length) return true
  const mine = ++turn
  const buffers = await Promise.all(texts.map(load))
  if (buffers.some((b) => !b)) return false
  if (mine !== turn) return true
  const ac = audioContext()
  playing?.stop()
  sequence?.disconnect()
  let at = ac.currentTime + 0.02
  const gain = ac.createGain()
  sequence = gain
  gain.gain.value = Math.min(1, volume * 1.5)
  gain.connect(ac.destination)
  for (const buffer of buffers as AudioBuffer[]) {
    const source = ac.createBufferSource()
    source.buffer = buffer
    source.connect(gain)
    trackAudio(source)
    source.start(at)
    playing = source
    at += Math.max(0.05, buffer.duration - JOIN)
  }
  playingUntil = at
  return true
}
