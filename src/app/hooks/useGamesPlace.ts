import { useEffect, useState } from 'react'
import { myGames } from '@/app/games'
import type { Tab } from '@/app/types'
import type { BoardSession } from './useBoardSession'

type Place = { session: BoardSession; reviewing: boolean; silent: boolean; setTab: (tab: Tab) => void }

export function useGamesPlace({ session, reviewing, silent, setTab }: Place) {
  const { mode, game, sfen } = session
  const [asked, setAsked] = useState(false)
  const [shownAt, setShownAt] = useState<string | null>(null)
  useEffect(() => {
    if (!asked) return
    setAsked(false)
    if (mode !== 'analyze' || reviewing) return
    setTab('coach')
    setShownAt(sfen)
  }, [asked, mode, reviewing, sfen, setTab])
  const listed = mode === 'analyze' && !reviewing && (!game.moves.length || silent || shownAt === sfen)
  return { count: listed ? myGames().length : 0, ask: () => setAsked(true) }
}
