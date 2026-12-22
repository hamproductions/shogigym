import { explainMistake, type MoveReview } from '@/utils/analysis'
import i18n from '@/utils/i18n'
import type { Weakness } from '@/utils/learning'
import { applyUsi, moveText } from '@/utils/shogi'
import { ideaOf, ideaText } from './ideas'

const opening = (key: string) => i18n.t(key, { move: '\u0000', line: '\u0000', what: '\u0000' }).split('\u0000')[0]

export function problemOf(sfen: string, usi: string, review: MoveReview, weakness: Weakness): string {
  const vague = ['moveFacts.strongestReply', 'moveFacts.bestWins'].map(opening).filter(Boolean)
  const reason = explainMistake(sfen, usi, review.best, review.reply).find((text) => !vague.some((start) => text.startsWith(start)))
  if (reason) return reason
  const after = review.reply && applyUsi(sfen, usi)
  const idea = after && ideaOf(after, review.reply!.move, { review: { after: review.reply!.score } })
  if (!after || !idea) return i18n.t(`report.weak.${weakness}.what`)
  return i18n.t('ideas.coach.allows', { move: moveText(after, review.reply!.move, usi), text: ideaText(idea).text })
}
