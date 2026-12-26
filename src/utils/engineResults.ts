import { InitialPositionSFEN } from 'tsshogi'
import type { EngineKind } from '@/appearance/settings'
import { START_ANALYSIS, START_ANALYSIS_MS } from '@/data/startAnalysis'

export type Score = { cp: number } | { mate: number }
export type Candidate = {
  multipv: number
  move: string
  score: Score
  pv: string[]
  depth: number
}

export type Analysis = {
  bestmove: string
  candidates: Candidate[]
}

export function parseInfo(line: string, exactScores = false): Candidate | null {
  const tokens = line.split(' ')
  if (tokens[0] !== 'info' || !tokens.includes('pv')) return null
  if (exactScores && (tokens.includes('lowerbound') || tokens.includes('upperbound'))) return null
  const at = (key: string) => tokens[tokens.indexOf(key) + 1]
  const kind = at('score')
  const value = Number(tokens[tokens.indexOf('score') + 2])
  const pv = tokens.slice(tokens.indexOf('pv') + 1)
  return {
    multipv: tokens.includes('multipv') ? Number(at('multipv')) : 1,
    move: pv[0],
    score: kind === 'mate' ? { mate: value } : { cp: value },
    pv,
    depth: Number(at('depth')),
  }
}

export function finishedSearch({ candidates, bestmove }: Analysis, depth: number, spent: number, movetime: number) {
  const first = candidates[0]
  return !!first && first.move === bestmove && spent > 0 && spent < movetime && (first.depth >= depth || 'mate' in first.score)
}

export function scoreToCp(score: Score): number {
  return 'cp' in score ? score.cp : score.mate > 0 ? 30000 : -30000
}

export function formatScore(score: Score): string {
  if ('mate' in score) return score.mate > 0 ? `Mate in ${score.mate}` : `Mated in ${-score.mate}`
  return `${score.cp > 0 ? '+' : ''}${score.cp}`
}

type Known = { multipv: number; movetime: number; analysis: Analysis }

const cache = new Map<string, Known[]>()
export const forgetResults = () => cache.clear()

export const knownDepth = (key: string, multipv: number) => cache.get(key)?.find((entry) => entry.multipv >= multipv)?.analysis.candidates[0].depth ?? 0

export const enough = (entry: { multipv: number; movetime: number }, multipv: number, movetime: number) =>
  entry.multipv >= multipv && entry.movetime >= movetime

const firstLines = ({ bestmove, candidates }: Analysis, multipv: number): Analysis => ({ bestmove, candidates: candidates.slice(0, multipv) })

export function recall(key: string, multipv: number, movetime: number) {
  const known = cache.get(key)?.find((entry) => enough(entry, multipv, movetime))?.analysis
  return known && firstLines(known, multipv)
}

export const judgedAtStart = (kind: EngineKind, usiPosition: string, multipv: number, movetime: number) =>
  kind === 'tsuyoura-micro' &&
  usiPosition === `position sfen ${InitialPositionSFEN.STANDARD}` &&
  enough({ multipv: START_ANALYSIS.candidates.length, movetime: START_ANALYSIS_MS }, multipv, movetime)
    ? firstLines(START_ANALYSIS, multipv)
    : undefined

export function remember(key: string, multipv: number, movetime: number, analysis: Analysis) {
  if (!analysis.candidates.length || recall(key, multipv, movetime)) return
  const others = (cache.get(key) ?? []).filter((entry) => !enough({ multipv, movetime }, entry.multipv, entry.movetime))
  cache.delete(key)
  cache.set(
    key,
    [...others, { multipv, movetime, analysis }].sort((a, b) => b.movetime - a.movetime),
  )
  if (cache.size > 400) cache.delete(cache.keys().next().value!)
}
