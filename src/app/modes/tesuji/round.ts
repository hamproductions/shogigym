import { allQuiet, type QuietItem, type Trick, type TrickItem } from './firstTricks'
import type { Picked } from './pick'
import { tactics, TRICKS_FOR_ROUND } from './progress'

export type SpotBoard = { trick: Trick } & ({ quiet: false; item: TrickItem } | { quiet: true; item: QuietItem })
export type Round = { boards: SpotBoard[]; at: number; right: number }

const LENGTH = 10
const QUIET = 4

function shuffled<T>(items: T[]) {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export const boardOf = ({ boards, at }: Round) => boards[at]
export const isLastBoard = ({ boards, at }: Round) => at === boards.length - 1

const picked = (round: Round): Picked => ({ item: boardOf(round).item, round, guided: false })

export function firstBoard(tricks: Trick[]): Picked {
  const mine = tricks.filter((trick) => tactics().owned.includes(trick.id))
  const known = mine.length >= TRICKS_FOR_ROUND ? mine : tricks
  const still = shuffled(allQuiet())
    .flatMap((item) => known.filter((trick) => trick.id === item.trick).map((trick): SpotBoard => ({ trick, quiet: true, item })))
    .slice(0, QUIET)
  const real = shuffled(known.flatMap((trick) => trick.tiny.map((item): SpotBoard => ({ trick, quiet: false, item })))).slice(0, LENGTH - still.length)
  return picked({ boards: shuffled([...still, ...real]), at: 0, right: 0 })
}

export const nextBoard = (round: Round): Picked | null => (isLastBoard(round) ? null : picked({ ...round, at: round.at + 1 }))
