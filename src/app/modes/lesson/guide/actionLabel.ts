import type { TFunction } from 'i18next'
import { moveText } from '@/utils/shogi'
import type { Entry } from './script'

type Action = {
  toQuestion: boolean
  readingComplete: boolean
  next?: Entry
  here?: Entry
  course: string
  advance: number
  stepMove?: string
  theirTurn: boolean
  sfen: string
  notation: boolean
  nextTopic: boolean
}

export function actionLabel(
  t: TFunction,
  { toQuestion, readingComplete, next, here, course, advance, stepMove, theirTurn, sfen, notation, nextTopic }: Action,
) {
  if (toQuestion) return t('guide.question')
  if (!readingComplete) return t('guide.readOn')
  if (!next) return t(nextTopic ? 'guide.nextLesson' : 'guide.contents')
  if (next.course !== course) return t('guide.nextChapter')
  if (next.anchor) {
    if (!next.path.length) return t('guide.toComparison')
    return t(next.anchor === 'branch' ? 'guide.toBranch' : 'guide.toMain', { ply: next.path.length })
  }
  if (next.variation && !here?.variation) return advance > 1 ? t('guide.otherLineMoves', { count: advance }) : t('guide.otherLine')
  if (advance > 1) return t('guide.advance', { count: advance })
  if (advance === 1 && stepMove && !notation) return t(theirTurn ? 'guide.seeTheirMove' : 'guide.playArrow')
  if (advance === 1 && stepMove) return t(theirTurn ? 'guide.seeReply' : 'guide.play', { move: moveText(sfen, stepMove) })
  return t(next.variation ? 'guide.backToBranch' : 'guide.backToMain')
}
