import type { Color } from 'tsshogi'
import { scoreWinRate, type MoveReview } from '@/utils/analysis'
import { bookForMove, bookMovesAt, inBook } from '@/utils/book'
import { playerMoves, weaknessOf, type GameLike, type Problem } from '@/utils/learning'
import type { Mistake } from '@/utils/mistakes'
import { applyUsi, colorSide, positionOf, type Side } from '@/utils/shogi'

export type ReviewOf = (sfen: string, usi: string) => MoveReview | undefined
export type Moment = Problem
export type Story = { key: 'lostLead' | 'lostSlow' | 'wonBack' | 'wonLead' | 'level'; ply: number }

export const SUSPECT = 0.07
const CANDIDATES = 6
const SPACING = 4

export function linePositions(game: GameLike) {
  const sfens = [game.start]
  for (const usi of game.moves) {
    const next = applyUsi(sfens.at(-1)!, usi)
    if (!next) break
    sfens.push(next)
  }
  return sfens
}

export function suspects(game: GameLike, side: Side, reviewOf: ReviewOf): Moment[] {
  return playerMoves(game, side)
    .flatMap((move) => {
      const review = reviewOf(move.sfen, move.usi)
      if (!review || review.loss < SUSPECT || review.best.move === move.usi || scoreWinRate(review.before) < 0.12) return []
      return [{ ...move, review, tag: weaknessOf({ ply: move.ply, ...review }) }]
    })
    .sort((a, b) => b.review.loss - a.review.loss)
}

export function keyMoments(game: GameLike, side: Side, reviewOf: ReviewOf, limit = 3): Moment[] {
  const picked: Moment[] = []
  for (const moment of suspects(game, side, reviewOf)) {
    if (picked.length === limit) break
    if (picked.every((other) => Math.abs(other.ply - moment.ply) > SPACING)) picked.push(moment)
  }
  return picked.sort((a, b) => a.ply - b.ply)
}

export function reviewReady(game: GameLike, side: Side, known: ReviewOf, deep: ReviewOf) {
  if (playerMoves(game, side).some((move) => !known(move.sfen, move.usi))) return false
  return suspects(game, side, known)
    .slice(0, CANDIDATES)
    .every((move) => deep(move.sfen, move.usi))
}

function chances(sfens: string[], moves: string[], side: Side, reviewOf: ReviewOf) {
  const out: number[] = []
  moves.forEach((usi, i) => {
    const review = sfens[i] && reviewOf(sfens[i], usi)
    if (!review) return
    const own = colorSide(positionOf(sfens[i]).color) === side
    const [before, after] = [scoreWinRate(review.before), scoreWinRate(review.after)]
    out[i] ??= own ? before : 1 - before
    out[i + 1] = own ? after : 1 - after
  })
  return out
}

const steady = (line: number[]) => line.map((chance, i) => [line[i - 1] ?? chance, chance, line[i + 1] ?? chance].sort((a, b) => a - b)[1])

export function storyFrom(line: number[], result: 'won' | 'lost' | null): Story {
  const smooth = steady(line)
  const last = smooth.at(-1) ?? 0.5
  const outcome = result ?? (last > 0.62 ? 'won' : last < 0.38 ? 'lost' : null)
  if (!outcome || line.length < 2 || Math.abs(last - 0.5) < 0.12) return { key: 'level', ply: 0 }
  const gain = (ply: number) => (line[ply] - line[ply - 1]) * (outcome === 'won' ? 1 : -1)
  const held = smooth.findLastIndex((chance) => (outcome === 'won' ? chance <= 0.6 : chance >= 0.4))
  const near = [held - 1, held, held + 1, held + 2].filter((ply) => ply >= 1 && ply < line.length)
  const ply = (near.length ? near : line.map((_, i) => i).slice(1)).reduce((best, at) => (gain(at) > gain(best) ? at : best))
  if (outcome === 'won') return { key: Math.min(...smooth) <= 0.3 ? 'wonBack' : 'wonLead', ply }
  return { key: Math.max(...smooth) >= 0.7 ? 'lostLead' : 'lostSlow', ply }
}

export function storyOf(game: GameLike & { detectionResult?: { winner?: Color } }, side: Side, reviewOf: ReviewOf): Story {
  const winner = game.detectionResult?.winner
  const line = chances(linePositions(game), game.moves, side, reviewOf)
  return storyFrom(line, winner === undefined ? null : colorSide(winner) === side ? 'won' : 'lost')
}

export function leftBookAt(sfens: string[], moves: string[], side: Side) {
  for (let i = 0; i < Math.min(moves.length, 40); i++) {
    if (inBook(sfens[i], moves[i])) continue
    if (i < 4 || colorSide(positionOf(sfens[i]).color) !== side) return null
    const [lesson] = bookMovesAt(sfens[i], null)
    const hit = lesson && bookForMove(sfens[i], lesson.usi, null, null)
    return hit ? { ply: i + 1, sfen: sfens[i], usi: lesson.usi, course: hit.course } : null
  }
  return null
}

export function practiceItems(game: GameLike, problems: Moment[]): Mistake[] {
  const id = [game.start, ...game.moves]
    .join(' ')
    .split('')
    .reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) | 0, 7)
    .toString(36)
  return problems.map(({ ply, sfen, usi, review }) => ({
    id: `${id}-${ply}`,
    sfen,
    played: usi,
    best: review.best.move,
    bestPv: review.best.pv,
    label: review.label,
    reasons: review.reasons,
    game: '',
    ply,
  }))
}
