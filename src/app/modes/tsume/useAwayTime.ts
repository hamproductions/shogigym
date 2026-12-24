import { useEffect, type Dispatch, type SetStateAction } from 'react'
import type { TsumeState } from './state'

export function useAwayTime(on: boolean, setTsume: Dispatch<SetStateAction<TsumeState | null>>) {
  useEffect(() => {
    if (!on) return
    let hiddenAt = 0
    const change = () => {
      if (document.hidden) hiddenAt = Date.now()
      else if (hiddenAt) {
        const away = Date.now() - hiddenAt
        hiddenAt = 0
        setTsume((current) =>
          current && current.endedAt === undefined && current.pausedAt === undefined ? { ...current, startedAt: current.startedAt + away } : current,
        )
      }
    }
    document.addEventListener('visibilitychange', change)
    return () => document.removeEventListener('visibilitychange', change)
  }, [on, setTsume])
}
