import { useEffect, useState } from 'react'

export function useTransient<T>(ms: number | ((value: T) => number)) {
  const [value, setValue] = useState<T | null>(null)
  useEffect(() => {
    if (!value) return
    const timer = setTimeout(() => setValue(null), typeof ms === 'function' ? ms(value) : ms)
    return () => clearTimeout(timer)
  }, [value, ms])
  return [value, setValue] as const
}
