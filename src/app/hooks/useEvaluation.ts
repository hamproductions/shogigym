import { startTransition, useCallback, useEffect, useState } from 'react'
import { useRouteParams } from './useRouteParams'
import { MODE_SLUG } from './useRouteMode'
import { scoreWinRate, usiPosition } from '@/utils/analysis'
import { analyze, engineSupported, getEngine, scoreToCp, useEngineStatus, type Analysis, type Score } from '@/utils/engine'
import { strip } from '@/utils/book'
import { toSente } from '@/utils/notation'
import { allEvals, rememberEval } from '@/app/memory'
import { useSettings } from '@/appearance/settings'
import type { Tab } from '@/app/types'
import type { BoardSession } from './useBoardSession'

type Evals = Record<string, number>
type Found = { sfen: string; analysis?: Analysis; score?: Score; error: string | null; final?: boolean }

const QUICK_MS = 300
const VISIBLE_CHANGE = 0.01

const settled = new Map<string, Analysis>()

function useAnalysis(sfen: string, enabled: boolean, multipv: number, movetime: number, onScore: (score: Score) => void) {
  const { epoch } = useEngineStatus()
  const [found, setFound] = useState<Found>({ sfen: '', error: null })
  useEffect(() => {
    if (!enabled || !engineSupported()) return
    const controller = new AbortController()
    const { signal } = controller
    const key = `${epoch}|${sfen}|${multipv}|${movetime}`
    let shown: number | null = null
    const show = (analysis: Analysis, { keepLines = false, final = false } = {}) =>
      startTransition(() => {
        const score = analysis.candidates[0]?.score
        shown = score ? scoreWinRate(score) : null
        if (score) onScore(score)
        setFound((previous) => {
          const lines = previous.sfen === sfen ? previous.analysis : undefined
          return { sfen, analysis: (keepLines || !score) && lines ? lines : analysis, score, error: null, final }
        })
      })
    const onUpdate = (analysis: Analysis) => {
      if (signal.aborted || (shown !== null && Math.abs(shown - scoreWinRate(analysis.candidates[0].score)) < VISIBLE_CHANGE)) return
      show(analysis, { keepLines: true })
    }
    const think = async () => {
      const quick = await analyze(usiPosition(sfen), { multipv, movetime: QUICK_MS, onUpdate, signal })
      if (signal.aborted) return
      show(quick)
      const deep = await analyze(usiPosition(sfen), { multipv, movetime, background: true, onUpdate, signal })
      if (!deep.candidates.length) return
      settled.set(key, deep)
      if (settled.size > 500) settled.delete(settled.keys().next().value!)
      if (!signal.aborted) show(deep, { final: true })
    }
    const known = settled.get(key)
    if (known) queueMicrotask(() => signal.aborted || show(known, { final: true }))
    else think().catch((error: Error) => signal.aborted || setFound({ sfen, error: error.message }))
    return () => controller.abort()
  }, [sfen, enabled, multipv, movetime, epoch, onScore])
  return found.sfen === sfen ? found : { sfen, error: null }
}

function useVisible({ mode, course }: BoardSession, tab?: Tab) {
  const page = useRouteParams()
  const onPage = page.main ? mode === 'lesson' : page.mode === MODE_SLUG[mode]
  if (!onPage || mode === 'tsume') return false
  if (mode === 'lesson') return !!course
  return (mode !== 'tesuji' && mode !== 'drill') || !tab || tab === 'engine'
}

function useWarmEngine(needed: boolean) {
  useEffect(() => {
    if (needed && engineSupported()) getEngine().catch((error) => console.warn('engine not started', error))
  }, [needed])
}

export function useEvaluation(session: BoardSession, tab?: Tab, enabled = true) {
  const { sfen, toMove } = session
  const visible = useVisible(session, tab) && enabled
  const ai = session.ai && visible
  useWarmEngine(enabled && session.ai && session.userTurn && !!session.selection)
  const settings = useSettings()
  const [evals, setEvalsState] = useState<Evals>(allEvals)
  const [showBest, setShowBest] = useState(true)
  const recordEval = useCallback((key: string, cp: number) => {
    rememberEval(key, cp)
    startTransition(() => setEvalsState((e) => (e[key] === cp ? e : { ...e, [key]: cp })))
  }, [])
  const { analysis, score, final, error }: Omit<Found, 'sfen'> = useAnalysis(
    sfen,
    ai,
    settings.threeChoices ? Math.max(3, settings.candidates) : settings.candidates,
    settings.thinkMs,
    useCallback((score: Score) => recordEval(strip(sfen), scoreToCp(toSente(score, toMove))), [recordEval, sfen, toMove]),
  )
  const evalSente = ai && score ? toSente(score, toMove) : null
  return {
    analysis: analysis ?? null,
    error,
    best: analysis?.candidates[0],
    evalSente,
    evalFinal: !!final && !!evalSente,
    senteRate: evalSente ? scoreWinRate(evalSente) : 0.5,
    evals,
    recordEval,
    showBest,
    setShowBest,
  }
}

export type Evaluation = ReturnType<typeof useEvaluation>
