import type { PieceType } from 'tsshogi'
import type { Castle } from './castles'
import { isBuilt, lessonOrder, planOf, type Plan } from './lessonOrder'
import { canGo, moved, movesOf, ownBoard, raysOf, squareNumber, usiOf, type OwnBoard } from './ownBoard'
import { START } from './shape'
import { FAR, stepsLeft } from './stepsLeft'

type Node = { board: OwnBoard; line: string[] }

const QUICK_SEARCH = 200
const LAST_SEARCH = 4000

const ends = (usi: string) => [squareNumber(usi.slice(0, 2)), squareNumber(usi.slice(2, 4))]

function* neighbours({ board, line }: Node, seen: Set<string>, mayMove: (type: PieceType, at: number) => boolean) {
  for (const [from, to] of movesOf(board, mayMove)) {
    const next = moved(board, from, to)
    const key = next.join()
    if (seen.has(key)) continue
    seen.add(key)
    yield { board: next, line: [...line, usiOf(from, to)] }
  }
}

function search(plan: Plan, board: OwnBoard, limit = QUICK_SEARCH) {
  const home = ownBoard(START)
  const targets = new Map(plan.shape)
  const needed = new Set(targets.values())
  const seen = new Set([board.join()])
  const open: Node[][] = [[{ board, line: [] }]]
  for (let tries = 0; tries < limit; tries++) {
    const node = open.find((list) => list?.length)?.pop()
    if (!node) return undefined
    const rest = lessonOrder(plan, node.board)
    if (rest) return [...node.line, ...rest]
    for (const next of neighbours(node, seen, (type, square) => needed.has(type) || targets.has(square) || home[square] !== type)) {
      const left = stepsLeft(plan, next.board)
      if (left < FAR) (open[next.line.length + 2 * left] ??= []).push(next)
    }
  }
  return undefined
}

function play(board: OwnBoard, way: string[]) {
  let at = board
  const line = way.filter((usi) => {
    const [from, to] = ends(usi)
    const works = canGo(at, from, to)
    if (works) at = moved(at, from, to)
    return works
  })
  return { board: at, line }
}

function walkBack(board: OwnBoard, usi: string) {
  const [target, start] = ends(usi)
  const type = board[start]
  const lines = new Map<number, string[]>(type ? [[start, []]] : [])
  for (const [at, line] of lines) {
    if (at === target) return line
    for (const ray of raysOf(type!)[at])
      for (const to of ray) {
        if (board[to] && to !== start) break
        if (!lines.has(to)) lines.set(to, [...line, usiOf(at, to)])
      }
  }
  return undefined
}

function makeRoom(board: OwnBoard, usi: string) {
  const strayed = ends(usi)[1]
  for (const [from, to] of movesOf(board, (_, at) => at !== strayed)) {
    const aside = usiOf(from, to)
    const back = walkBack(moved(board, from, to), usi)
    const home = back && walkBack(play(board, [aside, ...back]).board, aside)
    if (home) return [aside, ...back, ...home]
  }
  return undefined
}

function detour(plan: Plan, board: OwnBoard, before: string[], usi: string) {
  for (const later of [...before.keys(), before.length]) {
    const first = play(board, before.slice(0, later))
    const back = walkBack(first.board, usi) ?? makeRoom(first.board, usi)
    const { board: end, line } = play(first.board, [...(back ?? []), ...before.slice(later)])
    if (isBuilt(plan, end)) return [...first.line, ...line]
  }
  return undefined
}

export const wayHome = (castle: Castle, sfen: string): string[] | undefined => search(planOf(castle), ownBoard(sfen))

export function wayAfter(castle: Castle, before: string[] | undefined, usi: string, sfen: string): string[] | undefined {
  if (before?.[0] === usi) return before.slice(1)
  const plan = planOf(castle)
  const board = ownBoard(sfen)
  const found = search(plan, board)
  const known = before && detour(plan, board, before, usi)
  if (found && known) return known.length < found.length ? known : found
  return found ?? known ?? search(plan, board, LAST_SEARCH)
}
