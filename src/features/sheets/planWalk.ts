import { MoveType, Piece, PieceType, movableDirections, resolveMoveType, type Color, type Square } from 'tsshogi'

export type Step = { from: Square; to: Square; type: PieceType }
export type Walk = Step & { /** One arrow for each move on the way. */ arrows: string[] }
export type Pieces = Map<string, PieceType>

const far = (a: Square, b: Square) => (a.file - b.file) ** 2 + (a.rank - b.rank) ** 2

function reach(piece: Piece, from: Square, pieces: Pieces) {
  return movableDirections(piece).flatMap((direction) => {
    const squares: Square[] = []
    for (let to = from.neighbor(direction); to.valid && !pieces.has(to.usi); to = to.neighbor(direction)) {
      squares.push(to)
      if (resolveMoveType(piece, direction) !== MoveType.LONG) break
    }
    return squares
  })
}

function arrowsFor({ from, to, type }: Step, pieces: Pieces, color: Color) {
  const piece = new Piece(color, type)
  const ways = new Map<string, string[]>([[from.usi, []]])
  const queue = [from]
  for (const at of queue) {
    const way = ways.get(at.usi)!
    if (at.equals(to)) return way
    for (const next of reach(piece, at, pieces).sort((a, b) => far(a, to) - far(b, to))) {
      if (ways.has(next.usi)) continue
      ways.set(next.usi, [...way, `${at.usi}${next.usi}`])
      queue.push(next)
    }
  }
  return undefined
}

function inOrder(groups: Step[][], start: Pieces, color: Color): Walk[][] | undefined {
  const pieces = new Map(start)
  const walked: Walk[][] = []
  let waiting: Step[] = []
  for (const group of groups) {
    const left = [...group, ...waiting]
    const made: Walk[] = []
    for (let i = 0; i < left.length; i++) {
      const arrows = arrowsFor(left[i], pieces, color)
      if (!arrows) continue
      const [step] = left.splice(i, 1)
      pieces.delete(step.from.usi)
      pieces.set(step.to.usi, step.type)
      made.push({ ...step, arrows })
      i = -1
    }
    waiting = left
    if (made.length) walked.push(made)
  }
  return waiting.length ? undefined : walked
}

const moves = (groups: Walk[][]) => groups.flat().reduce((sum, { arrows }) => sum + arrows.length, 0)

/** Every group as real moves over empty squares. A piece that is blocked waits for the group that clears its way. */
export function walkThrough(groups: Step[][], start: Pieces, color: Color): Walk[][] | undefined {
  const king = groups.findIndex((group) => group.some(({ type }) => type === PieceType.KING))
  const generals = groups.findLastIndex((group) => group.some(({ type }) => type === PieceType.GOLD || type === PieceType.SILVER))
  const orders = [groups]
  if (king >= 0 && generals > king)
    orders.push([...groups.slice(0, king), ...groups.slice(king + 1, generals + 1), groups[king], ...groups.slice(generals + 1)])
  return orders
    .flatMap((order) => {
      const walked = inOrder(order, start, color)
      return walked ? [walked] : []
    })
    .toSorted((a, b) => moves(a) - moves(b) || b.length - a.length)
    .at(0)
}

/** Which piece goes where: the pairing with the shortest ways. */
export function pairUp(left: Square[], reached: Square[]): { from: Square; to: Square }[] {
  if (!reached.length) return []
  const [to, ...rest] = reached
  const cost = (pairs: { from: Square; to: Square }[]) =>
    pairs.reduce((sum, pair) => sum + Math.max(Math.abs(pair.from.file - pair.to.file), Math.abs(pair.from.rank - pair.to.rank)), 0)
  return left
    .map((from) => [
      { from, to },
      ...pairUp(
        left.filter((square) => square !== from),
        rest,
      ),
    ])
    .toSorted((a, b) => cost(a) - cost(b))[0]
}
