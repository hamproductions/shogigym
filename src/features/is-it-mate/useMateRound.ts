import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { playSound } from '@/appearance/settings'
import { logPractice } from '@/app/daily'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import type { Load } from '@/app/hooks/useModeSwitch'
import type { Tsume } from '@/app/modes/tsume/useTsume'
import type { Tab } from '@/app/types'
import { MATE_ROUND_EVENT } from '@/utils/events'
import { tellMissing } from '@/utils/missing'
import { checkById, loadChecks, type Check } from './positions'
import { markPlayed, nextRound, rememberCheck } from './progress'
import { useCheckCard } from './useCheckCard'

type Round = { turn: number; checks: Check[]; at: number; results: boolean[] }
export type SavedRound = { ids: string[]; results: boolean[] }

type Deps = { load: Load; setTab: (tab: Tab) => void; tsume: Tsume }

export function useMateRound(session: BoardSession, { load, setTab, tsume }: Deps) {
  const { t } = useTranslation()
  const [round, setRound] = useState<Round | null>(null)
  const asked = useRef(0)
  const modeNow = useLatest(session.mode)
  const active = !!round && session.mode === 'tsume' && !tsume.tsume
  const current = active ? round.checks[round.at] : undefined

  const put = ({ sfen }: Check) => {
    tsume.rest()
    load(sfen, 'gote', 'tsume', null)
    session.setFlipped(false)
    setTab('coach')
  }

  const open = (checks: Check[], results: boolean[] = []) => {
    put(checks[results.length] ?? checks[checks.length - 1])
    setRound({ turn: ++asked.current, checks, at: results.length, results })
  }

  const saved = useMemo<SavedRound | undefined>(() => (active ? { ids: round.checks.map(({ id }) => id), results: round.results } : undefined), [active, round])
  const restore = ({ ids, results }: SavedRound) => {
    const kept = ids.flatMap((id, i) => {
      const check = checkById(id)
      return check ? [{ check, result: results.slice(i, i + 1) }] : []
    })
    if (kept.length)
      open(
        kept.map(({ check }) => check),
        kept.flatMap(({ result }) => result),
      )
    return kept.length > 0
  }

  const start = (signal?: AbortSignal) => {
    const token = ++asked.current
    const requested = modeNow.current
    return loadChecks().then(
      () => {
        if (signal?.aborted || token !== asked.current || modeNow.current !== requested) return
        open(nextRound())
      },
      (error) => tellMissing('mate questions', error),
    )
  }

  const card = useCheckCard(session, current ?? null, {
    place: `${round?.turn}|${round?.at}`,
    onDone: (right) => {
      if (!round || !current) return
      rememberCheck(current.id, right)
      markPlayed(current.id)
      logPractice('tsume', 'is-it-mate')
      setRound({ ...round, results: [...round.results.slice(0, round.at), right] })
    },
  })

  const next = () => {
    if (!round) return
    const following = round.checks[round.at + 1]
    if (following) put(following)
    else playSound('complete')
    setRound({ ...round, at: round.at + 1 })
  }

  const total = round?.checks.length ?? 0
  const at = round?.at ?? 0
  const right = round?.results.filter(Boolean).length ?? 0
  const finished = active && !current
  return {
    active,
    finished,
    card,
    arrows: active ? card.arrows : [],
    heat: active ? card.heat : [],
    title: t('isItMate.title'),
    text: finished ? t('isItMate.result', { total, right }) : card.text,
    results: Array.from({ length: total }, (_, i): boolean | undefined => round?.results[i]),
    at,
    total,
    right,
    nextLabel: t(at + 1 < total ? 'isItMate.next' : 'isItMate.finish'),
    start: () => start(),
    startLinked: start,
    saved,
    restore,
    next,
    leave: tsume.startDefault,
    commit: (usi: string) => {
      if (!active) return false
      card.commit(usi)
      return true
    },
  }
}

export type MateRound = ReturnType<typeof useMateRound>

/** "Is it mate?" can be asked for from a lesson, a cheat sheet or the mates. */
export function useMateRoundCall(open: () => void) {
  const latest = useLatest(open)
  useEffect(() => {
    const call = () => latest.current()
    window.addEventListener(MATE_ROUND_EVENT, call)
    return () => window.removeEventListener(MATE_ROUND_EVENT, call)
  }, [latest])
}
