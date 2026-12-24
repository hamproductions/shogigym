import { useEffect } from 'react'
import { keepLadderWins, ladderWins } from './ladder'

export function useLadder() {
  const wins = ladderWins()
  useEffect(() => keepLadderWins(wins))
  return wins
}
