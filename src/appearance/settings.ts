import type { PieceSet } from './pieceSets'
import { DEFAULT_LOOK } from './defaultLook'
import { HELP_CODES, withPlain } from './pieceHelp'
import { noteBoardFailure, shownEnvironment } from './boardFallback'
import { FLAT_SCREEN } from '@/utils/screens'
import { applyTheme, type Theme } from '@/utils/theme'
import i18n, { navigatorLang, SETTINGS_KEY } from '@/utils/i18n'
import { useSyncExternalStore } from 'react'
import { playBattlefieldSound, type BattlefieldActor } from './battlefieldSound'
import { whenSettled } from '@/utils/settled'
import { ROOMS } from './rooms'

export type PieceStyle = 'two' | 'one'
export type PieceGuide = 'none' | 'movement' | 'dots' | 'lines'
export type MoveHelp = 'new' | 'on' | 'never'
export type PieceColor = 'natural' | 'light' | 'dark' | 'mahogany'
export type PieceFont = 'mincho' | 'kaisho' | 'gyosho' | 'antique'
export type PieceFinish = 'insatsu' | 'oshi' | 'molded' | 'kaki' | 'hori' | 'fukabori' | 'horiume' | 'moriage'
export type PieceMaterial = 'satsuma' | 'mikura' | 'sham' | 'tsubaki' | 'maki' | 'maple' | 'plastic' | 'glass' | 'frostedGlass'
export type PieceGrain = 'itame' | 'masame' | 'root' | 'tiger' | 'lightning'
const ENVIRONMENTS = ['battlefield', ...ROOMS, 'flat', 'diagram', 'broadcast'] as const
export type Environment = (typeof ENVIRONMENTS)[number]
export type BoardStyle = 'kaya' | 'shin-kaya' | 'dark' | 'sunfish-light' | 'sunfish-warm' | 'sunfish-resin' | 'sunfish-dark'
export type TimeControl = 'none' | '10s' | '3m' | '10m' | '10m30s' | '30m60s' | '5m5s'
const AI_STRENGTHS = ['first', 'novice', 'learner', 'beginner', 'club', 'strong', 'max'] as const
export type AiStrength = (typeof AI_STRENGTHS)[number]
export type SparCoach = 'live' | 'after'
export type Lang = 'en' | 'ja'
const ENGINE_KINDS = ['yaneuraou', 'nnue', 'fairy', 'tsuyoura-mini', 'tsuyoura-micro', 'suisho5', 'tanuki-hao', 'tanuki-li', 'aobannue'] as const
export type EngineKind = (typeof ENGINE_KINDS)[number]

export type Settings = {
  sound: boolean
  voice: boolean
  readMoves: boolean
  volume: number
  pieceStyle: PieceStyle
  pieceGuide: PieceGuide
  plainPieces: string
  moveHelp: MoveHelp
  pieceFont: PieceFont
  pieceSet: PieceSet
  pieceFinish: PieceFinish
  pieceMaterial: PieceMaterial
  pieceColor: PieceColor
  pieceGrain: PieceGrain
  coordinateMode: 'auto' | 'show' | 'hide'
  environment: Environment
  boardStyle: BoardStyle
  thinkMs: number
  candidates: number
  opponent: AiStrength
  aiStrategy: string
  mainStrategy: string
  assist: boolean
  threeChoices: boolean
  sparCoach: SparCoach | null
  timeControl: TimeControl
  lang: Lang
  engine: EngineKind
  engineRevision: number
  engineAnalysis: EngineKind | null
  enginePlaying: EngineKind | null
  engineSente: EngineKind | null
  engineGote: EngineKind | null
  fvScale: number
  theme: Theme
  characters: boolean
  power: boolean
  showTesuji: boolean
}

export type PieceAppearance = Partial<
  Pick<Settings, 'pieceSet' | 'pieceFont' | 'pieceStyle' | 'pieceGuide' | 'plainPieces' | 'pieceMaterial' | 'pieceGrain' | 'pieceFinish' | 'pieceColor'>
>

const KEY = SETTINGS_KEY

function defaultEnvironment(): Environment {
  try {
    return matchMedia(FLAT_SCREEN).matches ? 'flat' : 'traditional'
  } catch {
    return 'traditional'
  }
}

