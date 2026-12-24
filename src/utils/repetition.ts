import { Record } from 'tsshogi'
import { colorSide, positionOf, type Side } from './shogi'

export type Repetition = { checkedBy: Side | null }

export function repetitionOf(start: string, moves: readonly string[]): Repetition | null {
  if (moves.length < 12) return null
  const record = new Record(positionOf(start))
  for (const usi of moves) {
    const move = record.position.createMoveByUSI(usi)
    if (!move || !record.append(move)) return null
  }
  if (!record.repetition) return null
  return { checkedBy: record.perpetualCheck === null ? null : colorSide(record.perpetualCheck) }
}
