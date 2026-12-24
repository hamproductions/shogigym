import { useState } from 'react'
import { gameChoice, loadGames, type GameChoice } from '@/app/games'
import type { AnalyzeGames } from './useAnalyzeGames'

/** The open game's trends choice. Picking a side saves the game (if needed) and counts it; Study leaves it out. */
export function useGameChoice(games: AnalyzeGames): [GameChoice | null, (choice: GameChoice) => void] {
  const [, bump] = useState(0)
  const now = loadGames().find((g) => g.id === games.slotId)
  const choose = (choice: GameChoice) => {
    if (!now && choice === 'study') return
    if (!now) games.saveSlot(choice)
    games.chooseSide(choice)
    bump((n) => n + 1)
  }
  return [now ? gameChoice(now) : null, choose]
}
