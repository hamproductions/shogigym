import type { Color, PieceType, Square } from 'tsshogi'
import type { MoveReview } from '@/utils/analysis'
import i18n from '@/utils/i18n'
import { moveText } from '@/utils/shogi'
import { captureOf, chanceOf, mateIn, tookOn } from './chance'
import { capturesOn, exchangeGain, passed, playMove, worth } from './exchange'
import { ideaOf, ideaText } from './ideas'
import { named, pieceWord } from './names'
import { SERIOUS, sceneOf, type Scene, type Values } from './scene'

const HARMFUL = ['fork', 'checkFork', 'promotion', 'breakthrough', 'attack', 'attackFree', 'winTrade', 'free', 'takeBack']
const SHOWN = 3

type Told = { key: string; values?: Values; square?: Square }

function leftBehind({ before, after, me, to }: Scene) {
  const early = passed(before)
  return after.board
    .listSquaresByColor(me)
    .filter((square) => !square.equals(to) && exchangeGain(after, square) >= SERIOUS && !(early && exchangeGain(early, square) >= SERIOUS))
    .sort((a, b) => exchangeGain(after, b) - exchangeGain(after, a))[0]
}

function lossesIn(scene: Scene, pv: string[]) {
  let position = scene.after
  let balance = scene.move.capturedPieceType ? worth(scene.move.capturedPieceType) : 0
  const lost: PieceType[] = []
  const count = (me: Color, usi: string | undefined, shown: boolean) => {
    const move = usi && position.createMoveByUSI(usi)
    if (!move || !position.isValidMove(move)) return
    if (move.capturedPieceType) balance += move.color === me ? worth(move.capturedPieceType) : -worth(move.capturedPieceType)
    if (move.capturedPieceType && move.color !== me && shown) lost.push(move.capturedPieceType)
    position = playMove(position, move)
  }
  for (let i = 0; i <= SHOWN; i++) count(scene.me, pv[i], i < SHOWN)
  return balance <= -SERIOUS ? lost : []
}

function told(sfen: string, usi: string, { best, reply }: MoveReview, answer: boolean): Told {
  const scene = sceneOf(sfen, usi)
  const better = moveText(sfen, best.move)
  if (!scene) return { key: answer ? 'better' : 'plain', values: { move: better } }
  const { after, to, loss } = scene
  const answered = (key: string, values: Values = {}): Told => ({ key: answer ? key : `${key}Quiet`, values: { ...values, move: better } })
  if (mateIn(best) > 0) return answered(mateIn(best) === 1 ? 'missedMateNow' : 'missedMate', { count: mateIn(best) })
  const theirs = reply && moveText(after.sfen, reply.move, usi)
  if (reply && mateIn(reply) > 0) return { key: mateIn(reply) === 1 ? 'allowsMateNow' : 'allowsMate', values: { move: theirs!, count: mateIn(reply) } }
  const taken = reply && captureOf(after.sfen, reply.move)
  if (taken && (taken.gain >= SERIOUS || (taken.target.equals(to) && loss >= SERIOUS)))
    return { key: 'taken', square: taken.target, values: { ...named(after, taken.target), move: theirs! } }
  if (loss >= SERIOUS) return { key: 'taken', square: to, values: { ...named(after, to), move: moveText(after.sfen, capturesOn(after, to)[0].usi, usi) } }
  const chance = chanceOf(sfen, [best])
  if (chance) return answered('missed', named(scene.before, chance.target))
  const left = leftBehind(scene)
  if (left) return { key: 'taken', square: left, values: { ...named(after, left), move: moveText(after.sfen, capturesOn(after, left)[0].usi, usi) } }
  const lost = reply ? lossesIn(scene, reply.pv) : []
  if (lost.length) return { key: 'loses', values: { pieces: lost.map(pieceWord).join(i18n.t('moveFacts.sep')), move: theirs! } }
  const idea = reply && ideaOf(after.sfen, reply.move, { approved: true, review: { after: reply.score } })
  if (idea && HARMFUL.includes(idea.kind)) return { key: 'allows', values: { move: theirs!, text: ideaText(idea).text } }
  return { key: answer ? 'better' : 'plain', values: { move: better } }
}

export const problemKind = (sfen: string, usi: string, review: MoveReview) => told(sfen, usi, review, true).key

export const isVague = (sfen: string, usi: string, review: MoveReview) => problemKind(sfen, usi, review) === 'better'

export function problemOf(sfen: string, usi: string, review: MoveReview, answer = false): string {
  const { key, values } = told(sfen, usi, review, answer)
  return i18n.t(`coachSays.problem.${key}`, values)
}

type Played = { sfen: string; usi: string; move: string }

/** The same sentence once the opponent has answered: what could be taken is gone now, or was left alone. */
export function problemSince({ sfen, usi }: Played, review: MoveReview, answer: Played, live = false): string | null {
  const { key, values, square } = told(sfen, usi, review, !live)
  const took = square && tookOn(answer.sfen, answer.usi, square)
  if (live && !took && !key.startsWith('missed') && review.reply?.move !== answer.usi) return null
  if (!square) return i18n.t(`coachSays.problem.${key}`, values)
  return i18n.t(`coachSays.problem.${took ? 'took' : 'spared'}`, took ? { ...values, move: answer.move } : values)
}
