import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { reviewMove, type MoveReview } from '@/utils/analysis'
import type { JosekiMove, JosekiNode } from '@/utils/model'
import { engineSupported } from '@/utils/engine'
import { applyUsi, engineReady, moveText, positionOf } from '@/utils/shogi'
import { legalMoves } from '@/utils/attackers'
import { mistakeIsBad, type Mistake, type ShownMistake } from '@/utils/mistake'
import { within } from '@/utils/within'
import type { Tab } from '@/app/types'
import type { BoardSession } from './useBoardSession'
import { useLatest } from './useLatest'

const PATIENCE = 6000

function refutationOf(deviation: JosekiMove | undefined, drill: boolean) {
  const authored = deviation?.kind === 'deviation' && !deviation.slip
  const limit = authored ? Infinity : drill && deviation?.slip ? 1 : 6
  const line: string[] = []
  let n: JosekiNode | null | undefined = deviation?.child
  while (n && n.branches.length && line.length < limit) {
    const next: JosekiMove = n.branches.find((b) => b.kind === 'main') ?? n.branches[0]
    line.push(next.usi)
    n = next.child
  }
  return line
}

export function useMistake(session: BoardSession, setTab: (tab: Tab) => void) {
  const { t } = useTranslation()
  const position = { place: `${session.mode}|${session.course?.id ?? ''}`, sfen: session.liveSfen }
  const here = useLatest(position)
  const [shown, setShown] = useState<(typeof position & { value: ShownMistake }) | null>(null)
  const mistake = shown && shown.place === position.place && shown.sfen === position.sfen && shown.value.base === session.cursor ? shown.value : null
  if (shown && !mistake) setShown(null)
  const setMistake = (value: ShownMistake | null) => setShown(value && { ...position, value })

  async function show(usi: string, expected: string, deviation?: JosekiMove, reason?: string, source?: 'game') {
    let refutation = refutationOf(deviation, session.mode === 'drill')
    let loss: number | null = null
    let verdict: MoveReview | undefined
    const { place, sfen } = here.current
    if (session.ai || (!deviation?.child && engineSupported() && engineReady(sfen))) {
      verdict = await within(PATIENCE, reviewMove(sfen, usi, { movetime: 600, verifyCheck: source === 'game' && !reason }))
      if (here.current.place !== place) return null
      if (here.current.sfen !== sfen) return verdict
    }
    if (verdict) {
      if (!deviation?.child && verdict.reply) refutation = verdict.reply.pv.slice(0, session.modeRef.current === 'tsume' ? 1 : 5)
      loss = Math.max(0, Math.round(verdict.loss * 100))
    }
    if (source === 'game' && reason && !refutation.length) {
      const after = applyUsi(sfen, usi)
      const reply = after && legalMoves(positionOf(after))[0]
      if (reply) refutation.push(reply.usi)
    }
    session.setSelection(null)
    session.setPromotion(null)
    const found: Mistake = { usi, loss, known: deviation?.kind === 'deviation' || !!reason, verdict, reason }
    setMistake({ base: session.cursor, expected, note: reason ?? deviation?.punishNote ?? deviation?.note, ...found })
    if (mistakeIsBad(found)) session.startPreview([usi, ...refutation], t('app.whyFails', { move: moveText(session.liveSfen, usi) }), 1)
    setTab('coach')
    return verdict
  }

  return { mistake, setMistake, show, previewing: !!session.preview && !!mistake }
}

export type Mistakes = ReturnType<typeof useMistake>