const ENGINE_REVISION = 11

const DEFAULTS: Settings = {
  sound: true,
  voice: true,
  readMoves: false,
  volume: 0.6,
  ...DEFAULT_LOOK,
  plainPieces: '',
  moveHelp: 'new',
  coordinateMode: 'auto',
  environment: defaultEnvironment(),
  thinkMs: 1500,
  candidates: 3,
  opponent: 'first',
  aiStrategy: 'random',
  mainStrategy: 'shikenbisha',
  assist: true,
  threeChoices: false,
  sparCoach: null,
  timeControl: 'none',
  lang: navigatorLang(),
  engine: 'tsuyoura-micro',
  engineRevision: ENGINE_REVISION,
  engineAnalysis: null,
  enginePlaying: null,
  engineSente: null,
  engineGote: null,
  fvScale: 16,
  theme: 'system',
  characters: true,
  power: false,
  showTesuji: true,
}

export const SERVER_SETTINGS: Settings = { ...DEFAULTS, lang: 'ja', environment: 'traditional' }

const ENGINE_FIELDS = ['engine', 'engineAnalysis', 'enginePlaying', 'engineSente', 'engineGote'] as const

function dropUnknown(saved: Record<string, unknown>) {
  for (const [name, fallback] of Object.entries(DEFAULTS)) if (fallback !== null && typeof saved[name] !== typeof fallback) delete saved[name]
  if (!ENVIRONMENTS.some((environment) => environment === saved.environment)) delete saved.environment
  for (const name of ENGINE_FIELDS) if (!ENGINE_KINDS.some((kind) => kind === saved[name])) delete saved[name]
}

function read(): Settings {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    if (saved.pieceStyle === 'broadcast') Object.assign(saved, { pieceSet: 'broadcast', pieceStyle: 'one' })
    if (saved.pieceSet === 'broadcast' && !saved.pieceMaterial) Object.assign(saved, { pieceMaterial: 'plastic', pieceFinish: 'insatsu' })
    if (saved.pieceSet === 'sunfish_dark') Object.assign(saved, { pieceSet: 'sunfish_hitomoji', pieceColor: saved.pieceColor ?? 'dark' })
    if (saved.pieceSet === 'sunfish_gothic_dark') Object.assign(saved, { pieceSet: 'sunfish_gothic', pieceColor: saved.pieceColor ?? 'dark' })
    if (saved.pieceFinish === 'insatsu') saved.pieceFinish = 'oshi'
    if (saved.pieceFinish === 'molded' || saved.pieceFinish === 'fukabori') saved.pieceFinish = 'hori'
    if (saved.engineRevision !== ENGINE_REVISION) for (const key of ENGINE_FIELDS) if (saved[key] === 'yaneuraou') delete saved[key]
    if (!AI_STRENGTHS.includes(saved.opponent)) saved.opponent = saved.opponent ? 'beginner' : DEFAULTS.opponent
    dropUnknown(saved)
    return { ...DEFAULTS, ...saved, engineRevision: ENGINE_REVISION }
  } catch {
    return DEFAULTS
  }
}

let chosen = typeof window === 'undefined' ? SERVER_SETTINGS : read()
let current = chosen
let linesHidden = false
const ALL_PLAIN = withPlain([...HELP_CODES])
const shown = (): Settings => ({ ...chosen, environment: shownEnvironment(chosen), ...(linesHidden && { plainPieces: ALL_PLAIN }) })
void i18n.changeLanguage(current.lang)
applyTheme(current.theme)
const listeners = new Set<() => void>()

export function setSettings(patch: Partial<Settings>) {
  chosen = { ...chosen, ...patch }
  current = shown()
  if (patch.lang && patch.lang !== i18n.language) void i18n.changeLanguage(patch.lang)
  if (patch.theme) applyTheme(patch.theme)
  try {
    localStorage.setItem(KEY, JSON.stringify(chosen))
  } catch (error) {
    console.warn('settings not persisted', error)
  }
  listeners.forEach((l) => l())
}

export function boardFailed() {
  noteBoardFailure(current.environment)
  current = shown()
  listeners.forEach((l) => l())
}

