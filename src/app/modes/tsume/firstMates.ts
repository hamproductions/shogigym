import first from '@/data/tsume-first.json'
import type { Problem } from './problems'

export type MateGroup = { id: string; picture?: string; puzzles: Problem[] }

export const MATE_GROUPS: MateGroup[] = first.map(({ id: group, picture, puzzles }) => ({
  id: group,
  picture,
  puzzles: puzzles.map(({ id, sfen, answer }) => ({ id, mate: 1, sfen, pv: [answer], group })),
}))

export const FIRST_MATES = MATE_GROUPS.flatMap(({ puzzles }) => puzzles)

export const isMixed = (group: string) => group.startsWith('mix')

export const groupOf = (problem: string) => MATE_GROUPS.find(({ puzzles }) => puzzles.some(({ id }) => id === problem))

export function placeOf(problem: string) {
  const puzzles = groupOf(problem)?.puzzles ?? []
  return { at: puzzles.findIndex(({ id }) => id === problem) + 1, total: puzzles.length }
}

export const isFinished = ({ puzzles }: MateGroup, found: Set<string>) => puzzles.every(({ id }) => found.has(id))

export function nextInGroup(problem: string): Problem | undefined {
  const puzzles = groupOf(problem)?.puzzles ?? []
  return puzzles[puzzles.findIndex(({ id }) => id === problem) + 1]
}

function nextOpen({ puzzles }: MateGroup, found: Set<string>, after?: string) {
  const start = puzzles.findIndex(({ id }) => id === after) + 1
  return [...puzzles.slice(start), ...puzzles.slice(0, start)].find(({ id }) => id !== after && !found.has(id))
}

export function nextFirstMate(found: Set<string>, after?: string): Problem | undefined {
  const current = after === undefined ? undefined : groupOf(after)
  for (const group of current ? [current, ...MATE_GROUPS] : MATE_GROUPS) {
    const next = nextOpen(group, found, after)
    if (next) return next
  }
  return undefined
}
