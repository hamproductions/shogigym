import { useEffect, useState } from 'react'
import { newPlayer, onArrival } from '@/personal/visit'
import type { Level } from '@/app/types'
import { useHydrated } from '@/utils/hydrated'

const LEVEL_KEY = 'joseki-practice:level:v1'

function storedLevel() {
  try {
    return localStorage.getItem(LEVEL_KEY)
  } catch {
    return undefined
  }
}

export const savedLevel = (): Level => (storedLevel() === 'rules' ? 'rules' : 'new')

export function useLevel(openingLink: boolean) {
  const [level, setLevelState] = useState<Level>(savedLevel)
  const [undecided, setUndecided] = useState(newPlayer)
  if (openingLink && undecided !== false) setUndecided(false)
  useEffect(() => {
    if (undecided !== false) return onArrival(setUndecided)
  }, [undecided])
  const [guide, setGuide] = useState(false)
  const hydrated = useHydrated()
  const setLevel = (next: Level) => {
    setUndecided(false)
    setLevelState(next)
    try {
      localStorage.setItem(LEVEL_KEY, next)
    } catch (error) {
      console.warn('level not persisted', error)
    }
  }
  const finishWelcome = () => {
    setGuide(false)
    setLevel(level)
  }
  return {
    level,
    previewLevel: (next: Level) => (undecided ? setLevelState(next) : setLevel(next)),
    setLevel,
    welcome: hydrated && undecided === true,
    checkingVisit: undecided === undefined,
    finishWelcome,
    guide,
    openGuide: () => setGuide(true),
    closeGuide: () => setGuide(false),
  }
}

export type Levels = ReturnType<typeof useLevel>

export function useStartedByMove({ welcome, finishWelcome }: Pick<Levels, 'welcome' | 'finishWelcome'>, moves: number) {
  useEffect(() => {
    if (welcome && moves > 0) finishWelcome()
  }, [welcome, moves]) // eslint-disable-line react-hooks/exhaustive-deps
}
