import type { Color } from 'tsshogi'
import { scoreWinRate, type MoveReview } from '@/utils/analysis'
import { bookForMove, bookMovesAt, inBook } from '@/utils/book'
import { playerMoves, weaknessOf, type GameLike, type Problem } from '@/utils/learning'
import { mistakeId, type Mistake } from '@/utils/mistakes'
import { hasLegalMove } from '@/utils/legalMoves'
import { applyUsi, colorSide, otherSide, positionOf, type Side } from '@/utils/shogi'

export type ReviewOf = (sfen: string, usi: string) => MoveReview | undefined
export type Moment = Problem
export type StoryKey = 'lostLead' | 'lostSlow' | 'stopped' | 'time' | 'wonBack' | 'wonLead' | 'held' | 'drawn' | 'level'
export type Story = { key: StoryKey; ply: number }
export type Outcome = 'won' | 'lost' | 'drawn' | null

export const SUSPECT = 0.07
const CANDIDATES = 6
const SPACING = 4
const SHORT_MATE = 3
const CLEAR = 1.3
const FAR = 0.4

const mateOf = (score: MoveReview['before']) => ('mate' in score ? score.mate : 0)

/** What a beginner can find and use counts more: a piece lost for nothing or a short mate, not a mate in seven. */
export function weightOf({ review, tag }: Pick<Moment, 'review' | 'tag'>) {
  const [missed, allowed] = [mateOf(review.before), -mateOf(review.after)]
  const mate = tag === 'missedMate' ? missed : allowed
  if (mate > 0) return review.loss * (mate <= SHORT_MATE ? CLEAR : FAR)
  return review.loss * (tag === 'hangs' ? CLEAR : 1)
}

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
    .sort((a, b) => weightOf(b) - weightOf(a))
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
  let known = out.find((chance) => chance !== undefined) ?? 0.5
  return Array.from(out, (chance: number | undefined) => (known = chance ?? known))
}

const steady = (line: number[]) => line.map((chance, i) => [line[i - 1] ?? chance, chance, line[i + 1] ?? chance].sort((a, b) => a - b)[1])

export function storyFrom(line: number[], result: Outcome): Story {
  if (result === 'drawn') return { key: 'drawn', ply: 0 }
  const smooth = steady(line)
  const last = smooth.at(-1) ?? 0.5
  const outcome = result ?? (last > 0.62 ? 'won' : last < 0.38 ? 'lost' : null)
  if (outcome === 'lost' && last > 0.62) return { key: 'stopped', ply: 0 }
  if (outcome === 'won' && last < 0.38) return { key: 'held', ply: 0 }
  if (!outcome || line.length < 2 || Math.abs(last - 0.5) < 0.12) return { key: 'level', ply: 0 }
  const gain = (ply: number) => (line[ply] - line[ply - 1]) * (outcome === 'won' ? 1 : -1)
  const held = smooth.findLastIndex((chance) => (outcome === 'won' ? chance <= 0.6 : chance >= 0.4))
  const near = [held - 1, held, held + 1, held + 2].filter((ply) => ply >= 1 && ply < line.length)
  const ply = (near.length ? near : line.map((_, i) => i).slice(1)).reduce((best, at) => (gain(at) > gain(best) ? at : best))
  if (outcome === 'won') return { key: Math.min(...smooth) <= 0.3 ? 'wonBack' : 'wonLead', ply }
  return { key: Math.max(...smooth) >= 0.7 ? 'lostLead' : 'lostSlow', ply }
}

type Played = GameLike & { detectionResult?: { winner?: Color; drawn?: boolean } }

function outcomeOf(game: Played, last: string, side: Side): Outcome {
  const { color } = positionOf(last)
  const { winner, drawn } = game.detectionResult ?? {}
  if (drawn) return 'drawn'
  if (winner !== undefined) return colorSide(winner) === side ? 'won' : 'lost'
  if (hasLegalMove(positionOf(last))) return null
  return colorSide(color) === side ? 'lost' : 'won'
}

type Ended = { result?: Outcome; timedOut?: boolean }

export function storyOf(game: Played, side: Side, reviewOf: ReviewOf, { result, timedOut }: Ended): Story & { theirs: boolean } {
  const sfens = linePositions(game)
  const story = storyFrom(chances(sfens, game.moves, side, reviewOf), result ?? outcomeOf(game, sfens.at(-1)!, side))
  const before = story.ply && sfens[story.ply - 1]
  if (story.key === 'stopped' && timedOut) story.key = 'time'
  return { ...story, theirs: !!before && colorSide(positionOf(before).color) === otherSide(side) }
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

export function practiceItems(problems: Moment[]): Mistake[] {
  return problems.map(({ ply, sfen, usi, review }) => ({
    id: mistakeId({ sfen, played: usi }),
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
