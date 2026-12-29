import { Square } from 'tsshogi'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { colorSide, moveText, positionOf } from '@/utils/shogi'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Mistakes } from '@/app/hooks/useMistake'
import type { Load } from '@/app/hooks/useModeSwitch'
import { getSettings, playSound } from '@/appearance/settings'
import { tesujiLabel } from '@/app/tesuji'
import { loadTesujiDrills, markTesuji, tesujiKinds } from '@/app/tesujiDrills'
import { logPractice } from '@/app/daily'
import { openSeats, SEATS } from '@/features/switch-seats/seats'
import { useLatest } from '@/app/hooks/useLatest'
import { scrollPanelTop } from '@/app/hooks/useLayout'
import type { Tab } from '@/app/types'
import { isWeak } from '@/utils/mistake'
import { boardArrows, boardHeat } from './board'
import { isOther, isRight, landing, lookSquares, spoilerOf, type Spoiler } from './marks'
import { pickTactic, pickToday, ROUND, SWAPS, trickOf, type Choice, type Picked } from './pick'
import { markClean, markSeen, markSolved, noteDrill, noteRound, roundOpen, suggestedFilter, swapsOpen, tactics } from './progress'
import { boardOf, isLastBoard, nextBoard } from './round'
import { canHint, isDone, isOpen, newState, type TesujiState } from './state'
import { useAim } from './useAim'
import { useSwapRun } from './useSwapRun'
import { tellMissing } from '@/utils/missing'
import { messageOf, nextLabel, placeText } from './words'

export type { TesujiState } from './state'

export type TesujiTask = { text: string; action?: string; run?: () => void; quiet?: boolean }

