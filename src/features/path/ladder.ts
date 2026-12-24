import { InitialPositionSFEN } from 'tsshogi'
import { practiceDay } from '@/app/daily'
import { loadGames } from '@/app/games'
import { beatenOpponents } from '@/data/opponents'
import type { Text } from '@/data/strategies'
import { savedRecord } from '@/utils/saved'
import { saveText } from '@/utils/saving'

export type Rung = { pieces: number; sfen: string; unit: string; name: Text }
export type LadderWins = Record<number, string>

const { HANDICAP_8PIECES, HANDICAP_6PIECES, HANDICAP_4PIECES, HANDICAP_2PIECES, STANDARD } = InitialPositionSFEN

export const LADDER: Rung[] = [
  { pieces: 8, sfen: HANDICAP_8PIECES, unit: 'handicap-8', name: { ja: '八枚落ち', en: 'Eight pieces fewer' } },
  { pieces: 6, sfen: HANDICAP_6PIECES, unit: 'handicap-6', name: { ja: '六枚落ち', en: 'Six pieces fewer' } },
  { pieces: 4, sfen: HANDICAP_4PIECES, unit: 'handicap-4', name: { ja: '四枚落ち', en: 'Four pieces fewer' } },
  { pieces: 2, sfen: HANDICAP_2PIECES, unit: 'handicap-2', name: { ja: '二枚落ち', en: 'Two pieces fewer' } },
  { pieces: 0, sfen: STANDARD, unit: 'basics-opening', name: { ja: '同じ枚数', en: 'Even game' } },
]

const KEY = 'joseki-practice:ladder:v1'

function stored(): LadderWins {
  return savedRecord(KEY)
}

function firstWin(sfen: string) {
  const wins = loadGames().filter((game) => game.vsAi && game.start === sfen && game.result === 'win')
  return wins.length ? practiceDay(Math.min(...wins.map(({ savedAt }) => savedAt))) : undefined
}

export function ladderWins(): LadderWins {
  const known = stored()
  const wins = { ...known }
  for (const { pieces, sfen } of LADDER) {
    const date = known[pieces] ?? (pieces ? firstWin(sfen) : beatenOpponents().chick?.date)
    if (date) wins[pieces] = date
  }
  return wins
}

export function keepLadderWins(wins: LadderWins) {
  if (Object.keys(wins).length === Object.keys(stored()).length) return
  saveText(KEY, JSON.stringify(wins))
}

export const nextRung = (wins: LadderWins) => LADDER.find(({ pieces }) => !wins[pieces])
