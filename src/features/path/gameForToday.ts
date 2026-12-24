import { getSettings } from '@/appearance/settings'
import { SMALL_GAMES, smallGameForToday } from '@/app/modes/lesson/finish/smallGames'
import { practiceDay } from '@/app/daily'
import { isFinished } from '@/app/path'
import type { Level } from '@/app/types'
import { finishedChapters } from '@/data/curriculum'
import { OPPONENTS, beatenOpponents } from '@/data/opponents'
import { opponentById, rivalGame, rungGame, smallPathGame, type PathGame } from './games'
import { ladderWins, nextRung } from './ladder'
import { stationsOf, waitingRival } from './stations'

const playedBefore = () => SMALL_GAMES.filter(({ after }) => isFinished([after])).at(-1)

const strongestBeaten = () => {
  const beaten = beatenOpponents()
  return OPPONENTS.findLast(({ id }) => beaten[id])
}

export function gameForToday(level: Level): PathGame | undefined {
  const fresh = smallGameForToday()
  const stations = stationsOf(level, getSettings().mainStrategy, finishedChapters())
  const [rules, ...later] = stations
  if (!rules.ready) {
    const small = fresh ?? playedBefore()
    return small && smallPathGame(small)
  }
  const ready = later.map(waitingRival).find((opponent) => opponent)
  if (ready) return rivalGame(ready)
  const wins = ladderWins()
  const rung = nextRung(wins)
  const climbedToday = Object.values(wins).includes(practiceDay())
  if (rung && !(fresh && climbedToday)) return rungGame(rung)
  if (fresh) return smallPathGame(fresh)
  const now = stations.find(({ state }) => state === 'current')
  const next = now && now.done * 2 >= now.total ? now.rivals.find(({ win }) => !win)?.opponent : undefined
  return rivalGame(next ?? strongestBeaten() ?? opponentById('chick'))
}
