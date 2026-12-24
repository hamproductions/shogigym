import { givesAway, type MoveReview } from '@/utils/analysis'
import { bookAtPly } from '@/utils/book'
import type { Candidate } from '@/utils/engine'
import { formationTagsAt, type DetectionPreset } from '@/utils/formationTags'
import { weaknessOf, type Weakness } from '@/utils/learning'
import { isWeak } from '@/utils/mistake'
import { colorSide, moveText, positionOf, type Side } from '@/utils/shogi'
import { nextOf, type Next } from './danger'
import { ideaOf, type Idea } from './ideas'
import { isVague, problemOf } from './problem'
import { fixFor, topicOf } from './topics'

export type Insight = {
  ply: number
  sfen: string
  usi: string
  side: Side
  yours: boolean
  move: string
  review: MoveReview | null
  weakness: Weakness | null
  idea: Idea | null
  note: string | null
  next: Next | null
  read: boolean
  problem: string | null
  vague: boolean
  better: { move: string; idea: Idea | null; line: string[] } | null
}

type Line = { sfens: string[]; moves: string[]; preset?: DetectionPreset }
type Known = { review: MoveReview | null; candidate?: Candidate | null }

function noteAt({ sfens, moves }: Line, ply: number) {
  const branch = bookAtPly(sfens, moves, ply)?.branch
  return (branch?.kind === 'deviation' && branch.punishNote) || branch?.note || null
}

export function insightAt({ sfens, moves, preset }: Line, ply: number, userSide: Side, { review, candidate }: Known): Insight | null {
  const [sfen, usi] = [sfens[ply - 1], moves[ply - 1]]
  if (!sfen || !usi || !sfens[ply]) return null
  const side = colorSide(positionOf(sfen).color)
  const tags = formationTagsAt(sfens, moves, ply, preset)[side === 'sente' ? 0 : 1].filter((tag) => tag.ply === ply && (tag.detectedPly ?? tag.ply) === ply)
  const weak = !!review && isWeak(review.label) && review.best.move !== usi
  const weakness = weak ? weaknessOf({ ply, ...review }) : null
  return {
    ply,
    sfen,
    usi,
    side,
    yours: side === userSide,
    move: moveText(sfen, usi, moves[ply - 2]),
    review,
    weakness,
    idea: ideaOf(sfen, usi, {
      review,
      approved: !review || review.label === 'book' || !givesAway(sfen, review),
      previous: ply > 1 && positionOf(sfens[ply - 2]).createMoveByUSI(moves[ply - 2])?.capturedPieceType ? moves[ply - 2] : undefined,
      tags,
    }),
    note: noteAt({ sfens, moves }, ply),
    next: candidate === undefined ? null : nextOf(sfens[ply], candidate),
    read: candidate !== undefined,
    problem: weakness && problemOf(sfen, usi, review!, true),
    vague: weak && isVague(sfen, usi, review!),
    better: weak
      ? {
          move: moveText(sfen, review!.best.move, moves[ply - 2]),
          idea: ideaOf(sfen, review!.best.move, { approved: true, review: { after: review!.best.score } }),
          line: review!.best.pv,
        }
      : null,
  }
}

export type LessonPick = { id: string; fix: boolean }

export function lessonFor(insights: Insight[]): LessonPick | null {
  const yours = insights.find((insight) => insight.yours)
  const fix = yours?.weakness && fixFor(yours.weakness, yours.better?.idea)
  if (fix) return { id: fix, fix: true }
  const threat = insights.find((insight) => !insight.yours && insight.next?.danger)
  const id = topicOf(threat?.next?.idea) ?? insights.map((insight) => topicOf(insight.idea)).find(Boolean)
  return id ? { id, fix: false } : null
}
