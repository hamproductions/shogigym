import { inCheck, legalSteps, parse, play, steps, usiOf, type Board } from '../src/app/modes/tesuji/exchange'

const keyOf = ({ cells, hands }: Board, plies: number) => `${plies}|${cells.map((cell) => cell ?? '').join(',')}|${JSON.stringify(hands)}`

/** Exact answers to "does this check force mate within so many moves", every reply included. Gives up (null) after `budget` positions. */
export class MateSolver {
  private seen = new Map<string, boolean>()
  private left: number

  constructor(budget = Infinity) {
    this.left = budget
  }

  private mates(board: Board, plies: number): boolean {
    const key = keyOf(board, plies)
    const known = this.seen.get(key)
    if (known !== undefined) return known
    if (--this.left < 0) throw new RangeError('budget')
    const found = this.checks(board).some(({ next, pawnDrop }) => this.mated(next, plies - 1, pawnDrop))
    this.seen.set(key, found)
    return found
  }

  private checks(board: Board) {
    return steps(board, false).flatMap((step) => {
      const [next] = play(board, step)
      const good = inCheck(next, next.turn) && !inCheck(next, board.turn)
      return good ? [{ usi: usiOf(step), next, pawnDrop: step.from < 0 && step.piece === 'P' }] : []
    })
  }

  private mated(board: Board, plies: number, pawnDrop: boolean): boolean {
    const replies = legalSteps(board)
    if (!replies.length) return !pawnDrop
    return plies >= 2 && replies.every((reply) => this.mates(play(board, reply)[0], plies - 1))
  }

  /** Every first move that mates within `plies`, or null when the budget ran out. */
  firstMoves(sfen: string, plies: number): string[] | null {
    try {
      return this.checks(parse(sfen))
        .filter(({ next, pawnDrop }) => this.mated(next, plies - 1, pawnDrop))
        .map(({ usi }) => usi)
    } catch (error) {
      if (error instanceof RangeError) return null
      throw error
    }
  }
}
