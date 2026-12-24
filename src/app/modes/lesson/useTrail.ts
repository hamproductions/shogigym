import { useEffect, useMemo, useState } from 'react'
import { Square } from 'tsshogi'
import type { SourceMarks } from '@/app/hooks/useBoardSession'
import { colorSide, positionOf, type Side } from '@/utils/shogi'

const GOLD = 0xe8a63a
const GLOW = 0.55
const HOLD_MS = 1500
const FADE_MS = 90
const FADE_STEPS = 6

function between(usi: string) {
  const to = Square.newByUSI(usi.slice(2, 4))!
  const from = usi[1] === '*' ? null : Square.newByUSI(usi.slice(0, 2))
  if (!from) return [to]
  const files = to.file - from.file
  const ranks = to.rank - from.rank
  const steps = !files || !ranks || Math.abs(files) === Math.abs(ranks) ? Math.max(Math.abs(files), Math.abs(ranks)) : 1
  return Array.from({ length: steps + 1 }, (_, i) => new Square(from.file + (files / steps) * i, from.rank + (ranks / steps) * i))
}

function travelled(sfens: string[], moves: string[], from: number, side: Side) {
  const squares = new Map<string, Square>()
  const last = moves.at(-1) ?? ''
  for (let ply = from; ply < moves.length; ply++)
    if (colorSide(positionOf(sfens[ply]).color) === side) for (const square of between(moves[ply])) squares.set(square.usi, square)
  squares.delete(last.slice(0, 2))
  squares.delete(last.slice(2, 4))
  return [...squares.values()]
}

type Travel = { id: string; sfens: string[]; moves: string[]; from: number; side: Side }

export function useTrail(ended: boolean, { id, sfens, moves, from, side }: Travel) {
  const [shown, setShown] = useState({ id: '', strength: 0 })
  const now = ended ? id : ''
  useEffect(() => {
    if (!now) return setShown({ id: '', strength: 0 })
    setShown({ id: now, strength: 1 })
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const steps = calm ? 1 : FADE_STEPS
    const timers = Array.from({ length: steps }, (_, i) => setTimeout(() => setShown({ id: now, strength: 1 - (i + 1) / steps }), HOLD_MS + i * FADE_MS))
    return () => timers.forEach(clearTimeout)
  }, [now])
  const strength = shown.id === now ? shown.strength : 0
  const lit = strength > 0
  const squares = useMemo(() => (lit ? travelled(sfens, moves, from, side) : []), [lit, sfens, moves, from, side])
  return useMemo(() => squares.map((square) => ({ square, color: GOLD, opacity: GLOW * strength })), [squares, strength])
}

export function withTrail(marks: SourceMarks | null, trail: SourceMarks['heat'], sfen: string): SourceMarks | null {
  if (!trail.length) return marks
  const named = new Set(marks?.heat.map(({ square }) => square.usi))
  return { at: sfen.split(' ')[0], arrows: [], ...marks, heat: [...trail.filter(({ square }) => !named.has(square.usi)), ...(marks?.heat ?? [])] }
}
