import { InitialPositionSFEN } from 'tsshogi'
import { practiceDay } from '@/app/daily'
import { loadGames } from '@/app/games'
import { beatenOpponents } from '@/data/opponents'
import type { Text } from '@/data/strategies'
import { savedRecord } from '@/utils/saved'
import { saveText } from '@/utils/saving'

/** `extra` steps are offered, but the game of the day never waits for them. */
export type Rung = { id: string; pieces: number; extra?: Text; sfen: string; unit: string; name: Text }
export type LadderWins = Record<string, string>

const { HANDICAP_8PIECES, HANDICAP_6PIECES, HANDICAP_4PIECES, HANDICAP_2PIECES, HANDICAP_ROOK, HANDICAP_BISHOP, HANDICAP_LANCE, STANDARD } = InitialPositionSFEN

export const LADDER: Rung[] = [
  { id: '8', pieces: 8, sfen: HANDICAP_8PIECES, unit: 'handicap-8', name: { ja: '八枚落ち', en: 'Eight pieces fewer' } },
  { id: '6', pieces: 6, sfen: HANDICAP_6PIECES, unit: 'handicap-6', name: { ja: '六枚落ち', en: 'Six pieces fewer' } },
  { id: '4', pieces: 4, sfen: HANDICAP_4PIECES, unit: 'handicap-4', name: { ja: '四枚落ち', en: 'Four pieces fewer' } },
  { id: '2', pieces: 2, sfen: HANDICAP_2PIECES, unit: 'handicap-2', name: { ja: '二枚落ち', en: 'Two pieces fewer' } },
  {
    id: 'rook',
    pieces: 1,
    extra: { ja: '飛車落ち', en: 'No rook' },
    sfen: HANDICAP_ROOK,
    unit: 'handicap-rook',
    name: { ja: '飛車落ち', en: 'Without the rook' },
  },
  {
    id: 'bishop',
    pieces: 1,
    extra: { ja: '角落ち', en: 'No bishop' },
    sfen: HANDICAP_BISHOP,
    unit: 'handicap-bishop',
    name: { ja: '角落ち', en: 'Without the bishop' },
  },
  {
    id: 'lance',
    pieces: 1,
    extra: { ja: '香落ち', en: 'No lance' },
    sfen: HANDICAP_LANCE,
    unit: 'handicap-lance',
    name: { ja: '香落ち', en: 'Without a lance' },
  },
  { id: '0', pieces: 0, sfen: STANDARD, unit: 'basics-opening', name: { ja: '同じ枚数', en: 'Even game' } },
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
  for (const { id, pieces, sfen } of LADDER) {
    const date = known[id] ?? (pieces ? firstWin(sfen) : beatenOpponents().chick?.date)
    if (date) wins[id] = date
  }
  return wins
}

export function keepLadderWins(wins: LadderWins) {
  if (Object.keys(wins).length === Object.keys(stored()).length) return
  saveText(KEY, JSON.stringify(wins))
}

export const nextRung = (wins: LadderWins) => LADDER.find(({ id, extra }) => !extra && !wins[id])
