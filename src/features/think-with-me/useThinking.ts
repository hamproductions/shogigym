import { useEffect, useMemo, useState } from 'react'
import type { Color, Square } from 'tsshogi'
import { playSound } from '@/appearance/settings'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import { positionOf } from '@/utils/shogi'
import { signMarks } from './marks'
import { signAt, SIGNS, type Sign, type SignId } from './signs'

type Note = 'miss' | 'small' | 'covered' | 'one'
type Thinking = { sfen: string; at: number; note?: Note; told?: boolean; found?: string[] }

const NO_MOVES: string[] = []

const noteOf = ({ small, covered }: Sign, usi: string): Note => (small.includes(usi) ? 'small' : covered.includes(usi) ? 'covered' : 'miss')

/** A tap on an empty square or on a piece the question is not about changes nothing. */
function isAsked(id: SignId, sfen: string, square: Square) {
  const { board, color } = positionOf(sfen)
  const owner: Color | undefined = board.at(square)?.color
  return id === 'mate' || (!!owner && (owner === color) === (id === 'danger' || id === 'sleep'))
}

/** Five looks before a move, always in the same order. The learner answers each one on the board; the first find ends the search. */
export function useThinking(
  { mode, liveSfen, atEnd, userTurn, preview, setSelection, setPeekFrom, registerTrial, setSourceMarks }: BoardSession,
  allowed: boolean,
) {
  const [thinking, setThinking] = useState<Thinking | null>(null)
  const possible = allowed && mode === 'spar' && userTurn && atEnd && !preview
  const now = possible && thinking?.sfen === liveSfen ? thinking : null
  const id = now ? SIGNS[now.at] : undefined
  const sign = useMemo(() => (id ? signAt(id, liveSfen) : undefined), [id, liveSfen])
  const asking = !!now && !!sign && !now.found
  const found = now?.found
  const marked = useMemo(() => (sign && found ? { ...sign, found } : undefined), [sign, found])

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
  useEffect(() => {
    if (!marked) return
    const marks = signMarks(liveSfen, marked)
    setSourceMarks(marks)
    return () => setSourceMarks((current) => (current === marks ? null : current))
  }, [marked, liveSfen, setSourceMarks])

  return {
    canStart: possible && !now,
    open: !!now,
    at: now?.at ?? 0,
    id,
    asking,
    found: !!now?.found,
    told: !!now?.told,
    note: now?.note,
    start: () => {
      setSelection(null)
      setPeekFrom(null)
      setThinking({ sfen: liveSfen, at: 0 })
    },
    nothing,
    close: () => setThinking(null),
  }
}

export type ThinkingRun = ReturnType<typeof useThinking>
