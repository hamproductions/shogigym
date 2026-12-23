import { Square } from 'tsshogi'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { applyUsi, colorSide, positionOf } from '@/utils/shogi'
import type { JosekiMove } from '@/utils/model'
import type { BoardArrow } from '@/rendering/Board3D'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Mistakes } from '@/app/hooks/useMistake'
import type { Load } from '@/app/hooks/useModeSwitch'
import { sideMark } from '@/utils/notation'
import { getSettings, playSound } from '@/appearance/settings'
import { tesujiLabel } from '@/app/tesuji'
import { loadTesujiDrills, markTesuji, tesujiKinds } from '@/app/tesujiDrills'
import { logPractice } from '@/app/daily'
import { useLatest } from '@/app/hooks/useLatest'
import type { Tab } from '@/app/types'
import { gainMarks, gainText, isRight, spoilerOf, type Spoiler } from './marks'
import { pickTactic, trickOf, type Place, type TesujiItem } from './pick'
import { markClean, markSeen, noteDrill, suggestedFilter, tactics } from './progress'

export type TesujiState = {
  item: TesujiItem
  filter: string
  status: 'picture' | 'asking' | 'right' | 'shown'
  missed: boolean
  hint: number
  wrong?: string
  place?: Place
  guided: boolean
  spoiler?: string
  earned?: boolean
}

const ANSWER_GREEN = '#4f8a2a'
const FULL_HINT = 2

const replyLine = (sfen: string, usi: string, { reply }: Spoiler): JosekiMove => {
  const after = applyUsi(sfen, usi) ?? sfen
  return { usi, kind: 'deviation', child: { id: `spoiler-${usi}`, sfen: after, branches: [{ usi: reply, kind: 'main', child: null }] } }
}

export function useTesuji(session: BoardSession, { mistakes, load, setTab }: { mistakes: Mistakes; load: Load; setTab: (tab: Tab) => void }) {
  const { t } = useTranslation()
  const [drill, setDrill] = useState<TesujiState | null>(null)
  const [, setKindsReady] = useState(false)
  const active = session.mode === 'tesuji'
  const picking = useRef(0)
  const modeNow = useLatest(session.mode)
  const lang = getSettings().lang

  const start = (filter: string, exclude?: string) => {
    const token = ++picking.current
    const requested = modeNow.current
    pickTactic(filter, exclude).then(
      (picked) => {
        if (!picked || token !== picking.current || modeNow.current !== requested) return
        const { item, place, guided } = picked
        load(item.sfen, colorSide(positionOf(item.sfen).color), 'tesuji', null)
        setDrill({ item, place, guided, filter: picked.filter, status: place?.step === 'picture' ? 'picture' : 'asking', missed: false, hint: 0 })
        setTab('coach')
        loadTesujiDrills().then(
          () => setKindsReady(true),
          (error) => console.warn('tesuji drills not loaded', error),
        )
      },
      (error) => console.warn('tactics not loaded', error),
    )
  }

  const settle = (current: TesujiState, firstTry: boolean) => {
    const { item, place } = current
    markTesuji(item.id, firstTry)
    logPractice('tesuji', item.id)
    if (!place) noteDrill(firstTry)
    return !!place && firstTry && markClean(place.trick, item.id)
  }

  const commit = (usi: string) => {
    if (!drill || (drill.status !== 'asking' && drill.status !== 'picture')) return
    const { item, place, status } = drill
    if (isRight(item, usi)) {
      session.play(usi)
      if (status === 'picture') {
        playSound('right')
        if (place) markSeen(place.trick.id)
        return setDrill({ ...drill, status: 'right', item: { ...item, answer: usi } })
      }
      const earned = settle(drill, !drill.missed)
      playSound(earned ? 'complete' : 'right')
      return setDrill({ ...drill, status: 'right', earned, item: { ...item, answer: usi } })
    }
    playSound('wrong')
    session.setSelection(null)
    if (status === 'picture') return setDrill({ ...drill, wrong: usi })
    const spoiler = place || !session.ai ? spoilerOf(item, usi, t) : null
    setDrill({ ...drill, missed: true, wrong: usi, spoiler: spoiler?.text })
    void mistakes.show(usi, item.answer, spoiler ? replyLine(item.sfen, usi, spoiler) : undefined, spoiler?.text ?? t('tesuji.missesIt'))
  }

  const next = () => {
    if (!drill) return
    if (drill.status === 'picture' && drill.place) markSeen(drill.place.trick.id)
    start(drill.earned ? 'first' : drill.filter, drill.item.id)
  }

  const arrows = (): BoardArrow[] => {
    if (!active || !drill || session.preview) return []
    const { item, status } = drill
    if ((status === 'shown' || status === 'picture') && session.cursor === 0) return [{ usi: item.answer, color: ANSWER_GREEN }]
    if (status === 'right' && session.cursor === 1) return gainMarks(item).map((mark) => ({ usi: `${item.answer.slice(2, 4)}${mark}`, color: ANSWER_GREEN }))
    return []
  }

  const heading = () => {
    if (!drill) return t('app.mixed')
    const { place, filter } = drill
    if (place && filter !== 'all' && filter !== 'mine')
      return place.step === 'picture'
        ? place.trick.name[lang]
        : t(place.step === 'tiny' ? 'tactics.place' : 'tactics.placeFull', { name: place.trick.name[lang], at: place.at, total: place.total })
    if (filter === 'mine') return t('tactics.filter.mine')
    return filter === 'all' ? t('app.mixed') : tesujiLabel(filter, lang)
  }

  const instruction = () => {
    if (!drill) return t('app.findTheTesuji')
    const { place, status, guided, item } = drill
    if (status === 'picture') return t('tactics.copy', { name: place!.trick.name[lang] })
    if (status === 'right') return gainText(item, lang, t) || t('app.nextDrillWhenYouAre')
    if (status === 'shown') return t('app.nextDrillWhenYouAre')
    if (place) return place.trick[guided ? 'ask' : 'short'][lang]
    return t('app.toMoveFindTheTesuji', { side: sideMark(session.position.color) })
  }

  const filters = () => [
    { value: 'first', label: t('tactics.filter.first') },
    ...(tactics().owned.length ? [{ value: 'mine', label: t('tactics.filter.mine') }] : []),
    { value: 'all', label: t('tesuji.mixed') },
    ...tesujiKinds().map((kind) => ({ value: kind, label: tesujiLabel(kind, lang) })),
  ]

  return {
    drill,
    hidesAnswer: active && drill?.status === 'asking',
    arrows: arrows(),
    title: `${t('app.tesuji')}: ${heading()}`,
    instruction,
    start,
    startDefault: () => start(drill?.filter ?? suggestedFilter()),
    startToday: () => start(suggestedFilter()),
    filters,
    filterValue: drill && trickOf(drill.filter) ? 'first' : (drill?.filter ?? 'all'),
    next,
    hint: () => {
      if (!drill) return
      const hint = drill.guided ? FULL_HINT : drill.hint + 1
      setDrill({ ...drill, hint, missed: true })
      const usi = drill.item.answer
      if (hint >= FULL_HINT && usi[1] !== '*') {
        const from = Square.newByUSI(usi.slice(0, 2))
        const piece = from && positionOf(drill.item.sfen).board.at(from)
        if (from && piece) session.setSelection({ from, color: piece.color })
      }
    },
    reveal: () => {
      if (!drill) return
      settle(drill, false)
      setDrill({ ...drill, status: 'shown', missed: true })
    },
    commit,
  }
}

export type TesujiTrainer = ReturnType<typeof useTesuji>
