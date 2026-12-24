import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { playSound } from '@/appearance/settings'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { easiestEscape } from '@/app/modes/tsume/escape'
import { checkArrows, NO_MARKS, proofMarks, savedMarks, wayOut } from './marks'
import type { Check } from './positions'
import { guardsAround, isMated, wayOf, waysOut } from './ways'

type Attempt = { place: string; saidMate?: boolean; played?: string; shown?: boolean; lit: number }

const STEP = 700

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const factsOf = ({ sfen }: Check) => ({ mated: isMated(sfen), guards: guardsAround(sfen), ways: waysOut(sfen), arrows: checkArrows(sfen) })

/** One position with a king in check: is it mate? A right or wrong answer leads to the same proof on the board. */
export function useCheckCard(session: BoardSession, check: Check | null, { place, onDone }: { place: string; onDone: (right: boolean) => void }) {
  const { t } = useTranslation()
  const [attempt, setAttempt] = useState<Attempt | null>(null)
  const facts = useMemo(() => check && factsOf(check), [check])
  const now: Attempt = attempt?.place === place ? attempt : { place, lit: 0 }
  const { saidMate, played, shown, lit } = now
  const phase = saidMate === undefined ? 'asking' : facts?.mated || played ? 'done' : 'escape'
  const right = saidMate === facts?.mated
  const proving = !!facts?.mated && phase === 'done' && lit < facts.guards.length

  useEffect(() => {
    if (!proving) return
    const timer = setTimeout(() => setAttempt((current) => current && { ...current, lit: current.lit + 1 }), STEP)
    return () => clearTimeout(timer)
  }, [proving, lit])

  const say = (mate: boolean) => {
    if (!facts || phase !== 'asking') return
    playSound(mate === facts.mated ? 'right' : 'wrong')
    session.setSelection(null)
    setAttempt({ place, saidMate: mate, lit: still() ? facts.guards.length : 1 })
    if (facts.mated) onDone(mate)
  }

  const commit = (usi: string) => {
    if (!facts || phase === 'done' || session.cursor !== 0) return session.setSelection(null)
    playSound('right')
    setAttempt({ ...now, saidMate: saidMate ?? false, played: usi })
    session.play(usi)
    onDone(!saidMate && !shown)
  }

  const marks = () => {
    if (!check || !facts || session.preview) return NO_MARKS
    if (played) return savedMarks(played)
    if (phase === 'done') return proofMarks(facts.guards, lit)
    return { ...NO_MARKS, arrows: shown ? [wayOut(easiestEscape(check.sfen).reply)] : facts.arrows }
  }

  const text = () => {
    if (!check || phase === 'asking') return t('isItMate.ask')
    if (played) return t(`isItMate.saved.${wayOf(check.sfen, played)}`)
    if (shown) return t('isItMate.follow')
    if (phase === 'escape') return t(right ? 'isItMate.notYet.right' : 'isItMate.notYet.wrong')
    return t(right ? 'isItMate.mate.right' : 'isItMate.mate.wrong')
  }

  return {
    phase,
    right,
    text: text(),
    ways: phase === 'done' && !proving ? facts?.ways : undefined,
    ...marks(),
    say,
    commit,
    show: phase === 'escape' && !shown ? () => setAttempt({ ...now, shown: true }) : undefined,
  } as const
}

export type CheckCard = ReturnType<typeof useCheckCard>
