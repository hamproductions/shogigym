import type { PlayOut } from '@/app/modes/lesson/finish/playOut'
import { useFinish } from '@/app/modes/lesson/finish/finishContext'
import { useEngineSupported } from '@/utils/engine'
import { canPlayAgainst } from '@/utils/opponentMove'
import type { PathGame } from './games'

export function playPathGame({ opponent, origin, strength }: Pick<PathGame, 'opponent' | 'origin' | 'strength'>, playOut: PlayOut) {
  playOut(origin, strength, opponent.id)
}

export function usePathGame() {
  const { onPlayOut } = useFinish()
  const supported = useEngineSupported()
  return (game: PathGame) => (onPlayOut && canPlayAgainst(game.strength, supported) ? () => playPathGame(game, onPlayOut) : undefined)
}
