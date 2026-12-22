import type { TFunction } from 'i18next'
import type { GameReviewFlow } from '@/app/modes/analyze/useReview'
import { LABELS } from '@/utils/analysis'
import { ideaText } from '@/utils/coach/ideas'
import type { Insight } from '@/utils/coach/insight'
import { moveText } from '@/utils/shogi'

type Strip = { text: string; action?: string; run?: () => void }
type StripInput = {
  insights: Insight[]
  flow: GameReviewFlow
  empty: boolean
  erred: boolean
  takeBack: () => void
  paste: () => void
  openPanel: () => void
  t: TFunction
}

export function coachStrip({ insights, flow, empty, erred, takeBack, paste, openPanel, t }: StripInput): Strip | null {
  if (empty) return { text: t('ideas.review.paste'), action: t('ideas.review.pasteButton'), run: paste }
  if (flow.moment)
    return {
      text: t('ideas.review.phoneAsk', { ply: flow.moment.ply, move: moveText(flow.moment.sfen, flow.moment.usi) }),
      action: t(flow.hidesAnswer ? 'ideas.review.panel' : 'ideas.coach.open'),
      run: openPanel,
    }
  const yours = insights.find((insight) => insight.yours)
  if (erred && yours?.review)
    return {
      text: t('ideas.coach.phoneMistake', { move: yours.move, label: LABELS[yours.review.label].text, text: yours.problem ?? '' }),
      action: t('ideas.coach.takeBack'),
      run: takeBack,
    }
  const [last] = insights
  if (!last?.idea) return null
  const open = { action: t('ideas.coach.open'), run: openPanel }
  if (!last.yours && last.next?.danger) return { text: t('ideas.coach.phoneThreat', { move: last.next.move, text: ideaText(last.next.idea).text }), ...open }
  const { name, text } = ideaText(last.idea)
  return { text: t('ideas.coach.phoneIdea', { move: last.move, name, text }), ...open }
}
