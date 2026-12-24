import { InitialPositionSFEN } from 'tsshogi'
import type { AiStrength } from '@/appearance/settings'
import { EASIEST, smallOrigin, type PlayOrigin } from '@/app/modes/lesson/finish/playOut'
import { smallGameRecord, type SmallGame } from '@/app/modes/lesson/finish/smallGames'
import { OPPONENTS, beatenOpponents, type Opponent } from '@/data/opponents'
import type { Text } from '@/data/strategies'
import type { SheetBoard } from '@/features/sheets/types'
import type { Rung } from './ladder'

export type PathGame = {
  id: string
  name: Text
  about: Text
  board: SheetBoard
  opponent: Opponent
  strength: AiStrength
  origin: PlayOrigin
  won?: string
}

const { STANDARD } = InitialPositionSFEN
const CHICK = OPPONENTS[0]

const origin = (sfen: string, goal: PlayOrigin['goal'], title: Text): PlayOrigin => ({ sfen, side: 'sente', goal, courseId: '', title })

export const opponentById = (id: string) => OPPONENTS.find((opponent) => opponent.id === id)!

export function rivalGame(opponent: Opponent): PathGame {
  const { id, name, watch, board, strength, aiStrategy } = opponent
  return {
    id,
    name,
    about: watch,
    board: { sfen: board.sfen, theirs: board.move ? [board.move] : undefined },
    opponent,
    strength,
    origin: { ...origin(STANDARD, 'first', name), aiStrategy },
    won: beatenOpponents()[id]?.date,
  }
}

const FEWER: Text = {
  ja: 'ひよこの駒を、少なくして始めます。駒の少ないひよこが先に指します。',
  en: 'Chick starts with fewer pieces, and Chick moves first.',
}

export function rungGame({ pieces, sfen, name }: Rung, won?: string): PathGame {
  if (!pieces) return { ...rivalGame(CHICK), won }
  return {
    id: `ladder-${pieces}`,
    name,
    about: FEWER,
    board: { sfen, crop: [9, 1, 1, 3] },
    opponent: CHICK,
    strength: EASIEST,
    origin: origin(sfen, 'win', name),
    won,
  }
}

export const smallPathGame = (game: SmallGame): PathGame => ({
  id: game.id,
  name: game.name,
  about: game.about,
  board: game.picture,
  opponent: CHICK,
  strength: EASIEST,
  origin: smallOrigin(game),
  won: smallGameRecord(game).won ? 'won' : undefined,
})
