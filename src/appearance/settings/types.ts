import type { Theme } from '@/utils/theme'
import type { PieceSet } from '../pieceSets'
import { ROOMS } from '../rooms'

export type PieceStyle = 'two' | 'one'
export type PieceGuide = 'none' | 'movement' | 'dots' | 'lines'
export type MoveHelp = 'new' | 'on' | 'never'
export type PieceColor = 'natural' | 'light' | 'dark' | 'mahogany'
export type PieceFont = 'mincho' | 'kaisho' | 'gyosho' | 'antique'
export type PieceFinish = 'insatsu' | 'oshi' | 'molded' | 'kaki' | 'hori' | 'fukabori' | 'horiume' | 'moriage'
export type PieceMaterial = 'satsuma' | 'mikura' | 'sham' | 'tsubaki' | 'maki' | 'maple' | 'plastic' | 'glass' | 'frostedGlass'
export type PieceGrain = 'itame' | 'masame' | 'root' | 'tiger' | 'lightning'
export const ENVIRONMENTS = ['battlefield', ...ROOMS, 'flat', 'diagram', 'broadcast'] as const
export type Environment = (typeof ENVIRONMENTS)[number]
export type BoardStyle = 'kaya' | 'shin-kaya' | 'dark' | 'sunfish-light' | 'sunfish-warm' | 'sunfish-resin' | 'sunfish-dark'
export type TimeControl = 'none' | '10s' | '3m' | '10m' | '10m30s' | '30m60s' | '5m5s'
export const AI_STRENGTHS = ['first', 'novice', 'learner', 'beginner', 'club', 'strong', 'max'] as const
export type AiStrength = (typeof AI_STRENGTHS)[number]
export type SparCoach = 'live' | 'after'
export type Lang = 'en' | 'ja'
export const ENGINE_KINDS = ['yaneuraou', 'nnue', 'fairy', 'tsuyoura-mini', 'tsuyoura-micro', 'suisho5', 'tanuki-hao', 'tanuki-li', 'aobannue'] as const
export type EngineKind = (typeof ENGINE_KINDS)[number]

export type Settings = {
  sound: boolean
  voice: boolean
  readMoves: boolean
  volume: number
  roomSound: boolean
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
