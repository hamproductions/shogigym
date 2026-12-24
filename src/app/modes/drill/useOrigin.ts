import { useLayoutEffect, useState } from 'react'
import type { Mode } from '@/app/types'

const ORIGIN_KEY = 'joseki-practice:drill-origin:v1'

/** The screen a round of mistakes was started from, kept over a reload. */
export function useOrigin() {
  const [origin, setOriginState] = useState<Mode | undefined>(undefined)
  useLayoutEffect(() => {
    try {
      setOriginState((sessionStorage.getItem(ORIGIN_KEY) as Mode | null) ?? undefined)
    } catch {
      setOriginState(undefined)
    }
  }, [])
  const setOrigin = (mode: Mode | undefined) => {
    setOriginState(mode)
    try {
      if (mode) sessionStorage.setItem(ORIGIN_KEY, mode)
      else sessionStorage.removeItem(ORIGIN_KEY)
    } catch {
      void 0
    }
  }
  return { origin, setOrigin }
}
