import { PieceType, Square, type Position } from 'tsshogi'
import type { Candidate } from '@/utils/engine'
import i18n from '@/utils/i18n'
import { isBad } from '@/utils/mistake'
import { legalMoves } from '@/utils/opponentMove'
import { positionOf } from '@/utils/shogi'
import { chanceOf, mateIn, tookOn, type Capture } from './chance'
import { harmText } from './danger'
import { ideaText } from './ideas'
import type { Insight } from './insight'
import { named } from './names'
import { problemSince } from './problem'
import { sceneOf } from './scene'
import { topicOf } from './topics'

export type Tone = 'take' | 'danger' | 'look'
export type Mark = { usi: string; tone: Tone }
export type MessageKind = 'reading' | 'check' | 'mate' | 'chance' | 'danger' | 'mistake' | 'idea'
export type CoachMessage = {
  kind: MessageKind
  idea?: string
  title: string
  text: string
  why?: string
  marks: Mark[]
  arrow?: string
  chance?: Capture
  /** The move the hint leads to, when it is not simply the best one. */
  shows?: Candidate
  topic: string | null
  insight: Insight
}

type Scene = { sfen: string; insights: Insight[]; candidates: Candidate[] | null; asks: boolean }

const NEAR_MATE = 5
const say = (key: string, values = {}) => i18n.t(`coachSays.${key}`, values)

function checkMessage(position: Position, insight: Insight): CoachMessage {
  const king = position.board.findKing(position.color)!
  const checkers = position.listAttackers(king).filter((square) => position.board.at(square)!.color !== position.color)
  const answers = legalMoves(position)
  const takes = (to: Square) => checkers.some((square) => square.equals(to))
  const ways = [
    answers.some((move) => move.pieceType === PieceType.KING) && 'run',
    answers.some((move) => takes(move.to)) && 'take',
    answers.some((move) => move.pieceType !== PieceType.KING && !takes(move.to)) && 'block',
  ].flatMap((way) => (way ? say(`ways.${way}`) : []))
  return {
    kind: 'check',
    title: say('title.check'),
    text: say('check', { ...named(position, checkers[0]), ways: ways.join(say('or')) }),
    marks: checkers.map((square) => ({ usi: square.usi, tone: 'danger' })),
    topic: 'endgame-defense',
    insight,
  }
}

function chanceMessage(position: Position, chance: Capture, insight: Insight, asks: boolean, shows?: Candidate): CoachMessage {
  const attacking = !!insight.next?.danger && insight.next.usi.slice(0, 2) === chance.target.usi
  const key = !asks ? 'seen' : tookOn(insight.sfen, insight.usi, chance.target) ? 'back' : attacking ? 'attacker' : chance.free ? 'free' : 'trade'
  return {
    kind: 'chance',
    title: say('title.chance'),
    text: say(`chance.${key}`, named(position, chance.target)),
    marks: [{ usi: chance.target.usi, tone: 'take' }],
    chance,
    shows,
    topic: 'basics-value',
    insight,
  }
}

/** A mate that starts with a check is easier to find, so it goes before a quiet one. */
function mateMessage(sfen: string, candidates: Candidate[], insight: Insight): CoachMessage | null {
  const near = candidates.filter((candidate) => mateIn(candidate) > 0 && mateIn(candidate) <= NEAR_MATE)
  const checking = near.find(({ move }) => sceneOf(sfen, move)?.after.checked)
  const shows = checking ?? near[0]
  if (!shows) return null
  const count = mateIn(shows)
  return {
    kind: 'mate',
    title: say('title.chance'),
    text: say(!checking ? 'mateQuiet' : count === 1 ? 'mateNow' : 'mate', { count }),
    marks: [],
    shows,
    topic: 'endgame-mate1',
    insight,
  }
}

function turnMessage({ sfen, insights: [last], candidates, asks }: Scene): CoachMessage | null {
  const position = positionOf(sfen)
  if (position.checked) return legalMoves(position).length ? checkMessage(position, last) : null
  const mate = asks && mateMessage(sfen, candidates ?? [], last)
  if (mate) return mate
  const chance = candidates && chanceOf(sfen, candidates)
  if (chance)
    return chanceMessage(
      position,
      chance,
      last,
      asks,
      candidates.find(({ move }) => move === chance.usi),
    )
  const harm = last.next?.harm
  if (!harm) return null
  return {
    kind: 'danger',
    title: say('title.danger'),
    text: harmText(harm, !asks),
    why: asks && harm.kind === 'take' ? say('save') : undefined,
    marks: [{ usi: harm.square, tone: 'danger' }],
    arrow: last.next!.usi,
    topic: topicOf(last.next!.idea),
    insight: last,
  }
}

export function ideaMessage(insight: Insight): CoachMessage | null {
  if (!insight.idea) return null
  const { name, text, why } = ideaText(insight.idea)
  return { kind: 'idea', idea: insight.idea.kind, title: name, text, why, marks: [], topic: topicOf(insight.idea), insight }
}

export function messageOf(scene: Scene): CoachMessage | null {
  const [last] = scene.insights
  if (!last) return null
  const turn = last.yours ? null : turnMessage(scene)
  if (turn) return turn
  const yours = scene.insights.find((insight) => insight.yours)
  if (yours?.problem && yours.review && isBad(yours.review.label))
    return {
      kind: 'mistake',
      title: yours.move,
      text: last.yours ? yours.problem : problemSince(yours, yours.review, last),
      marks: [],
      topic: null,
      insight: yours,
    }
  if (!last.yours && (!scene.candidates || !last.read))
    return { kind: 'reading', title: last.move, text: say('reading'), marks: [], topic: null, insight: last }
  return ideaMessage(last)
}

export const cardText = ({ kind, insight, text }: CoachMessage) => (kind === 'idea' && insight.note) || text

export function stripText({ kind, insight, title, text }: CoachMessage) {
  if (kind === 'idea') return i18n.t('ideas.coach.phoneIdea', { move: insight.move, text })
  if (kind === 'mistake' || kind === 'reading') return say('about', { move: title, text })
  return text
}
