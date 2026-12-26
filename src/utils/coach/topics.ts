import { STRATEGY_PAGES } from '@/data/curriculum'
import type { Weakness } from '@/utils/learning'
import { SETUPS } from '@/utils/model'
import type { Idea } from './ideas'

export type FixRoute = 'tsume' | 'tesuji' | 'lesson'
export const FIX_ROUTE: Partial<Record<Weakness, FixRoute>> = { missedMate: 'tsume', allowedTactic: 'tesuji', openingSlip: 'lesson' }

export const LESSONS: Record<Weakness, string[]> = {
  missedMate: ['basics-mate-words', 'endgame-mate-tesuji'],
  allowedMate: ['basics-attack-defense', 'endgame-tsumero'],
  hangs: ['think-landing', 'basics-value'],
  allowedTactic: ['basics-forks'],
  slippedWin: ['endgame-yose'],
  openingSlip: ['basics-opening'],
  other: [],
}

const TACTICS: Record<string, string> = {
  底歩: 'tesuji-pawn',
  合わせの歩: 'tesuji-pawn',
  焦点の歩: 'tesuji-pawn',
  叩きの歩: 'tesuji-pawn',
  垂れ歩: 'tesuji-pawn',
  ふんどしの桂: 'tesuji-knight',
  吊るし桂: 'tesuji-knight',
  割り打ちの銀: 'tesuji-silver',
  腹銀: 'tesuji-silver',
  肩銀: 'tesuji-silver',
  頭金: 'tesuji-gold',
  尻金: 'tesuji-gold',
  一間竜: 'tesuji-rook',
  王手飛車取り: 'basics-forks',
  王手両取り: 'basics-forks',
  両取り: 'basics-forks',
  両王手: 'endgame-mate-tesuji',
  空き王手: 'endgame-mate-tesuji',
  捨て駒の王手: 'endgame-mate-tesuji',
}

const KINDS: Record<string, string> = {
  mate: 'endgame-mate1',
  mating: 'endgame-mate3',
  evadeTake: 'endgame-defense',
  evadeMove: 'endgame-defense',
  evadeBlock: 'endgame-defense',
  bishopTrade: 'basics-bishop-trade',
  free: 'basics-value',
  winTrade: 'basics-value',
  trade: 'basics-value',
  sacrifice: 'endgame-yose',
  fileOpen: 'ibisha-basics',
  pawnTrade: 'tesuji-pawn',
  pawnGrab: 'tesuji-pawn',
  check: 'endgame-yose',
  cutoff: 'endgame-yose',
  saveMove: 'basics-attack-defense',
  saveGuard: 'basics-attack-defense',
  saveBlock: 'basics-attack-defense',
  attack: 'basics-attack-defense',
  attackFree: 'basics-attack-defense',
  pawnBacked: 'basics-attack-defense',
  pawnRisk: 'basics-value',
  support: 'basics-attack-defense',
  guardFile: 'basics-opening',
  closeFile: 'tesuji-pawn',
  invade: 'endgame-yose',
  pressure: 'basics-attack-defense',
  pressureWins: 'basics-attack-defense',
  breakthrough: 'tesuji-rook',
  promotion: 'tesuji-rook',
  kingHome: 'castles-first',
  kingWalk: 'castles-first',
  kingAway: 'castles-first',
  guardKing: 'castles-first',
  connect: 'castles-first',
  rookPawn: 'ibisha-basics',
  rookPawnContact: 'ibisha-basics',
  openBishop: 'basics-opening',
  closeBishop: 'basics-opening',
  room: 'basics-opening',
  develop: 'basics-opening',
  centre: 'basics-plan',
  reposition: 'basics-plan',
  retreat: 'basics-plan',
  contact: 'basics-middlegame',
  edgeAttack: 'attack-edge',
  edgeEscape: 'castles-first',
  swing: 'taifuri-basics',
  silverClimb: 'bougin-basics',
  knightJump: 'tesuji-knight',
}

const CASTLES: [string, string][] = [
  ['左美濃', 'castles-hidarimino'],
  ['美濃', 'castles-mino'],
  ['矢倉', 'castles-yagura'],
  ['穴熊', 'castles-anaguma'],
  ['舟囲い', 'castles-funa'],
  ['中住まい', 'castles-nakazumai'],
]

export const fixFor = (weakness: Weakness, better: Idea | null | undefined) =>
  ['other', 'openingSlip'].includes(weakness) ? (topicOf(better) ?? LESSONS[weakness][0] ?? null) : LESSONS[weakness][0]

export const topicSetup = (id: string) => SETUPS.find((setup) => setup.id === `lesson-${id}`)

const formationTopic = (name: string) =>
  STRATEGY_PAGES.find((page) => page.name.ja === name || name.endsWith(page.name.ja))?.units[0] ??
  CASTLES.find(([part]) => name.includes(part))?.[1] ??
  'castles-other'

export function topicOf(idea: Idea | null | undefined): string | null {
  if (!idea) return null
  if (idea.tactic) return TACTICS[idea.tactic] ?? null
  if (idea.formation) return formationTopic(idea.formation)
  if (idea.kind === 'swing') return { 8: 'mukai-attack', 7: 'sanken-basics', 6: 'shiken-basics', 5: 'gokigen-basics' }[swingFile(idea)] ?? KINDS.swing
  return KINDS[idea.kind] ?? null
}

const swingFile = (idea: Idea) => {
  const file = Number(idea.values.file)
  return (idea.values.gote ? 10 - file : file) as 5 | 6 | 7 | 8
}
