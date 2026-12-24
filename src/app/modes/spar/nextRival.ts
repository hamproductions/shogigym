import { unbeatenAfter, type Opponent } from '@/data/opponents'

export const nextRival = (now: Opponent | undefined) => now && unbeatenAfter(now.id)
