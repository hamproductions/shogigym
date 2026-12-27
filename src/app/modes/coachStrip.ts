import type { TFunction } from 'i18next'
import type { Coach } from '@/app/hooks/useCoach'
import type { GameReviewFlow } from '@/app/modes/analyze/useReview'
import { stripText } from '@/utils/coach/message'
import { moveText } from '@/utils/shogi'

type Strip = { text: string; action?: string; run?: () => void; linked?: boolean }
type StripInput = {
  coach: Coach
  flow: GameReviewFlow
  empty: boolean
  paste: () => void
  openPanel: () => void
  t: TFunction
}

export function coachStrip({ coach, flow, empty, paste, openPanel, t }: StripInput): Strip | null {
  if (empty) return { text: t('ideas.review.paste'), action: t('ideas.review.pasteButton'), run: paste }
  if (flow.moment)
    return {
      text: t(flow.mine ? 'ideas.review.phoneAsk' : 'myGames.look.phoneAsk', { ply: flow.moment.ply, move: moveText(flow.moment.sfen, flow.moment.usi) }),
      action: t(flow.hidesAnswer ? 'ideas.review.panel' : 'ideas.coach.open'),
      run: openPanel,
    }
  if (flow.good) return { text: t(flow.mine ? 'myGames.good.title' : 'myGames.look.good'), action: t('ideas.coach.open'), run: openPanel }
  if (flow.lesson) return { text: t('myGames.lesson.strip', { rule: t(`myGames.rule.${flow.lesson.rule}`) }), action: t('ideas.coach.open'), run: openPanel }
  const { message, question, hint, nextHint, takeBack } = coach
  if (hint) return nextHint ? { text: hint.text, action: t('ideas.coach.hintMove'), run: nextHint } : { text: hint.text, run: openPanel }
  if (question) return nextHint ? { text: question, linked: true, action: t('ideas.coach.hint'), run: nextHint } : { text: question, linked: true }
  if (!message) return null
  const text = stripText(message)
  if (message.kind === 'reading') return { text }
  if (message.kind === 'mistake' && takeBack) return { text, linked: message.linked, action: t('ideas.coach.takeBack'), run: takeBack }
  if (nextHint && message.kind !== 'idea') return { text, linked: message.linked, action: t('ideas.coach.hint'), run: nextHint }
  return { text, linked: message.linked, action: t('ideas.coach.open'), run: openPanel }
}
