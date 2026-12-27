import type { TFunction } from 'i18next'
import type { Course, JosekiMove, JosekiNode } from '@/utils/model'
import { moveText } from '@/utils/shogi'
import { anchorText } from './anchorText'
import { isFirstGame, readsNotation } from './notation'
import type { Entry } from './script'

type Here = {
  course: Course
  entry?: Entry
  node: JosekiNode
  last?: JosekiMove
  ply: number
  asked: boolean
  lastMove?: string | null
  prevSfen?: string | null
}

/** What the lesson says about the position on the board, before it is split into parts. */
export function textHere(t: TFunction, ja: boolean, { course, entry, node, last, ply, asked, lastMove, prevSfen }: Here) {
  if (entry?.anchor) return anchorText(ja, entry.anchor, ply)
  if (node.comment || node.commentEn) return ja ? node.comment : (node.commentEn ?? node.comment)
  if (asked && lastMove && prevSfen) {
    if (isFirstGame(course)) return ''
    return readsNotation(course) ? t('lesson.theyPlayed', { move: moveText(prevSfen, lastMove) }) : t('guide.theyMoved')
  }
  const note = last && (ja ? last.note : (last.noteEn ?? last.note))
  return note ?? (asked ? '' : t('guide.stepThrough'))
}
