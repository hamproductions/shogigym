import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { playSound } from '@/appearance/settings'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import type { Load } from '@/app/hooks/useModeSwitch'
import type { Tab } from '@/app/types'
import type { Text } from '@/data/strategies'
import type { BoardArrow } from '@/rendering/Board3D'
import { colorSide, positionOf } from '@/utils/shogi'
import { recordWhenDue } from '@/utils/srs'
import { adoptOldKeys, isRight, sheetKey } from './recallReview'
import { continuedRound, savedRound, saveRound, type SavedRound } from './recallRound'
import { markKnown, sheetMarks } from './sheetMarks'
import { hasSheet, loadSheet, recallCards, type RecallCard } from './useSheets'
import { tellMissing } from '@/utils/missing'
import type { Sheet } from './types'

export type RecallStatus = 'asking' | 'right' | 'wrong' | 'fixed' | 'finished'
export type RecallState = {
  sheet: Sheet
  queue: RecallCard[]
  total: number
  at: number
  status: RecallStatus
  missed: RecallCard[]
  /** The sheet had its star before this round. */
  starred: boolean
  hint: boolean
  wrong?: string
  /** The right move the learner played: a second mate can differ from the answer of the card. */
  played?: string
}

const ANSWER_GREEN = '#4f8a2a'
const ROUND_PAGE = /\/tesuji\/?$/

export function useSheetRecall(session: BoardSession, { load, setTab }: { load: Load; setTab: (tab: Tab) => void }) {
  const { t, i18n } = useTranslation()
  const [state, setState] = useState<RecallState | null>(null)
  const picking = useRef(0)
  const modeNow = useLatest(session.mode)
  const current = state?.queue[state.at]
  const board = current?.card.board
  const active = !!board && session.mode === 'tesuji' && session.game.start === board.sfen
  const left = useRef<SavedRound | null>(null)
  useEffect(() => {
    if (ROUND_PAGE.test(location.pathname)) left.current = savedRound()
  }, [])
  useEffect(() => {
    if (state) saveRound(active ? state : null)
  }, [state, active])
  const open = active && (state?.status === 'asking' || state?.status === 'wrong')

  const put = ({ card }: RecallCard) => load(card.board.sfen, colorSide(positionOf(card.board.sfen).color), 'tesuji', null)

  const begin = (sheet: Sheet, saved?: SavedRound) => {
    const queue = recallCards(sheet)
    left.current = null
    if (!queue.length) return
    adoptOldKeys(sheet)
    const starred = sheet.id in sheetMarks().known
    const fresh: RecallState = { sheet, queue, total: queue.length, at: 0, status: 'asking', missed: [], starred, hint: false }
    const round = (saved && continuedRound(sheet, saved)) ?? fresh
    if (round.status === 'finished' && !round.missed.length && !starred) markKnown(sheet.id)
    put(round.queue[round.at])
    setState(round)
    setTab('coach')
  }

  const start = (id: string, saved?: SavedRound, signal?: AbortSignal) => {
    const token = ++picking.current
    const requested = modeNow.current
    return loadSheet(id).then(
      (sheet) => !signal?.aborted && token === picking.current && modeNow.current === requested && begin(sheet, saved),
      (error) => {
        left.current = null
        tellMissing('cheat sheet', error)
      },
    )
  }

  /** After a reload the round goes on instead of a tactic. */
  const resume = () => {
    const saved = left.current
    if (!saved || !hasSheet(saved.id)) return false
    start(saved.id, saved)
    return true
  }

  const answered = (ok: boolean, usi?: string) => {
    if (!state || !current) return
    if (state.at < state.total) recordWhenDue(sheetKey(state.sheet.id, current.card.board), ok)
    playSound(ok ? 'right' : 'wrong')
    setState({
      ...state,
      status: ok ? 'right' : 'wrong',
      wrong: ok ? undefined : usi,
      played: ok ? usi : undefined,
      queue: ok ? state.queue : [...state.queue, current],
      missed: ok || state.missed.includes(current) ? state.missed : [...state.missed, current],
    })
  }

  const commit = (usi: string) => {
    if (!active || !state || !board) return false
    if (!open || session.cursor !== 0) {
      session.setSelection(null)
      return true
    }
    const ok = isRight(board, usi)
    if (ok) session.play(usi)
    else session.setSelection(null)
    if (state.status === 'asking') answered(ok, usi)
    else {
      playSound(ok ? 'right' : 'wrong')
      if (ok) setState({ ...state, status: 'fixed', played: usi })
    }
    return true
  }

  const next = () => {
    if (!state || state.status === 'asking') return
    const following = state.queue[state.at + 1]
    if (!following) {
      playSound('complete')
      if (!state.missed.length) markKnown(state.sheet.id)
      return setState({ ...state, status: 'finished' })
    }
    put(following)
    setState({ ...state, at: state.at + 1, status: 'asking', hint: false, wrong: undefined, played: undefined })
  }

  const arrows: BoardArrow[] = active && state?.status === 'wrong' && session.cursor === 0 ? [{ usi: board.answer, color: ANSWER_GREEN }] : []
  const say = (text: Text) => (i18n.language === 'ja' ? text.ja : text.en)
  const title = state ? t('sheets.recallTitle', { title: say(state.sheet.title) }) : ''

  return {
    state,
    current,
    active,
    hidesAnswer: active && state?.status === 'asking',
    arrows,
    title,
    instruction: () => {
      if (state?.status === 'right' || state?.status === 'fixed') return t('sheets.promptNext')
      const ask = current?.card.ask
      return ask ? say(ask) : t('sheets.prompt')
    },
    start,
    resume,
    restart: () => state && begin(state.sheet),
    stop: () => {
      picking.current++
      left.current = null
      saveRound(null)
      setState(null)
    },
    hint: () => state && setState({ ...state, hint: true }),
    reveal: () => state?.status === 'asking' && answered(false),
    next,
    commit,
  }
}

export type SheetRecaller = ReturnType<typeof useSheetRecall>
