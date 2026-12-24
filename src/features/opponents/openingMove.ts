import { scoreWinRate } from '@/utils/analysis'
import { strategyReply } from '@/utils/book'
import type { Analysis } from '@/utils/engine'
import { applyUsi, colorSide, positionOf } from '@/utils/shogi'
import { plannedMove } from './plannedMove'

const LOOK_MS = 250
const COSTS = 0.09
const POOR = 0.25

type Evaluate = (sfen: string, movetime: number) => Promise<Analysis>
type Opening = { strategy: string; sfen: string; history: readonly string[]; bookPlies: number; planned?: boolean; evaluate?: Evaluate }

const rateOf = ({ candidates: [best] }: Analysis) => (best ? scoreWinRate(best.score) : undefined)

async function worthPlaying(sfen: string, usi: string, evaluate: Evaluate) {
  const next = applyUsi(sfen, usi)
  if (!next) return false
  const now = rateOf(await evaluate(sfen, LOOK_MS))
  const theirs = rateOf(await evaluate(next, LOOK_MS))
  if (now === undefined || theirs === undefined) return true
  return now - (1 - theirs) <= COSTS && (1 - theirs > POOR || now < POOR)
}

function courseMove({ strategy, sfen, history }: Opening) {
  return strategyReply(strategy, colorSide(positionOf(sfen).color), sfen, history.length).catch((error) => {
    console.warn('course not loaded', error)
    return undefined
  })
}

export async function openingMove(opening: Opening): Promise<{ usi: string; note?: string } | undefined> {
  const { strategy, sfen, history, bookPlies, planned = true, evaluate } = opening
  const known = history.length < bookPlies ? await courseMove(opening) : undefined
  if (known) return known
  const usi = planned ? plannedMove(strategy, sfen, history) : undefined
  return usi && (!evaluate || (await worthPlaying(sfen, usi, evaluate))) ? { usi } : undefined
}