/** For questions about the moves of a piece: nothing is saved, the pieces are only drawn plain. */
export function hideMoveLines(hidden: boolean) {
  if (linesHidden === hidden) return
  linesHidden = hidden
  if (chosen.pieceGuide === 'none') return
  current = shown()
  listeners.forEach((l) => l())
}

export const getSettings = () => current

/** What the learner chose, also while a question hides the lines. */
export const chosenSettings = () => chosen

export const sideEngine = (side: 'sente' | 'gote', settings = current) => (side === 'sente' ? settings.engineSente : settings.engineGote) ?? settings.engine

export const coordinatesVisible = (settings: Settings, playing = false) =>
  settings.coordinateMode === 'show' || (settings.coordinateMode === 'auto' && !playing)

export function subscribeSettings(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useSettings() {
  return useSyncExternalStore(
    subscribeSettings,
    () => current,
    () => SERVER_SETTINGS,
  )
}

export const useChosenSettings = () => useSyncExternalStore(subscribeSettings, chosenSettings, () => SERVER_SETTINGS)

export type SparGame = Pick<Settings, 'opponent' | 'timeControl' | 'aiStrategy'> & { coach: SparCoach }

export const defaultSparCoach = (timeControl: TimeControl): SparCoach => (timeControl === 'none' ? 'live' : 'after')

export const sparGameOf = ({ opponent, timeControl, aiStrategy, sparCoach }: Settings): SparGame => ({
  opponent,
  timeControl,
  aiStrategy,
  coach: sparCoach ?? defaultSparCoach(timeControl),
})

export const STRENGTH: Record<AiStrength, { label: string; movetime: number; pickFrom: number; maxLoss: number; bookPlies: number }> = {
  first: {
    get label() {
      return i18n.t('opponents.levelFirst')
    },
    movetime: 60,
    pickFrom: 4,
    maxLoss: 0.2,
    bookPlies: 6,
  },
  novice: {
    get label() {
      return i18n.t('opponents.levelNovice')
    },
    movetime: 80,
    pickFrom: 4,
    maxLoss: 0.2,
    bookPlies: 10,
  },
  learner: {
    get label() {
      return i18n.t('opponents.levelLearner')
    },
    movetime: 80,
    pickFrom: 4,
    maxLoss: 0.2,
    bookPlies: 16,
  },
  beginner: {
    get label() {
      return i18n.t('opponents.levelBeginner')
    },
    movetime: 120,
    pickFrom: 4,
    maxLoss: 0.28,
    bookPlies: 48,
  },
  club: {
    get label() {
      return i18n.t('options.clubPlayer')
    },
    movetime: 200,
    pickFrom: 4,
    maxLoss: 0.17,
    bookPlies: 48,
  },
  strong: {
    get label() {
      return i18n.t('options.strong')
    },
    movetime: 1200,
    pickFrom: 1,
    maxLoss: 0,
    bookPlies: 48,
  },
  max: {
    get label() {
      return i18n.t('options.fullStrength')
    },
    movetime: 3000,
    pickFrom: 1,
    maxLoss: 0,
    bookPlies: 48,
  },
}

let audio: AudioContext | null = null
const audioSources = new Set<AudioScheduledSourceNode>()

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

let clack: typeof import('./clack') | null = null
let clackLoad: Promise<void> | null = null

function wakeAudioProcess() {
  if (!audio && current.sound) void navigator.mediaDevices?.enumerateDevices().catch(() => undefined)
}

export function loadSounds() {
  if (!clackLoad) {
    whenSettled(wakeAudioProcess)
    document.addEventListener('pointerdown', wakeAudioProcess, { once: true, capture: true })
  }
  clackLoad ??= import('./clack').then(
    (module) => {
      clack = module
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

export const PIECE_FONTS: Record<PieceFont, { label: string; family: string; weight: number; load: () => Promise<unknown> }> = {
  mincho: {
    get label() {
      return i18n.t('options.mincho')
    },
    family: 'Shippori Mincho B1',
    weight: 800,
    load: async () => undefined,
  },
  kaisho: {
    get label() {
      return i18n.t('options.kaisho')
    },
    family: 'Yuji Syuku',
    weight: 400,
    load: () => import('@fontsource/yuji-syuku/400.css'),
  },
  gyosho: {
    get label() {
      return i18n.t('options.gySho')
    },
    family: 'Yuji Boku',
    weight: 400,
    load: () => import('@fontsource/yuji-boku/400.css'),
  },
  antique: {
    get label() {
      return i18n.t('options.antique')
    },
    family: 'Zen Antique',
    weight: 400,
    load: () => import('@fontsource/zen-antique/400.css'),
  },
}

let boardFont = false

export const boardFontLoaded = () => boardFont

export async function loadBoardFont() {
  await document.fonts.load('800 64px "Shippori Mincho B1"', '123456789一二三四五六七八九')
  boardFont = true
}

export async function loadPieceFont(font: PieceFont) {
  const spec = PIECE_FONTS[font]
  await spec.load()
  await document.fonts.load(`${spec.weight} 100px "${spec.family}"`, '歩兵王将玉飛車角行金銀桂馬香成龍と')
}

const optionLabel = (en: string, ja: string) => (i18n.language.startsWith('ja') ? ja : en)

export const PIECE_MATERIALS: Record<PieceMaterial, { label: string; tone: [number, number, number] }> = {
  satsuma: {
    get label() {
      return optionLabel('Satsuma boxwood', '薩摩つげ')
    },
    tone: [240, 210, 152],
  },
  mikura: {
    get label() {
      return optionLabel('Mikura boxwood', '御蔵島つげ')
    },
    tone: [246, 216, 144],
  },
  sham: {
    get label() {
      return optionLabel('Sham-tsuge', 'シャムつげ')
    },
    tone: [225, 196, 140],
  },
  tsubaki: {
    get label() {
      return optionLabel('Camellia', '椿')
    },
    tone: [235, 209, 179],
  },
  maki: {
    get label() {
      return optionLabel('Podocarpus', '槇')
    },
    tone: [234, 215, 168],
  },
  maple: {
    get label() {
      return optionLabel('Maple', 'イタヤ・楓')
    },
    tone: [245, 226, 190],
  },
  plastic: {
    get label() {
      return optionLabel('Plastic', 'プラスチック')
    },
    tone: [245, 227, 189],
  },
  glass: {
    get label() {
      return optionLabel('Glass', 'ガラス')
    },
    tone: [224, 241, 245],
  },
  frostedGlass: {
    get label() {
      return optionLabel('Frosted glass', 'すりガラス')
    },
    tone: [232, 240, 242],
  },
}

export const PIECE_COLORS: Record<PieceColor, { label: string; tone?: [number, number, number] }> = {
  natural: {
    get label() {
      return optionLabel('Natural', '自然色')
    },
  },
  light: {
    get label() {
      return optionLabel('Light', '白色')
    },
    tone: [250, 242, 222],
  },
  dark: {
    get label() {
      return optionLabel('Dark', '黒色')
    },
    tone: [48, 48, 48],
  },
  mahogany: {
    get label() {
      return optionLabel('Red brown', '赤茶色')
    },
    tone: [130, 43, 30],
  },
}

export const pieceTone = (material: PieceMaterial, color: PieceColor) => PIECE_COLORS[color].tone ?? PIECE_MATERIALS[material].tone

export const PIECE_GRAINS: Record<PieceGrain, { label: string }> = {
  itame: {
    get label() {
      return optionLabel('Flat grain', '板目')
    },
  },
  masame: {
    get label() {
      return optionLabel('Straight grain', '柾目')
    },
  },
  root: {
    get label() {
      return optionLabel('Root figure', '根杢')
    },
  },
  tiger: {
    get label() {
      return optionLabel('Tiger figure', '虎斑')
    },
  },
  lightning: {
    get label() {
      return optionLabel('Lightning figure', '稲妻杢')
    },
  },
}

export const pieceFinishOptions = (_material: PieceMaterial): PieceFinish[] => ['oshi', 'kaki', 'hori', 'horiume', 'moriage']
export const selectedPieceFinish = () => {
  const options = pieceFinishOptions(current.pieceMaterial)
  return options.includes(current.pieceFinish) ? current.pieceFinish : options[0]
}

export const PIECE_FINISHES: Record<PieceFinish, { label: string; hint: string; relief: number; gloss: number; coating: 'paint' | 'lacquer' }> = {
  insatsu: {
    get label() {
      return optionLabel('Printed', '印刷')
    },
    get hint() {
      return optionLabel('Flat printed characters.', '平面に印刷した文字。')
    },
    relief: 0,
    gloss: 0,
    coating: 'paint',
  },
  molded: {
    get label() {
      return optionLabel('Molded and painted', '成形・塗装')
    },
    get hint() {
      return optionLabel('Molded recesses filled with paint.', '成形したくぼみに塗料を充填。')
    },
    relief: -0.006,
    gloss: 0.25,
    coating: 'paint',
  },
  fukabori: {
    get label() {
      return optionLabel('Deep carved', '深彫り')
    },
    get hint() {
      return optionLabel('Deeply recessed characters.', '深く彫り込んだ文字。')
    },
    relief: -0.03,
    gloss: 0.4,
    coating: 'lacquer',
  },
  oshi: {
    get label() {
      return i18n.t('options.stamped')
    },
    get hint() {
      return i18n.t('options.stampedInkPressedOntoThe')
    },
    relief: 0.0015,
    gloss: 0,
    coating: 'paint',
  },
  kaki: {
    get label() {
      return i18n.t('options.written')
    },
    get hint() {
      return i18n.t('options.writtenLacquerPaintedStraightOnto')
    },
    relief: 0.004,
    gloss: 0.7,
    coating: 'lacquer',
  },
  hori: {
    get label() {
      return i18n.t('options.carved')
    },
    get hint() {
      return i18n.t('options.carvedCharactersCutIntoThe')
    },
    relief: -0.016,
    gloss: 0.4,
    coating: 'lacquer',
  },
  horiume: {
    get label() {
      return i18n.t('options.carvedFilled')
    },
    get hint() {
      return i18n.t('options.carvedThenTheGrooveFilled')
    },
    relief: 0,
    gloss: 1,
    coating: 'lacquer',
  },
  moriage: {
    get label() {
      return i18n.t('options.raisedLacquer')
    },
    get hint() {
      return i18n.t('options.horiumeThenLacquerBuiltUp')
    },
    relief: 0.012,
    gloss: 1,
    coating: 'lacquer',
  },
}

export const TIME_CONTROLS: Record<TimeControl, { label: string; hint: string; main: number; byoyomi: number; increment: number }> = {
  none: {
    get hint() {
      return i18n.t('options.noClock')
    },
    get label() {
      return i18n.t('options.none')
    },
    main: 0,
    byoyomi: 0,
    increment: 0,
  },
  '10s': {
    get hint() {
      return i18n.t('options.everyMoveWithin10Seconds')
    },
    get label() {
      return i18n.t('options.10S')
    },
    main: 0,
    byoyomi: 10,
    increment: 0,
  },
  '3m': {
    get hint() {
      return i18n.t('options.3MinutesEachThenYou')
    },
    get label() {
      return i18n.t('options.3Min')
    },
    main: 180,
    byoyomi: 0,
    increment: 0,
  },
  '10m': {
    get hint() {
      return i18n.t('options.10MinutesEachThenYou')
    },
    get label() {
      return i18n.t('options.10Min')
    },
    main: 600,
    byoyomi: 0,
    increment: 0,
  },
  '10m30s': {
    get hint() {
      return i18n.t('options.10MinutesThen30Seconds')
    },
    get label() {
      return i18n.t('options.10Min30S')
    },
    main: 600,
    byoyomi: 30,
    increment: 0,
  },
  '30m60s': {
    get hint() {
      return i18n.t('options.30MinutesThen60Seconds')
    },
    get label() {
      return i18n.t('options.30Min60S')
    },
    main: 1800,
    byoyomi: 60,
    increment: 0,
  },
  '5m5s': {
    get hint() {
      return i18n.t('options.5MinutesPlus5Seconds')
    },
    get label() {
      return i18n.t('options.5Min5S')
    },
    main: 300,
    byoyomi: 0,
    increment: 5,
  },
}
