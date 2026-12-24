import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Square, type Color, type PieceType } from 'tsshogi'
import { useSession } from '@/app/hooks/session'
import { HAND_ORDER } from '@/utils/shogi'
import { useKeyWords } from './useKeyWords'

const ARROWS: Record<string, [number, number]> = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
const inside = (value: number) => Math.min(9, Math.max(1, value))

export type Told = 'hand' | 'letGo' | 'done' | null

type Board = {
  targets: Square[]
  onSquare: (square: Square) => void
  onHand: (color: Color, type: PieceType) => void
  /** The side whose pieces may be picked up now. */
  color: Color | null
}

export function useBoardKeys({ targets, onSquare, onHand, color }: Board) {
  const { position, flipped, selection, setSelection, promotion, trial, gameOver } = useSession()
  const control = useRef<HTMLDivElement>(null)
  const choosing = useRef(false)
  const last = useRef<Square | null>(null)
  const [pointer, setPointer] = useState<Square | null>(null)
  const [told, setTold] = useState<Told>(null)
  const held = selection?.from instanceof Square ? selection.from : null
  const bound = !!trial && !trial.free

  useEffect(() => {
    if (promotion && document.activeElement === control.current) {
      choosing.current = true
      document.querySelector<HTMLButtonElement>('[data-promotion] button')?.focus()
    } else if (!promotion && choosing.current) {
      choosing.current = false
      control.current?.focus()
    }
  }, [promotion])

  const point = (square: Square) => {
    last.current = square
    setTold(null)
    setPointer(square)
  }

  const press = (at: Square) => {
    if (trial?.takes?.(at) === false) return
    setTold(bound || (selection && targets.some((square) => square.equals(at))) ? 'done' : held?.equals(at) ? 'letGo' : null)
    onSquare(at)
  }

  const takeFromHand = () => {
    setTold('hand')
    if (color === null || trial) return
    const hand = position.hand(color)
    const types = HAND_ORDER.filter((type) => hand.count(type) > 0)
    const at = selection && !held ? types.indexOf(selection.from as PieceType) : -1
    const next = types[at + 1] ?? types[at]
    if (next && !types[at + 1]) setTold('letGo')
    if (next) onHand(color, next)
  }

  const act = ({ key }: KeyboardEvent) => {
    const at = last.current ?? new Square(5, 5)
    const arrow = ARROWS[key]
    const way = flipped ? -1 : 1
    if (arrow) point(new Square(inside(at.file + arrow[0] * way), inside(at.rank + arrow[1] * way)))
    else if (key === 'Enter' || key === ' ') {
      if (gameOver && !trial) return false
      press(at)
    } else if (key === 'h' || key === 'H') takeFromHand()
    else if (key === 'Escape' && selection && !bound) {
      setTold('letGo')
      setSelection(null)
    } else return false
    return true
  }

  const words = useKeyWords({ pointer, told, targets, color: trial ? position.color : color, bound })
  const hand = color !== null && !trial && HAND_ORDER.some((type) => position.hand(color).count(type) > 0)

  return {
    control,
    pointer,
    low: !!pointer && (flipped ? 10 - pointer.rank : pointer.rank) > 5,
    words,
    hand,
    onFocus: () => setPointer((last.current ??= held ?? new Square(5, 5))),
    onBlur: () => {
      setPointer(null)
      if (!promotion) setTold(null)
    },
    onKeyDown: (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || !act(event)) return
      event.preventDefault()
      event.stopPropagation()
    },
  }
}

export type Keys = ReturnType<typeof useBoardKeys>
