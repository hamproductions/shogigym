import { useEffect, useRef, useState } from 'react'
import { useSession } from '@/app/hooks/session'
import type { SourceMarks } from '@/app/hooks/useBoardSession'
import type { Game } from '@/app/types'
import type { PlanPosition } from '@/utils/plans'

const THEIRS = '#c4442a'
const YOURS = '#4f8a2a'
const NONE: string[] = []
const PLAIN: SourceMarks['heat'] = []

type Before = { game: Game; cursor: number; flipped: boolean }

/** What was on the board before a picture, also when one picture follows another. */
const before = new WeakMap<Game, Before>()

export function usePlanBoard({ sfen, side }: PlanPosition, theirs = NONE, yours = NONE, heat = PLAIN) {
  const { mode, course, game, cursor, flipped, setGame, setCursor, setFlipped, setSourceMarks } = useSession()
  const [opened] = useState<Before>(() => before.get(game) ?? { game, cursor, flipped })
  const board = useRef<Game | null>(null)
  const free = mode === 'lesson' && !course
  useEffect(() => {
    if (!free) return
    const shown = { start: sfen, moves: [] }
    const marks = {
      at: sfen.split(' ')[0],
      heat,
      arrows: [...theirs.map((usi) => ({ usi, color: THEIRS, dashed: true })), ...yours.map((usi) => ({ usi, color: YOURS }))],
    }
    board.current = shown
    before.set(shown, opened)
    setGame(shown)
    setCursor(0)
    setFlipped(side === 'gote')
    setSourceMarks(marks)
    return () => setSourceMarks((current) => (current === marks ? null : current))
  }, [free, sfen, side, theirs, yours, heat, opened, setGame, setCursor, setFlipped, setSourceMarks])
  useEffect(
    () => () => {
      let shown = false
      setGame((current) => {
        shown = current === board.current
        return shown ? opened.game : current
      })
      setCursor((current) => (shown ? opened.cursor : current))
      setFlipped((current) => (shown ? opened.flipped : current))
    },
    [opened, setGame, setCursor, setFlipped],
  )
}