export function useTesuji(session: BoardSession, { mistakes, load, setTab }: { mistakes: Mistakes; load: Load; setTab: (tab: Tab) => void }) {
  const { t } = useTranslation()
  const [drill, setDrill] = useState<TesujiState | null>(null)
  const [, setKindsReady] = useState(false)
  const active = session.mode === 'tesuji'
  const picking = useRef(0)
  const modeNow = useLatest(session.mode)
  const lang = getSettings().lang
  const say = { t, lang }

  const show = (picked: Picked & { filter: string }) => {
    load(picked.item.sfen, colorSide(positionOf(picked.item.sfen).color), 'tesuji', null)
    setDrill(newState(picked))
    setTab('coach')
    scrollPanelTop()
  }

  const open = (choice: () => Promise<Choice | undefined>, signal?: AbortSignal) => {
    const token = ++picking.current
    const requested = modeNow.current
    return choice().then(
      (picked) => {
        if (!picked || signal?.aborted || token !== picking.current || modeNow.current !== requested) return
        show(picked)
        loadTesujiDrills().then(
          () => setKindsReady(true),
          (error) => tellMissing('tesuji drills', error),
        )
      },
      (error) => tellMissing('tactics', error),
    )
  }
  const start = (filter: string, exclude?: string) => open(() => pickTactic(filter, exclude, !!exclude))

  const settle = ({ item, place, seat }: TesujiState, firstTry: boolean) => {
    markTesuji(item.id, firstTry)
    logPractice('tesuji', item.id)
    if (seat && firstTry) markSolved(item.id)
    if (!place && !seat) noteDrill(firstTry)
    return !!place && firstTry && markClean(place.trick, item.id)
  }

  const punish = (current: TesujiState, usi: string, spoiler: Spoiler) => {
    mistakes.setMistake({ base: session.cursor, expected: current.item.answer, usi, loss: null, known: true, reason: spoiler.text, note: spoiler.text })
    session.startPreview([usi, spoiler.reply], t('app.whyFails', { move: moveText(session.liveSfen, usi) }), 1)
    setDrill({ ...current, missed: true, wrong: usi, spoiler: spoiler.text })
  }

  const refuse = async (current: TesujiState, usi: string) => {
    const spoiler = current.place || !session.ai ? spoilerOf(current.item, usi, t) : null
    if (spoiler) return punish(current, usi, spoiler)
    setDrill({ ...current, missed: true, wrong: usi, spoiler: undefined })
    const verdict = await mistakes.show(usi, current.item.answer)
    if (verdict === null || (verdict && isWeak(verdict.label))) return
    setDrill((now) => (now?.item === current.item && now.wrong === usi && now.status === 'asking' ? { ...now, missed: current.missed, fine: !!verdict } : now))
  }

  const settleRound = (current: TesujiState, ok: boolean) => {
    const round = { ...current.round!, right: current.round!.right + (ok ? 1 : 0) }
    logPractice('tesuji', current.item.id)
    if (!ok && !boardOf(round).quiet) markTesuji(current.item.id, false)
    if (isLastBoard(round)) noteRound(round.right)
    playSound(!ok ? 'wrong' : isLastBoard(round) ? 'complete' : 'right')
    setDrill({ ...current, round, status: ok ? 'right' : 'shown', missed: !ok })
  }

  const nothing = () => {
    if (drill?.round && drill.status === 'asking') settleRound(drill, boardOf(drill.round).quiet)
  }

  const commitRound = (current: TesujiState, usi: string) => {
    const ok = !boardOf(current.round!).quiet && isRight(current.item, usi)
    session.setSelection(null)
    if (!ok) return settleRound(current, false)
    session.play(usi)
    settleRound({ ...current, item: { ...current.item, answer: usi } }, true)
  }

  const choose = (take: boolean) => {
    if (!drill?.swap || drill.status !== 'deciding') return
    session.setSelection(null)
    setDrill({ ...drill, status: 'running', missed: take !== drill.item.take })
  }

  const commit = (usi: string) => {
    if (!drill || (drill.status !== 'asking' && drill.status !== 'picture' && drill.status !== 'deciding')) return
    const { item, place, status, round } = drill
    if (status === 'deciding') return landing(usi) === landing(item.answer) && usi[1] !== '*' ? choose(true) : session.setSelection(null)
    if (round) return commitRound(drill, usi)
    if (isRight(item, usi)) {
      session.play(usi)
      const solved = { ...drill, status: 'right' as const, ...(isOther(item, usi) ? { played: usi } : { item: { ...item, answer: usi } }) }
      if (status === 'picture') {
        playSound('right')
        if (place) markSeen(place.trick.id)
        return setDrill(solved)
      }
      const earned = settle(drill, !drill.missed)
      playSound(earned ? 'complete' : 'right')
      return setDrill({ ...solved, earned, ...(drill.seat && item.line!.length > 1 && usi === item.line![0] ? { status: 'running' as const } : {}) })
    }
    playSound('wrong')
    session.setSelection(null)
    if (status === 'picture') return setDrill({ ...drill, wrong: usi })
    void refuse(drill, usi)
  }

  useAim(session, drill, (square) => {
    if (!drill || drill.found.includes(square)) return
    if (!drill.targets.includes(square)) return setDrill({ ...drill, wrong: square })
    const found = [...drill.found, square]
    playSound('right')
    const all = found.length === drill.targets.length
    setDrill({ ...drill, found, wrong: undefined, hint: 0, status: all ? 'asking' : 'aiming' })
  })

  useSwapRun(session, drill, () => {
    if (!drill) return
    if (drill.seat) return setDrill({ ...drill, status: drill.revealed ? 'shown' : 'right' })
    markTesuji(drill.item.id, !drill.missed)
    logPractice('tesuji', drill.item.id)
    if (!drill.missed) markSolved(drill.item.id)
    playSound(drill.missed ? 'wrong' : 'right')
    setDrill({ ...drill, status: 'right' })
  })

  const next = () => {
    if (!drill) return
    const following = drill.round && isDone(drill) ? nextBoard(drill.round) : null
    if (following) return show({ ...following, filter: ROUND })
    start(drill.earned ? 'first' : drill.filter, drill.item.id)
  }

  const hint = () => {
    if (!drill || !canHint(drill)) return
    if (drill.status === 'picture') return setDrill({ ...drill, hint: 1, wrong: undefined })
    if (drill.status !== 'asking') return setDrill({ ...drill, hint: 1 })
    const nothingToColour = (drill.guided || drill.seat) && !drill.place && !lookSquares(drill.item).length
    const step = drill.targets.length || nothingToColour ? 2 : drill.hint + 1
    setDrill({ ...drill, hint: step, wrong: undefined, missed: drill.missed || step > 1 })
    const usi = drill.item.answer
    if (step < 2 || usi[1] === '*') return
    const from = Square.newByUSI(usi.slice(0, 2))
    const piece = from && positionOf(drill.item.sfen).board.at(from)
    if (from && piece) session.setSelection({ from, color: piece.color })
  }

  const reveal = () => {
    if (!drill || drill.swap || !isOpen(drill)) return
    session.setSelection(null)
    if (drill.round) return settleRound(drill, false)
    settle(drill, false)
    setDrill({ ...drill, status: drill.seat ? 'running' : 'shown', missed: true, revealed: true })
  }

  const text = drill ? messageOf(drill, session.game.moves.length, say) : ''

  const task = (): TesujiTask | null => {
    if (!drill) return null
    if (session.preview && mistakes.mistake) return { text: mistakes.mistake.reason ?? t('app.watchHowItGetsPunished') }
    if (isDone(drill)) return { text, action: t(nextLabel(drill)), run: next }
    if (drill.status === 'picture' && canHint(drill)) return { text, quiet: true, action: t('tactics.example'), run: hint }
    if (!isOpen(drill) || drill.round) return { text }
    if (canHint(drill)) return { text, quiet: true, action: t('tesuji.hint'), run: hint }
    return drill.swap ? { text } : { text, quiet: true, action: t('tesuji.showAnswer'), run: reveal }
  }

  const heading = () => {
    if (!drill) return t('app.mixed')
    const { place, filter } = drill
    if (drill.swap || drill.round || drill.seat || (place && filter !== 'all' && filter !== 'mine')) return placeText(drill, say)
    if (filter === 'mine') return t('tactics.filter.mine')
    return filter === 'all' ? t('app.mixed') : tesujiLabel(filter, lang)
  }

  const filters = () => [
    { value: 'first', label: t('tactics.filter.first') },
    ...(tactics().owned.length ? [{ value: 'mine', label: t('tactics.filter.mine') }] : []),
    ...(swapsOpen() || drill?.filter === SWAPS ? [{ value: SWAPS, label: t('tactics.filter.take') }] : []),
    ...(openSeats().length ? [{ value: SEATS, label: t('switchSeats.name') }] : []),
    ...(roundOpen() || drill?.filter === ROUND ? [{ value: ROUND, label: t('tactics.filter.spot') }] : []),
    { value: 'all', label: t('tesuji.mixed') },
    ...tesujiKinds().map((kind) => ({ value: kind, label: tesujiLabel(kind, lang) })),
  ]

  return {
    drill,
    hidesAnswer: active && !!drill && !isDone(drill) && (drill.status !== 'picture' || !drill.hint),
    arrows: active && drill && !session.preview ? boardArrows(drill, session.cursor) : [],
    heat: active && drill && !session.preview && session.game.start === drill.item.sfen ? boardHeat(drill) : [],
    title: `${t('app.tesuji')}: ${heading()}`,
    instruction: () => text || t('app.findTheTesuji'),
    task,
    start,
    startLinked: (filter: string, signal: AbortSignal) => open(() => pickTactic(filter, undefined, true), signal),
    startDefault: () => start(drill?.filter ?? suggestedFilter()),
    startToday: () => open(pickToday),
    filters,
    filterValue: drill && trickOf(drill.filter) ? 'first' : (drill?.filter ?? 'all'),
    next,
    hint,
    reveal,
    choose,
    nothing,
    commit,
  }
}

export type TesujiTrainer = ReturnType<typeof useTesuji>
