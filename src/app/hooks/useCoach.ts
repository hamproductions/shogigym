import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Analysis } from '@/utils/engine'
import { exchangeText, type ExchangeLesson } from '@/utils/coach/exchangeLesson'
import { hintSteps, type HintStep } from '@/utils/coach/hint'
import type { Insight } from '@/utils/coach/insight'
import { messageOf, type CoachMessage } from '@/utils/coach/message'
import type { BoardSession } from './useBoardSession'

type CoachInput = {
  insights: Insight[]
  analysis: Analysis | null
  reads: boolean
  live: boolean
  exchange: ExchangeLesson | null
  retry: ExchangeLesson | null
  replaying: boolean
  erred: boolean
  takeBack: () => void
  over: boolean
  spoilerFree: boolean
}

export type Coach = {
  message: CoachMessage | null
  question?: string
  hint: HintStep | null
  hintStep: number
  nextHint?: () => void
  takeBack?: () => void
}

export function useCoach(
  session: BoardSession,
  { insights, analysis, reads, live, exchange, retry, replaying, erred, takeBack, over, spoilerFree }: CoachInput,
): Coach {
  const { mode, sfen, atEnd, userTurn, gameOver, visualMoving, preview } = session
  const { i18n, t } = useTranslation()
  const [asked, setAsked] = useState({ sfen: '', step: 0 })
  if (asked.step && (asked.sfen !== sfen || !session.assist || spoilerFree)) setAsked({ sfen: '', step: 0 })
  const candidates = analysis?.candidates ?? (reads && !gameOver ? null : [])
  const advice = useMemo(
    () => (spoilerFree ? null : messageOf({ sfen, insights, candidates, asks: mode !== 'view' && !over, live, exchange })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sfen, insights, analysis, reads, gameOver, mode, over, spoilerFree, live, exchange, i18n.language],
  )
  const harm = advice?.kind === 'danger' ? advice.insight.next?.harm?.kind : undefined
  const urgent = advice?.kind === 'check' || advice?.kind === 'mate' || harm === 'mate' || harm === 'mating'
  const exchangeQuestion = retry && !spoilerFree && !urgent ? exchangeText(retry, true) : undefined
  const question = replaying && session.assist && !spoilerFree ? t('finish.turn.question') : exchangeQuestion
  const message = question ? null : advice
  const best = candidates?.[0]
  const open = !!best && userTurn && !gameOver && !over && !preview && !visualMoving && !spoilerFree
  const wanted = open && ((mode === 'spar' && atEnd) || (mode === 'analyze' && (message?.kind === 'chance' || message?.kind === 'mate')))
  const hintStep = wanted && asked.sfen === sfen ? asked.step : 0
  const steps = useMemo(
    () => (hintStep && best ? hintSteps(sfen, best, message) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [hintStep, sfen, best?.move, message, i18n.language],
  )
  return {
    message,
    question,
    hint: steps[hintStep - 1] ?? null,
    hintStep,
    nextHint: wanted && hintStep < 2 ? () => setAsked({ sfen, step: hintStep + 1 }) : undefined,
    takeBack: erred ? takeBack : undefined,
  }
}
