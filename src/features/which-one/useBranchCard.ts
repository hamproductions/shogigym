import { useLayoutEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Square } from 'tsshogi'
import { playSound } from '@/appearance/settings'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import type { BoardArrow } from '@/rendering/Board3D'
import { lookHeat } from '@/features/sheets/useSheetBoard'
import { reviewMove } from '@/utils/analysis'
import { afterLanding } from '@/utils/landings'
import { isWeak } from '@/utils/mistake'
import { sfenAfter } from '@/utils/notation'
import { alsoMates } from '@/utils/shogi'
import { within } from '@/utils/within'
import { branchKnown, tellingNow, type BranchCard } from './rounds'

type Aside = 'look' | 'lookAll' | 'fine' | 'later' | 'unsure' | 'weak' | 'checking'
type Attempt = {
  place: string
  step: number
  wrong: string[]
  named?: boolean
  aside?: Aside
  shown?: boolean
  played?: string
  slipped?: boolean
  before?: boolean
}

const STEP = 650
const REST = 60
const PATIENCE = 4000
const GREEN = '#4f8a2a'
const SOLVED = { color: 0x4f8a2a, opacity: 0.5 }

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** One branch of a chart: the opening runs, the learner taps the picture that is coming and plays the first answer. */
export function useBranchCard(
  session: BoardSession,
  card: BranchCard | null,
  { place, retry, onDone }: { place: string; retry: boolean; onDone: (right: boolean) => void },
) {
  const { t, i18n } = useTranslation()
  const { liveSfen, registerTrial } = session
  const [attempt, setAttempt] = useState<Attempt | null>(null)
  const now: Attempt = attempt?.place === place ? attempt : { place, step: 0, wrong: [] }
  const placeNow = useLatest(place)
  const { step, wrong, named, aside, shown, played, slipped } = now
  const sfens = useMemo(() => card && card.moves.map((_, i) => sfenAfter(card.start, card.moves.slice(0, i))), [card])
  const running = !!card && !named && step < card.moves.length
  const phase = !card || running ? 'running' : !named ? 'naming' : played ? 'done' : 'moving'
  const put = (patch: Partial<Attempt>) => setAttempt((current) => ({ ...(current?.place === place ? current : { place, step: 0, wrong: [] }), ...patch }))
  const latest = useLatest(put)

  useLayoutEffect(() => {
    if (!running || !sfens || !card) return
    const skip = () => latest.current({ step: card.moves.length })
    if (still()) return skip()
    const release = registerTrial({ base: liveSfen, sfens: sfens.slice(0, step + 1), moves: card.moves.slice(0, step), onSquare: skip })
    const stop = afterLanding(STEP, () => latest.current({ step: step + 1 }), REST)
    return () => {
      stop()
      release()
    }
  }, [running, sfens, card, step, liveSfen, registerTrial, latest])

  const name = (id: string) => {
    if (!card || phase !== 'naming') return
    const right = id === card.branch.id
    playSound(right ? 'right' : 'wrong')
    put(right ? { named: true, aside: undefined } : { wrong: [...wrong, id], aside: tellingNow(card).length ? 'look' : 'lookAll', slipped: true })
  }

  const accept = (usi: string) => {
    if (!card) return
    put({ played: usi, aside: undefined, before: branchKnown(card.plan.id, card.branch.id) })
    session.play(usi)
    onDone(!slipped)
  }

  const judge = async (usi: string, charted: boolean) => {
    put({ aside: 'checking' })
    const verdict = session.ai ? await within(PATIENCE, reviewMove(liveSfen, usi, { movetime: 500 })) : undefined
    if (placeNow.current !== place) return
    if (!verdict) return put({ aside: 'unsure' })
    if (!isWeak(verdict.label)) return charted ? accept(usi) : put({ aside: 'fine' })
    playSound('wrong')
    put({ aside: 'weak', shown: true, slipped: true })
  }

  const commit = (usi: string) => {
    if (!card || phase !== 'moving' || aside === 'checking') return session.setSelection(null)
    const { run, yours } = card.branch
    if (usi === run.answer || alsoMates(liveSfen, [run.answer], usi)) return accept(usi)
    const sameWay = (other: string) => other.slice(0, 4) === usi.slice(0, 4)
    const arrow = sameWay(run.answer) ? -1 : yours.findIndex(sameWay)
    session.setSelection(null)
    if (arrow > 0) put({ aside: 'later' })
    else void judge(usi, arrow === 0)
  }

  const marks = (): { arrows: BoardArrow[]; heat: ReturnType<typeof lookHeat> } => {
    if (!card || running || session.preview) return { arrows: [], heat: [] }
    if (played) return { arrows: [], heat: [{ square: Square.newByUSI(played.slice(2, 4))!, ...SOLVED }] }
    if (named) return { arrows: shown ? [{ usi: card.branch.run.answer, color: GREEN }] : [], heat: [] }
    return { arrows: [], heat: wrong.length ? lookHeat(tellingNow(card), { sfen: card.sfen, side: card.branch.side }) : [] }
  }

  const say = (text: { ja: string; en: string }) => (i18n.language === 'ja' ? text.ja : text.en)
  const text = () => {
    if (!card || phase === 'running') return t('which.watch')
    const { branch } = card
    if (phase === 'done') return t(slipped || retry ? 'which.soon' : now.before ? 'which.still' : 'which.coloured', { name: say(branch.name) })
    if (aside) return t(`which.aside.${aside}`)
    return phase === 'naming' ? t('which.ask') : t('which.answer', { name: say(branch.name) })
  }

  return {
    card,
    phase,
    secret: !!card && phase !== 'done',
    text: text(),
    why: phase === 'done' && card ? say(card.branch.answer) : undefined,
    wrong,
    ...marks(),
    name,
    commit,
    skip: phase === 'running' && card ? () => put({ step: card.moves.length }) : undefined,
    replay: phase === 'naming' && !still() ? () => put({ step: 0 }) : undefined,
    show: phase === 'moving' && !shown && aside !== 'checking' ? () => put({ shown: true, slipped: true, aside: undefined }) : undefined,
  } as const
}

export type BranchQuiz = ReturnType<typeof useBranchCard>
