import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Color, Square } from 'tsshogi'
import { playSound } from '@/appearance/settings'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import { positionOf } from '@/utils/shogi'
import { focusBoard } from '@/features/board-keys/BoardKeys'
import { signMarks } from './marks'
import { signAt, SIGNS, type Sign, type SignId } from './signs'

type Note = 'miss' | 'small' | 'covered' | 'one'
type Thinking = { sfen: string; at: number; note?: Note; told?: boolean; found?: string[] }

const NO_MOVES: string[] = []

function useWords(now: Thinking | null) {
  const { t } = useTranslation()
  if (!now) return
  const { found, told, note } = now
  const id = SIGNS[now.at]
  if (!id) return t('think.allClear')
  if (found) return `${told ? t('think.here') : ''}${t(`think.found.${id}`)}`
  if (note === 'miss' || note === 'covered') return t(`think.${note}.${id}`)
  return note ? t(`think.${note}`) : t(`think.ask.${id}`)
}

const noteOf = ({ small, covered }: Sign, usi: string): Note => (small.includes(usi) ? 'small' : covered.includes(usi) ? 'covered' : 'miss')

/** A tap on an empty square or on a piece the question is not about changes nothing. */
function isAsked(id: SignId, sfen: string, square: Square) {
  const { board, color } = positionOf(sfen)
  const owner: Color | undefined = board.at(square)?.color
  return id === 'mate' || (!!owner && (owner === color) === (id === 'danger' || id === 'sleep'))
}

/** Five looks before a move, always in the same order. The learner answers each one on the board; the first find ends the search. */
export function useThinking({ mode, liveSfen, atEnd, userTurn, preview, setSelection, setPeekFrom, registerTrial }: BoardSession, allowed: boolean) {
  const trigger = useRef<'board' | 'panel'>('board')
  const [thinking, setThinking] = useState<Thinking | null>(null)
  const possible = allowed && mode === 'spar' && userTurn && atEnd && !preview
  const now = possible && thinking?.sfen === liveSfen ? thinking : null
  const id = now ? SIGNS[now.at] : undefined
  if (thinking && !now) setThinking(null)
  const sign = useMemo(() => (id ? signAt(id, liveSfen) : undefined), [id, liveSfen])
  const asking = !!now && !!sign && !now.found
  const found = now?.found
  const marks = useMemo(() => (sign && found ? signMarks(liveSfen, { ...sign, found }) : null), [sign, found, liveSfen])
  const words = useWords(now)

  const find = (told: boolean, squares: string[]) => {
    if (!now) return
    playSound('right')
    setThinking({ ...now, note: undefined, told, found: squares })
  }
  const press = useLatest((square: Square) => {
    if (!now || !sign || !isAsked(sign.id, liveSfen, square)) return
    if (sign.found.includes(square.usi)) return find(false, sign.id === 'sleep' ? [square.usi] : sign.found)
    setThinking({ ...now, note: noteOf(sign, square.usi) })
  })
  const nothing = () => {
    if (!now || !sign) return
    if (!sign.found.length) return setThinking({ sfen: now.sfen, at: now.at + 1 })
    if (now.note === 'one') return find(true, sign.found)
    setThinking({ ...now, note: 'one' })
  }

  useEffect(() => {
    if (!asking) return
    return registerTrial({ base: liveSfen, sfens: [liveSfen], moves: NO_MOVES, onSquare: (square) => press.current(square) })
  }, [asking, liveSfen, registerTrial, press])

  return {
    canStart: possible && !now,
    open: !!now,
    marks,
    words,
    asking,
    start: (place: 'board' | 'panel', keyboard: boolean) => {
      trigger.current = place
      if (keyboard) focusBoard()
      setSelection(null)
      setPeekFrom(null)
      setThinking({ sfen: liveSfen, at: 0 })
    },
    nothing,
    close: () => {
      setThinking(null)
      requestAnimationFrame(() => {
        const button = document.querySelector<HTMLButtonElement>(`[data-think-start="${trigger.current}"]`)
        if (button?.getClientRects().length) button.focus()
        else focusBoard()
      })
    },
  }
}

export type ThinkingRun = ReturnType<typeof useThinking>
