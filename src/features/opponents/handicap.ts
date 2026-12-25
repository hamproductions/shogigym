import { LADDER } from '@/features/path/ladder'

const rungOf = (start: string) => LADDER.findIndex(({ sfen }) => sfen === start)

export const isRivalStart = (start: string) => rungOf(start) >= 0

export const easierStart = (start: string) => LADDER.slice(0, Math.max(0, rungOf(start))).findLast(({ extra }) => !extra)
