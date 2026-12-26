import type { TFunction } from 'i18next'
import { triedLine } from '@/app/modes/lesson/tasks/feedback'
import type { Preview } from '@/app/types'
import { lessonText, mainBranch } from '@/utils/book'
import { isLessonAnswer } from '@/utils/lessonMoves'
import { isMate, moveText } from '@/utils/shogi'
import type { MoveItem } from './cards'
import { replyText } from './gameAnswer'

const firstLine = (text?: string) => text?.split('\n').find((line) => line.trim())

export function answerNote(item: MoveItem, usi: string, lang: string, t: TFunction) {
  const { course, node } = item.sources?.get(usi) ?? item
  const answer = node.branches.find((branch) => branch.usi === usi && isLessonAnswer(branch))
  const next = answer?.child
  const note = firstLine(lessonText(answer?.note, answer?.noteEn, lang, course)) || firstLine(lessonText(next?.comment, next?.commentEn, lang, course))
  if (note) return note
  if (isMate(node.sfen, usi)) return t('cards.game.mate')
  const reply = mainBranch(next)
  if (next && reply && !reply.slip) return t('cards.oneReply', { move: moveText(next.sfen, reply.usi) })
}

export function mistakeNote(item: MoveItem, preview: Preview, before: string, lang: string, t: TFunction) {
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
  if (step % 2 === 0) return replyText(before, moves[step - 1], t)
}
