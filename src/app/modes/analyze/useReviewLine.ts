import { useMemo } from 'react'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Game } from '@/app/types'
import { linePositions } from '@/utils/coach/moments'

const text = (moves: string[]) => moves.join(' ')

/** The game a review talks about. A variation tried on the board does not change it. */
export function useReviewLine(session: BoardSession, reviewed: Game) {
  const { game, sfens, cursor } = session
  const same = game.start === reviewed.start && text(game.moves) === text(reviewed.moves)
  const positions = useMemo(() => (same ? sfens : linePositions(reviewed)), [same, sfens, reviewed])
  const onLine = same || text(game.moves.slice(0, cursor)) === text(reviewed.moves.slice(0, cursor))
  return {
    game: reviewed,
    sfens: positions,
    /** Where the board stands in the game, -1 inside a variation. */
    ply: onLine ? cursor : -1,
    show: (ply: number) => {
      session.exitPreview()
      if (!same) session.setGame(reviewed)
      session.setCursor(ply)
    },
  }
}
