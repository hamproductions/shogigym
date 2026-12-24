import { useEffect, useMemo } from 'react'
import { InitialPositionSFEN } from 'tsshogi'
import { useSession } from '@/app/hooks/session'
import type { Spar } from '@/app/modes/spar/useSpar'
import { forgetLosses, jobStars, recordLoss, recordStar, recordWin } from '@/data/opponents'
import { QUIET_NAMES } from '@/utils/formation'
import { formationTagsAt, useFormationRules } from '@/utils/formationTags'
import { positionHash } from '@/utils/positionHash'
import { isRivalStart } from './handicap'
import { doneAt, type JobId, type Played } from './jobs'

const WHOLE_LOSS = 10

const castleAt = (sfens: string[], moves: string[], side: Played['side']) =>
  formationTagsAt(sfens, moves, moves.length)[side === 'sente' ? 0 : 1].find(({ name, kind }) => kind === 'castle' && !QUIET_NAMES.includes(name))?.ply

const jobDoneAt = (job: JobId, sfens: string[], moves: string[], side: Played['side']) =>
  job === 'castle' ? castleAt(sfens, moves, side) : doneAt(job, { moves, sfens, side })

export const gameKey = (moves: readonly string[]) => `${moves.length}-${positionHash(moves.join(' '))}`

export function useRivalGame({ rival: opponent, small }: Spar) {
  const { mode, game, sfens, userSide } = useSession()
  const rules = useFormationRules()
  const { start, moves } = game
  const rival = mode === 'spar' && !small && isRivalStart(start) ? opponent : undefined
  const job = start === InitialPositionSFEN.STANDARD ? rival?.job : undefined
  const at = useMemo(() => (job && rules >= 0 ? jobDoneAt(job, sfens, moves, userSide) : undefined), [job, rules, sfens, moves, userSide])
  if (!rival) return undefined
  return { rival, job, start, moves, done: at !== undefined, fresh: at === moves.length, starred: !!jobStars()[rival.id] }
}

export type RivalGame = NonNullable<ReturnType<typeof useRivalGame>>

export function useRivalRecord(game: RivalGame | undefined, outcome: Spar['outcome']) {
  const id = game?.rival.id
  const done = game?.done
  const moves = game?.moves
  const whole = game?.start === InitialPositionSFEN.STANDARD
  useEffect(() => {
    if (id && done) recordStar(id)
  }, [id, done])
  useEffect(() => {
    if (!id || !moves) return
    if (outcome === 'won') {
      forgetLosses(id)
      if (whole) recordWin(id, moves.length)
    } else if (outcome === 'lost' && moves.length >= WHOLE_LOSS) recordLoss(id, gameKey(moves))
  }, [id, moves, outcome, whole])
}
