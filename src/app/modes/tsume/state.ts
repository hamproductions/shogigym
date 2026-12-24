import type { Miss, Problem, TsumeSource } from './problems'

export type TsumeLength = number | 'all'

export type TsumeState = {
  problem: Problem
  length: TsumeLength
  source: TsumeSource
  status: 'playing' | 'checking' | 'solved' | 'wrong' | 'shown'
  onBook: boolean
  good: number
  hint: number
  hintUsi?: string
  helped?: boolean
  missed?: boolean
  seen?: boolean
  returning?: boolean
  earned?: string
  lastDue?: boolean
  miss?: Miss
  reply?: string
  before?: { ply: number; onBook: boolean; good: number }
  playback?: number
  startedAt: number
  endedAt?: number
  recorded?: boolean
  pausedAt?: number
}

export const isDone = ({ status }: TsumeState) => status === 'solved' || status === 'shown'

export const isWatching = (state: TsumeState | null, cursor: number) => state?.status === 'shown' && state.playback === cursor

export const newState = (problem: Problem, length: TsumeLength, source: TsumeSource, returning: boolean): TsumeState => ({
  problem,
  length,
  source,
  status: 'playing',
  onBook: true,
  good: 0,
  hint: 0,
  returning,
  startedAt: Date.now(),
})

export const beforeMiss = ({ miss: _miss, reply: _reply, before, ...state }: TsumeState): TsumeState => ({
  ...state,
  status: 'playing',
  onBook: before?.onBook ?? state.onBook,
  good: before?.good ?? state.good,
})
