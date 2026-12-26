import { createContext, useContext } from 'react'
import type { SmallReview } from '@/features/small-games/useSmallReview'
import type { BoardSession } from './useBoardSession'

export const SessionContext = createContext<(BoardSession & { smallReview: SmallReview }) | null>(null)

export function useSession() {
  const session = useContext(SessionContext)
  if (!session) throw new Error('useSession outside SessionContext')
  return session
}

export const useFlipped = () => useContext(SessionContext)?.flipped ?? false
