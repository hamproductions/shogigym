import type { PieceType } from 'tsshogi'
import type { Castle } from './castles'
import { canGo, moved, ownBoard, squareNumber, usiOf, type OwnBoard } from './ownBoard'
import { START } from './shape'

export type Way = { type: PieceType; squares: number[] }
export type Plan = { ways: Way[]; order: number[]; shape: [at: number, type: PieceType][] }

const plans = new Map<string, Plan>()

export function planOf({ id, line, shape }: Castle): Plan {
  const known = plans.get(id)
  if (known) return known
  const start = ownBoard(START)
  const ways: Way[] = []
  const order = line.map((usi) => {
    const [from, to] = [squareNumber(usi.slice(0, 2)), squareNumber(usi.slice(2, 4))]
    const way = ways.find(({ squares }) => squares.at(-1) === from)
    if (way) way.squares.push(to)
    else ways.push({ type: start[from]!, squares: [from, to] })
    return way ? ways.indexOf(way) : ways.length - 1
  })
  const plan = { ways, order, shape: Object.entries(shape).map(([usi, type]) => [squareNumber(usi), type] as [number, PieceType]) }
  plans.set(id, plan)
  return plan
}

export const isBuilt = ({ shape }: Plan, board: OwnBoard) => shape.every(([at, type]) => board[at] === type)

function madeSoFar({ ways, shape }: Plan, board: OwnBoard) {
  const taken = new Set<number>()
  const made: number[] = []
  for (const { type, squares } of ways) {
    const at = squares.findLastIndex((square) => board[square] === type && !taken.has(square))
    if (at < 0 && shape.some(([square]) => square === squares.at(-1))) return undefined
    if (at >= 0) taken.add(squares[at])
    made.push(at < 0 ? squares.length - 1 : at)
  }
  return made
}

export function lessonOrder(plan: Plan, board: OwnBoard): string[] | undefined {
  const { ways, order } = plan
  const hopeless = new Set<string>()
  const finish = (made: number[], at: OwnBoard): string[] | undefined => {
    if (isBuilt(plan, at)) return []
    const key = made.join()
    if (hopeless.has(key)) return undefined
    const waiting = order.filter((way, i) => order.slice(0, i).filter((other) => other === way).length >= made[way])
    for (const way of new Set(waiting)) {
      const [from, to] = [ways[way].squares[made[way]], ways[way].squares[made[way] + 1]]
      const rest = canGo(at, from, to) ? finish(made.with(way, made[way] + 1), moved(at, from, to)) : undefined
      if (rest) return [usiOf(from, to), ...rest]
    }
    hopeless.add(key)
    return undefined
  }
  if (isBuilt(plan, board)) return []
  const made = madeSoFar(plan, board)
  return made && finish(made, board)
}
