import { useEffect, useRef, useState } from 'react'

export function useVisible<Target extends Element>() {
  const ref = useRef<Target>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (visible || !ref.current) return
    const observer = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && setVisible(true), { rootMargin: '200px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [visible])
  return [ref, visible] as const
}
