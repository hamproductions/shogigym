import type { Room } from '../rooms'
import { onRoomShown, soundingRoom } from '../settings/roomSound'
import { audioContext, onSound } from '../settings/sounds'
import { getSettings, subscribeSettings } from '../settings/store'
import { FADE_IN, FADE_OUT, playRoom, type Player } from './player'
import { RECIPES } from './rooms'

const TICK = 1000
const CUT = 0.06
const DUCKED = 0.6
const QUIET = 0.3

const loudness = () => getSettings().volume * QUIET

type Stage = { ac: AudioContext; out: GainNode; volume: number; timer: number }

let stage: Stage | null = null
let playing: { room: Room; player: Player } | null = null
let leaving: Player | null = null
let alive = 0
let watched: AudioContext | null = null

function duck() {
  if (!stage) return
  const now = stage.ac.currentTime
  const { volume } = stage
  stage.out.gain.cancelScheduledValues(now)
  stage.out.gain.setTargetAtTime(volume * DUCKED, now, 0.008)
  stage.out.gain.setTargetAtTime(volume, now + 0.3, 0.35)
}

function open(ac: AudioContext): Stage {
  const volume = loudness()
  const out = ac.createGain()
  out.gain.value = volume
  out.connect(ac.destination)
  onSound(duck)
  return { ac, out, volume, timer: window.setInterval(() => playing?.player.advance(), TICK) }
}

function close() {
  if (--alive || !stage) return
  onSound(null)
  window.clearInterval(stage.timer)
  stage.out.disconnect()
  stage = null
  leaving = null
}

let refused = false

/** A browser may refuse Web Audio. The settings call this, so it must never throw. */
function context() {
  if (refused) return null
  try {
    return audioContext()
  } catch (error) {
    refused = true
    console.warn('room sound not possible', error)
    return null
  }
}

function running() {
  const ac = context()
  if (!ac) return null
  if (watched !== ac) {
    watched = ac
    ac.addEventListener('statechange', refresh)
  }
  return ac.state === 'running' ? ac : null
}

function followVolume() {
  const volume = loudness()
  if (!stage || !volume || stage.volume === volume) return
  stage.volume = volume
  stage.out.gain.cancelScheduledValues(stage.ac.currentTime)
  stage.out.gain.setTargetAtTime(volume, stage.ac.currentTime, 0.05)
}

function refresh() {
  const room = soundingRoom()
  followVolume()
  if (room === (playing?.room ?? null)) return
  const ac = room && running()
  if (room && !ac) return
  const fade = playing ? FADE_OUT : FADE_IN
  if (playing) {
    leaving?.leave(CUT)
    leaving = playing.player
    leaving.leave()
    playing = null
  }
  if (!room || !ac) return
  stage ??= open(ac)
  alive++
  playing = { room, player: playRoom(RECIPES[room], { ac, out: stage.out, fade, random: Math.random, onEnd: close }) }
}

export function followRoom() {
  subscribeSettings(refresh)
  onRoomShown(refresh)
  document.addEventListener('visibilitychange', refresh)
  document.addEventListener('pointerup', refresh, { capture: true, passive: true })
  document.addEventListener('keydown', refresh, { capture: true, passive: true })
  refresh()
}
