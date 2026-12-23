import { useEffect, useState } from 'react'

const LIMIT = 4000

export function useArrived(there: boolean) {
  const [arrived, setArrived] = useState(false)
  if (there && !arrived) setArrived(true)
  useEffect(() => {
    const timer = window.setTimeout(() => setArrived(true), LIMIT)
    return () => window.clearTimeout(timer)
  }, [])
  return arrived
}
