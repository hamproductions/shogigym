import { useState } from 'react'
import { useSession } from '@/app/hooks/session'
import type { Picture } from './picture'

export type Shown = { id: string; picture: Picture }

export function useShown() {
  const { mode, course } = useSession()
  const [shown, setShown] = useState<Shown | null>(null)
  return {
    shown,
    bigBoard: mode === 'lesson' && !course,
    show: (id: string, picture: Picture) => setShown({ id, picture }),
    close: () => setShown(null),
    toggle: (id: string, picture: Picture) => setShown((current) => (current?.id === id ? null : { id, picture })),
  }
}

export type Board = ReturnType<typeof useShown>
