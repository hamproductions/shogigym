import { SETTINGS_KEY } from '@/utils/i18n'
import { DEFAULTS, ENGINE_REVISION } from './defaults'
import { AI_STRENGTHS, ENGINE_KINDS, ENVIRONMENTS, type Settings } from './types'

export const KEY = SETTINGS_KEY

const ENGINE_FIELDS = ['engine', 'engineAnalysis', 'enginePlaying', 'engineSente', 'engineGote'] as const

function dropUnknown(saved: Record<string, unknown>) {
  for (const [name, fallback] of Object.entries(DEFAULTS)) if (fallback !== null && typeof saved[name] !== typeof fallback) delete saved[name]
  if (!ENVIRONMENTS.some((environment) => environment === saved.environment)) delete saved.environment
  for (const name of ENGINE_FIELDS) if (!ENGINE_KINDS.some((kind) => kind === saved[name])) delete saved[name]
}

export function read(): Settings {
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
