import { useEffect, useRef, useState } from 'react'
import { useSession } from '@/app/hooks/session'
import type { Picture } from './picture'

export type Shown = { id: string; picture: Picture }

export function useShown() {
  const { mode, course, sourceMarks } = useSession()
  const bigBoard = mode === 'lesson' && !course
  const root = useRef<HTMLElement>(null)
  const [shown, setShown] = useState<Shown | null>(null)
  useEffect(() => {
    const notebook = root.current
    const toggle = ({ target }: Event) => {
      if (!(target instanceof HTMLDetailsElement)) return
      if (target.open) target.scrollIntoView({ block: 'nearest' })
      else if (target.querySelector('li[data-open]')) setShown(null)
    }
    notebook?.addEventListener('toggle', toggle, true)
    return () => notebook?.removeEventListener('toggle', toggle, true)
  }, [])
  useEffect(() => {
    if (!shown || (bigBoard && !sourceMarks)) return
    const id = requestAnimationFrame(() => root.current?.querySelector('li[data-open], [data-recall]')?.scrollIntoView({ block: 'start' }))
    return () => cancelAnimationFrame(id)
  }, [shown, bigBoard, sourceMarks])
  return {
    root,
    shown,
    bigBoard,
    show: (id: string, picture: Picture) => setShown({ id, picture }),
    close: () => setShown(null),
    toggle: (id: string, picture: Picture) => setShown((current) => (current?.id === id ? null : { id, picture })),
  }
}

export type Board = ReturnType<typeof useShown>
