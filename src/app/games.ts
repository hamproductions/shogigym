import type { DetectionPreset, DetectionResult } from '@/utils/formationTags'
import type { Tree } from './tree'
import { savedList } from '@/utils/saved'
import { saveText } from '@/utils/saving'
import { colorSide } from '@/utils/shogi'

export type GameResult = 'win' | 'loss' | 'draw' | 'resigned' | 'time'

export type StoredGame = {
  id: string
  title: string
  savedAt: number
  start: string
  moves: string[]
  detectionPreset?: DetectionPreset
  detectionResult?: DetectionResult
  tree?: Tree
  userSide: 'sente' | 'gote'
  /** What the imported record said besides its moves. */
  notes?: { title: string; comments: string[]; ending?: string }
  /** Player names from the imported record, when it had them. */
  players?: { sente?: string; gote?: string }
  result?: GameResult
  vsAi?: boolean
  /** 'mine' feeds cross-game trends; 'study' (imports, pro games) stays out of them. Defaults to mine for games played here. */
  role?: GameRole
}

export type GameRole = 'mine' | 'study'
export type GameChoice = 'sente' | 'gote' | 'study'
export const gameRole = (g: StoredGame): GameRole => g.role ?? (g.vsAi ? 'mine' : 'study')

const KEY = 'joseki-practice:games:v1'
let cachedText: string | null | undefined
let cachedGames: StoredGame[] = []

export function loadGames(): StoredGame[] {
  try {
    const text = localStorage.getItem(KEY)
    if (text !== cachedText) {
      const saved = JSON.parse(text ?? '[]')
      cachedGames = Array.isArray(saved) ? saved.filter((game) => Array.isArray(game?.moves)) : []
      cachedText = text
    }
    return cachedGames
  } catch {
    return []
  }
}

const MERGED_KEY = 'joseki-practice:games-merged:v1'
const SURELY_ONE_GAME = 10

function goesOn(older: StoredGame, newer: StoredGame) {
  if (!older.vsAi || !newer.vsAi || older.start !== newer.start || older.userSide !== newer.userSide) return false
  const before = older.moves.join(' ')
  const after = newer.moves.join(' ')
  return before === after || (!older.result && older.moves.length >= SURELY_ONE_GAME && after.startsWith(`${before} `))
}

export function mergeCopies() {
  if (savedList(MERGED_KEY).length) return
  const games = loadGames()
  const kept: StoredGame[] = []
  for (const game of [...games].reverse()) {
    const at = kept.findIndex((older) => goesOn(older, game))
    const [older] = at < 0 ? [] : kept.splice(at, 1)
    kept.push(older ? { ...game, title: older.title, savedAt: older.savedAt, result: game.result ?? older.result } : game)
  }
  if (kept.length === games.length || write(kept.reverse())) saveText(MERGED_KEY, '[1]')
}

export const myGames = () => loadGames().filter((game) => gameRole(game) === 'mine')

export const storedGame = (start: string, moves: string[]) => {
  const line = moves.join(' ')
  return loadGames().find((game) => game.start === start && game.moves.join(' ') === line)
}

const LOST: GameResult[] = ['loss', 'resigned', 'time']

/** The result for the learner; a pasted record tells only who won. */
export function resultOf({ result, detectionResult, userSide }: StoredGame): GameResult | undefined {
  if (!result && detectionResult?.drawn) return 'draw'
  if (result || detectionResult?.winner === undefined) return result
  return colorSide(detectionResult.winner) === userSide ? 'win' : 'loss'
}

export function outcomeOf(game?: Pick<StoredGame, 'result'>): 'won' | 'lost' | 'drawn' | undefined {
  if (!game?.result) return undefined
  if (game.result === 'draw') return 'drawn'
  return LOST.includes(game.result) ? 'lost' : 'won'
}

function write(games: StoredGame[]) {
  const text = JSON.stringify(games)
  if (!saveText(KEY, text)) return false
  cachedText = text
  cachedGames = games
  return true
}

export function storeGame(game: StoredGame) {
  return write([game, ...loadGames().filter((g) => g.id !== game.id)])
}

/** Changes a stored game where it stands in the list. */
export const updateGame = (id: string, patch: Partial<StoredGame>) => write(loadGames().map((game) => (game.id === id ? { ...game, ...patch } : game)))

export function setGameRole(id: string, role: GameRole, userSide?: 'sente' | 'gote') {
  write(loadGames().map((g) => (g.id === id ? { ...g, role, ...(userSide && !g.vsAi ? { userSide } : {}) } : g)))
}

export function deleteGame(id: string) {
  write(loadGames().filter((g) => g.id !== id))
}

export const gameChoice = (g: StoredGame): GameChoice => (gameRole(g) === 'study' ? 'study' : g.userSide)
