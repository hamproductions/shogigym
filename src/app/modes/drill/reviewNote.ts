import type { TFunction } from 'i18next'
import { triedLine } from '@/app/modes/lesson/tasks/feedback'
import type { Preview } from '@/app/types'
import { moveGloss } from '@/app/pieces'
import { explainMistake, type MoveReview } from '@/utils/analysis'
import { lessonText, mainBranch } from '@/utils/book'
import { isLessonAnswer } from '@/utils/lessonMoves'
import { isMate, moveText } from '@/utils/shogi'
import type { MoveItem } from './cards'
import { gameAnswer, replyPlan, replyText } from './gameAnswer'

const firstLine = (text?: string) => text?.split('\n').find((line) => line.trim())

export function answerNote(item: MoveItem, usi: string, lang: string, t: TFunction) {
  const { course, node } = item.sources?.get(usi) ?? item
  const answer = node.branches.find((branch) => branch.usi === usi && isLessonAnswer(branch))
  const next = answer?.child
  const note = firstLine(lessonText(answer?.note, answer?.noteEn, lang, course)) || firstLine(lessonText(next?.comment, next?.commentEn, lang, course))
  if (note) return note
  if (isMate(node.sfen, usi)) return t('cards.game.mate')
  const reply = mainBranch(next)
  if (!next || !reply || reply.slip) return
  const follow = mainBranch(reply.child)
  const bestPv = [usi, reply.usi]
  if (follow && isLessonAnswer(follow)) bestPv.push(follow.usi)
  const idea = gameAnswer({ sfen: node.sfen, bestPv }, usi)
  return [idea, t('cards.oneReply', { move: moveText(next.sfen, reply.usi) })].filter(Boolean).join(' ')
}

export function mistakeNote(item: MoveItem, preview: Preview, before: string, lang: string, t: TFunction, review?: MoveReview) {
  const { step, moves } = preview
  if (step < 1 || step > moves.length) return
  const branch = item.node.branches.find((move) => move.usi === moves[0] && move.kind === 'deviation')
  const reason = firstLine(triedLine(item.node, moves[0], lang, item.course)[step - 1])
  if (reason) return reason
  if (branch && step === moves.length) {
    const punishment = lessonText(branch.punishNote, branch.punishNoteEn, lang, item.course)
    if (punishment) return firstLine(punishment)
  }
  if (step === 1 && branch?.note) return firstLine(lessonText(branch.note, branch.noteEn, lang, item.course))
  if (!branch && review?.usi === moves[0]) {
    const usi = moves[step - 1]
    const reply = step % 2 === 0
    if (reply) {
      const taken = replyText(before, usi, t, step === 2 ? { sfen: item.node.sfen, usi: moves[0] } : undefined)
      if (taken) return taken
    }
    if (step === 1 || (step === 2 && usi === review.reply?.move)) {
      const [why] = explainMistake(item.node.sfen, moves[0], review.best, review.reply)
      if (why) return why
    }
    return (reply && replyPlan(before, usi, t)) || moveGloss(before, usi)
  }
  if (step % 2 === 0) return replyText(before, moves[step - 1], t)
}
