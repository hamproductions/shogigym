import { reverseColor } from 'tsshogi'
import { kingSquare, positionOf } from '@/utils/shogi'
import type { SeatPlace } from '@/features/switch-seats/seats'
import type { Picked, Place, SwapPlace, TesujiItem } from './pick'
import { isLastBoard, type Round } from './round'

export type Status = 'picture' | 'aiming' | 'asking' | 'deciding' | 'running' | 'right' | 'shown'

export type TesujiState = {
  item: TesujiItem
  filter: string
  status: Status
  missed: boolean
  hint: number
  guided: boolean
  place?: Place
  swap?: SwapPlace
  round?: Round
  seat?: SeatPlace
  targets: string[]
  found: string[]
  wrong?: string
  spoiler?: string
  /** Another accepted move the learner found; `item.answer` stays the move of the trick. */
  played?: string
  /** The refused move was good too, it just was not the trick. */
  fine?: boolean
  earned?: boolean
  /** The learner asked for the answer; the line that follows ends as `shown`. */
  revealed?: boolean
}

export const MOST_HINTS = 2
const AIMED = 2

function targetsOf({ item, place, guided }: Picked): string[] {
  if (!place || !guided || !place.trick.aim || place.step !== 'tiny' || place.at > AIMED) return []
  const marks = item.marks ?? []
  const king = marks.length < 2 ? kingSquare(item.sfen, reverseColor(positionOf(item.sfen).color)) : null
  return king ? [...marks, king.usi] : marks
}

export function newState(picked: Picked & { filter: string }): TesujiState {
  const targets = targetsOf(picked)
  const status = picked.place?.step === 'picture' ? 'picture' : picked.swap ? 'deciding' : targets.length ? 'aiming' : 'asking'
  return { ...picked, status, targets, found: [], missed: false, hint: 0 }
}

export const isOpen = ({ status }: TesujiState) => status === 'aiming' || status === 'asking' || status === 'deciding'
export const isDone = ({ status }: Pick<TesujiState, 'status'>) => status === 'right' || status === 'shown'

export const roundOver = (drill: TesujiState) => !!drill.round && isDone(drill) && isLastBoard(drill.round)

export const canHint = ({ status, hint, round }: TesujiState) =>
  !round && (((status === 'picture' || status === 'aiming' || status === 'deciding') && !hint) || (status === 'asking' && hint < MOST_HINTS))
