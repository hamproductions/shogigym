import { FLAT_SCREEN } from '@/utils/screens'
import { navigatorLang } from '@/utils/i18n'
import { DEFAULT_LOOK } from '../defaultLook'
import type { Environment, Settings } from './types'

function defaultEnvironment(): Environment {
  try {
    return matchMedia(FLAT_SCREEN).matches ? 'flat' : 'traditional'
  } catch {
    return 'traditional'
  }
}

export const ENGINE_REVISION = 11

export const DEFAULTS: Settings = {
  sound: true,
  voice: true,
  readMoves: false,
  volume: 0.6,
  roomSound: false,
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
