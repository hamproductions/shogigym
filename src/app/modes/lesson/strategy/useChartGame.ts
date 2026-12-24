import { InitialPositionSFEN } from 'tsshogi'
import { opponentAt } from '@/data/opponents'
import type { Text } from '@/data/strategies'
import { playPathGame } from '@/features/path/usePathGame'
import { hasStrategyCourses } from '@/utils/book'
import { useEngineSupported } from '@/utils/engine'
import { canPlayAgainst } from '@/utils/opponentMove'
import { otherSide, type Side } from '@/utils/shogi'
import { useFinish } from '../finish/finishContext'
import { opponentFor } from '../finish/playOut'

type ChartGame = { title: Text; side: Side; rival?: string; own?: string[] }

/** A whole game from the start position: the learner on the side of the chart, the opponent with the opening of the branch, never with the one the learner tries. */
export function useChartGame() {
  const { level, onPlayOut } = useFinish()
  const supported = useEngineSupported()
  const strength = opponentFor(level)
  if (!onPlayOut || !canPlayAgainst(strength, supported)) return undefined
  return ({ title, side, rival, own = [] }: ChartGame) => {
    const opponent = opponentAt(strength)
    const usual = !own.includes(opponent.aiStrategy) && hasStrategyCourses(opponent.aiStrategy, otherSide(side)) ? opponent.aiStrategy : ''
    playPathGame(
      { opponent, strength, origin: { sfen: InitialPositionSFEN.STANDARD, side, goal: 'first', courseId: '', title, aiStrategy: rival ?? usual } },
      onPlayOut,
    )
  }
}
