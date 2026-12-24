import { getSettings, type EngineKind } from '@/appearance/settings'

export type UsiModule = {
  addMessageListener: (listener: (line: string) => void) => void
  postMessage: (command: string) => void
  terminate: () => void
  writeFile?: (path: string, bytes: Uint8Array, owned?: boolean) => void
}

export type PageEngine = Omit<UsiModule, 'writeFile'> & { FS?: { writeFile: (path: string, data: Uint8Array, options?: { canOwn: boolean }) => void } }

export type EngineFactory = () => Promise<PageEngine>

type Factories = {
  YaneuraOu_K_P?: EngineFactory
  YaneuraOu_HalfKP_noeval?: EngineFactory
  YaneuraOu_TsuyouraMini?: EngineFactory
  YaneuraOu_TsuyouraMicro?: EngineFactory
  YaneuraOu_HalfKP?: EngineFactory
  YaneuraOu_TanukiLi?: EngineFactory
  YaneuraOu_AobaNNUE?: EngineFactory
  Stockfish?: EngineFactory
}

declare global {
  interface Window extends Factories {}
}

export type EngineSpec = { script: string; factory: keyof Factories; options: () => string[]; files?: string[] }

export const ENGINES: Record<EngineKind, EngineSpec> = {
  yaneuraou: {
    script: `${import.meta.env.BASE_URL}engine/yaneuraou.k-p.js`,
    factory: 'YaneuraOu_K_P',
    options: () => ['USI_OwnBook value false', 'PvInterval value 0'],
  },
  nnue: {
    script: `${import.meta.env.BASE_URL}engine/yaneuraou.halfkp.noeval.js`,
    factory: 'YaneuraOu_HalfKP_noeval',
    options: () => ['USI_OwnBook value false', 'PvInterval value 0', 'EvalDir value .', 'EvalFile value nn.bin', `FV_SCALE value ${getSettings().fvScale}`],
  },
  fairy: { script: `${import.meta.env.BASE_URL}engine/fairy/stockfish.js`, factory: 'Stockfish', options: () => ['USI_Variant value shogi'] },
  'tsuyoura-mini': {
    script: `${import.meta.env.BASE_URL}engines/tsuyoura-mini/yaneuraou.js`,
    factory: 'YaneuraOu_TsuyouraMini',
    options: () => ['USI_OwnBook value false', 'PvInterval value 0', 'EvalDir value /', 'EvalFile value nn.bin', 'FV_SCALE value 24'],
    files: ['nn.bin', 'progress.bin'],
  },
  'tsuyoura-micro': {
    script: `${import.meta.env.BASE_URL}engines/tsuyoura-micro/yaneuraou.js`,
    factory: 'YaneuraOu_TsuyouraMicro',
    options: () => ['USI_OwnBook value false', 'PvInterval value 0', 'EvalDir value /', 'EvalFile value nn.bin', 'FV_SCALE value 24'],
    files: ['nn.bin', 'progress.bin'],
  },
  suisho5: {
    script: `${import.meta.env.BASE_URL}engines/halfkp/yaneuraou.js`,
    factory: 'YaneuraOu_HalfKP',
    options: () => ['USI_OwnBook value false', 'PvInterval value 0', 'EvalDir value /', 'FV_SCALE value 24'],
  },
  'tanuki-hao': {
    script: `${import.meta.env.BASE_URL}engines/halfkp/yaneuraou.js`,
    factory: 'YaneuraOu_HalfKP',
    options: () => ['USI_OwnBook value false', 'PvInterval value 0', 'EvalDir value /', 'FV_SCALE value 20'],
  },
  'tanuki-li': {
    script: `${import.meta.env.BASE_URL}engines/tanuki-li/yaneuraou.js`,
    factory: 'YaneuraOu_TanukiLi',
    options: () => ['USI_OwnBook value false', 'PvInterval value 0', 'EvalDir value /', 'FV_SCALE value 20'],
  },
  aobannue: {
    script: `${import.meta.env.BASE_URL}engines/aobannue/yaneuraou.js`,
    factory: 'YaneuraOu_AobaNNUE',
    options: () => ['USI_OwnBook value false', 'PvInterval value 0', 'EvalDir value /', 'FV_SCALE value 40'],
  },
}

export type EnginePurpose = 'analysis' | 'playing'

export function engineForPurpose(purpose: EnginePurpose = 'analysis'): EngineKind {
  const settings = getSettings()
  return (purpose === 'playing' ? settings.enginePlaying : settings.engineAnalysis) ?? settings.engine
}
