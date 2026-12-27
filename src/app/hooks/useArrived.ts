import { useEffect, useState } from 'react'

const LIMIT = 4000

export function useArrived(there: boolean, preparing: boolean) {
  const [phase, setPhase] = useState<'starting' | 'slow' | 'ready'>('starting')
  const arrived = there || phase === 'ready' || (phase === 'slow' && !preparing)
  if (arrived && phase !== 'ready') setPhase('ready')
  useEffect(() => {
    if (phase !== 'starting') return
    const timer = window.setTimeout(() => setPhase('slow'), LIMIT)
    return () => window.clearTimeout(timer)
  }, [phase])
  return { arrived, skippable: preparing && phase !== 'starting' }
}
