import type { SheetBoard } from '@/features/sheets/types'
import { MATE_GROUPS, isFinished } from './firstMates'
import { foundMates } from './problems'

export function hasMateStar({ sfen }: SheetBoard) {
  const group = MATE_GROUPS.find(({ picture }) => picture === sfen)
  return !!group && isFinished(group, foundMates())
}
