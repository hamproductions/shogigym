import type { PieceType, Square } from 'tsshogi'
import { scoreWinRate } from '@/utils/analysis'
import type { Candidate } from '@/utils/engine'
import { positionOf } from '@/utils/shogi'
import { capturesOn } from './exchange'
import { SERIOUS, SURE_MATE, sceneOf } from './scene'

export type Capture = { usi: string; target: Square; piece: PieceType; from: Square; by: PieceType; gain: number; free: boolean }

const AS_GOOD = 0.05

export function captureOf(sfen: string, usi: string): Capture | null {
  const scene = sceneOf(sfen, usi)
  if (!scene?.from || !scene.move.capturedPieceType) return null
  const { move, from, to, after, loss } = scene
  return { usi, target: to, piece: scene.move.capturedPieceType, from, by: move.pieceType, gain: -loss, free: !capturesOn(after, to).length }
}

export const tookOn = (sfen: string, usi: string, target: Square) =>
  usi.slice(2, 4) === target.usi && !!positionOf(sfen).createMoveByUSI(usi)?.capturedPieceType

export const mateIn = (candidate: Candidate | null | undefined) =>
  candidate && 'mate' in candidate.score && candidate.score.mate <= SURE_MATE ? candidate.score.mate : 0

export function chanceOf(sfen: string, candidates: Candidate[]): Capture | null {
  const [best] = candidates
  if (!best || mateIn(best) < 0) return null
  for (const candidate of candidates) {
    if (scoreWinRate(best.score) - scoreWinRate(candidate.score) > AS_GOOD) continue
    const capture = captureOf(sfen, candidate.move)
    if (capture && capture.gain >= SERIOUS) return capture
  }
  return null
}
