import { recordTask, taskRecords } from '@/app/modes/lesson/tasks/records'
import { CASTLES, type Castle } from './castles'

export const ROUNDS = [1, 2, 3] as const
export type Round = (typeof ROUNDS)[number]

const keyOf = ({ id }: Castle) => `castle:${id}`

export const castleStars = (castle: Castle) => taskRecords()[keyOf(castle)] ?? 0

export const keepStars = (castle: Castle, stars: number) => recordTask(keyOf(castle), stars)

export const firstRound = (castle: Castle) => Math.min(3, castleStars(castle) + 1) as Round

export function nextCastle(after?: Castle, among = CASTLES) {
  const from = after ? among.indexOf(after) + 1 : 0
  return [...among.slice(from), ...among.slice(0, from)].find((castle) => castle !== after && castleStars(castle) < 3)
}

export const builtCastles = () => CASTLES.filter((castle) => castleStars(castle) > 0)
