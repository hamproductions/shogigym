import { useEffect, useState } from 'react'

export function useWaited(ms: number, waiting: boolean) {
  const [long, setLong] = useState(false)
  useEffect(() => {
    if (!waiting) return
    const timer = setTimeout(() => setLong(true), ms)
    return () => {
      clearTimeout(timer)
      setLong(false)
    }
  }, [ms, waiting])
  return waiting && long
}
