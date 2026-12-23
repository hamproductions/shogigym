import type { ImmutablePosition } from 'tsshogi'

const placement = (sfen: string) => sfen.replace(/ [bw] (\S+).*/, ' $1')

export function steppedMove(prev: ImmutablePosition, position: ImmutablePosition, usi?: string) {
  if (!usi) return null
  const next = prev.clone()
  const move = next.createMoveByUSI(usi)
  if (!move || !next.doMove(move) || placement(next.sfen) !== placement(position.sfen)) return null
  return { capture: !!move.capturedPieceType }
}
