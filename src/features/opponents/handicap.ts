import { LADDER } from '@/features/path/ladder'

const rungOf = (start: string) => LADDER.findIndex(({ sfen }) => sfen === start)

export const isRivalStart = (start: string) => rungOf(start) >= 0

export const easierStart = (start: string) => LADDER[rungOf(start) - 1]
