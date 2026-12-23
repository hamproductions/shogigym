import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { playSound } from '@/appearance/settings'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import type { Load } from '@/app/hooks/useModeSwitch'
import type { Tab } from '@/app/types'
import type { BoardArrow } from '@/rendering/Board3D'
import { colorSide, positionOf } from '@/utils/shogi'
import { record } from '@/utils/srs'
import { adoptOldKeys, isRight, sheetKey } from './recallReview'
import { markKnown, sheetMarks } from './sheetMarks'
import { loadSheet, recallCards, type RecallCard } from './useSheets'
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
}

const ANSWER_GREEN = '#4f8a2a'

export function useSheetRecall(session: BoardSession, { load, setTab }: { load: Load; setTab: (tab: Tab) => void }) {
  const { t, i18n } = useTranslation()
  const [state, setState] = useState<RecallState | null>(null)
  const picking = useRef(0)
  const modeNow = useLatest(session.mode)
  const current = state?.queue[state.at]
  const board = current?.card.board
  const active = !!board && session.mode === 'tesuji' && session.game.start === board.sfen
  const open = active && (state?.status === 'asking' || state?.status === 'wrong')

  const put = ({ card }: RecallCard) => load(card.board.sfen, colorSide(positionOf(card.board.sfen).color), 'tesuji', null)

  const begin = (sheet: Sheet) => {
    const queue = recallCards(sheet)
    if (!queue.length) return
    adoptOldKeys(sheet)
    put(queue[0])
    setState({ sheet, queue, total: queue.length, at: 0, status: 'asking', missed: [], starred: sheet.id in sheetMarks().known, hint: false })
    setTab('coach')
  }

  const start = (id: string) => {
    const token = ++picking.current
    const requested = modeNow.current
    loadSheet(id).then(
      (sheet) => token === picking.current && modeNow.current === requested && begin(sheet),
      (error) => console.warn('cheat sheet not loaded', error),
    )
  }

  const answered = (ok: boolean, wrong?: string) => {
    if (!state || !current) return
    if (state.at < state.total) record(sheetKey(state.sheet.id, current.card.board), ok)
    playSound(ok ? 'right' : 'wrong')
    setState({
      ...state,
      status: ok ? 'right' : 'wrong',
      wrong,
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
    if (state.status === 'asking') answered(ok, ok ? undefined : usi)
    else {
      playSound(ok ? 'right' : 'wrong')
      if (ok) setState({ ...state, status: 'fixed' })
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
    setState({ ...state, at: state.at + 1, status: 'asking', hint: false, wrong: undefined })
  }

  const arrows: BoardArrow[] = active && state?.status === 'wrong' && session.cursor === 0 ? [{ usi: board.answer, color: ANSWER_GREEN }] : []
  const title = state ? t('sheets.recallTitle', { title: i18n.language === 'ja' ? state.sheet.title.ja : state.sheet.title.en }) : ''

  return {
    state,
    current,
    active,
    hidesAnswer: active && state?.status === 'asking',
    arrows,
    title,
    instruction: () => (state?.status === 'asking' ? t('sheets.prompt') : t('sheets.promptNext')),
    start,
    restart: () => state && begin(state.sheet),
    stop: () => {
      picking.current++
      setState(null)
    },
    hint: () => state && setState({ ...state, hint: true }),
    reveal: () => state?.status === 'asking' && answered(false),
    next,
    commit,
  }
}

export type SheetRecaller = ReturnType<typeof useSheetRecall>
