import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import type { Position } from 'tsshogi'
import { HAND_ORDER, legalTargets, promotionOptions } from '../src/utils/shogi'
import { openEngine } from './lessons/engine.mjs'

type Node = { sfen: string; branches: { child?: Node }[] }
export type Scored = { usi: string; score: number }

export const MATE = 30000
const NODES = 200000
/** Without it the engine goes on for ever in positions where every line is a mate. */
const DEPTH = 32
const COURSES = 'src/data/joseki'

export function legalMoves(position: Position) {
  const hand = position.hand(position.color)
  const own = position.board.listNonEmptySquares().filter((square) => position.board.at(square)!.color === position.color)
  return [...own, ...HAND_ORDER.filter((type) => hand.count(type))].flatMap((from) =>
    legalTargets(position, from).flatMap((to) => promotionOptions(position, from, to).map((move) => move.usi)),
  )
}

const KNOWN = '.cache/tesuji-engine.jsonl'
const SHARD_MS = 50000
const began = Date.now()
const known = new Map<string, Scored[]>(
  existsSync(KNOWN)
    ? readFileSync(KNOWN, 'utf8')
        .split('\n')
        .filter(Boolean)
        .map((line) => JSON.parse(line))
    : [],
)
let engine: Awaited<ReturnType<typeof openEngine>> | null = null

async function search(position: string, lines: number, nodes: number): Promise<Scored[]> {
  engine ??= await openEngine()
  const found = new Map<number, Scored>()
  engine.post(`setoption name MultiPV value ${lines}`)
  engine.post('usinewgame')
  engine.post(`position sfen ${position}`)
  await engine.send(`go depth ${DEPTH} nodes ${nodes}`, 'bestmove', (line: string) => {
    const score = / score (cp|mate) ([+-]?\d+)/.exec(line)
    const move = / pv (\S+)/.exec(line)?.[1]
    if (!score || !move) return
    const value = Number(score[2])
    const sign = score[2].startsWith('-') ? -1 : 1
    found.set(Number(/ multipv (\d+)/.exec(line)?.[1] ?? 1), { usi: move, score: score[1] === 'cp' ? value : sign * MATE - value })
  })
  return [...found.values()].sort((a, b) => b.score - a.score)
}

/**
 * The best moves with their scores for the side to move. Counts positions, not seconds, so a busy machine gives the same answer.
 * Answers are kept in `.cache`; after about a minute the script ends with code 3 and goes on from there when it is started again.
 */
export async function bestMoves(position: string, lines: number, nodes = NODES): Promise<Scored[]> {
  const key = `${position}|${lines}|${nodes}`
  const answer = known.get(key)
  if (answer) return answer
  if (Date.now() - began > SHARD_MS) {
    console.log(`${known.size} engine answers so far, start again to go on`)
    process.exit(3)
  }
  const found = await search(position, lines, nodes)
  known.set(key, found)
  mkdirSync('.cache', { recursive: true })
  appendFileSync(KNOWN, `${JSON.stringify([key, found])}\n`)
  return found
}

/** Every position of the opening courses, once. */
export function coursePositions(): string[] {
  const seen = new Set<string>()
  for (const file of readdirSync(COURSES).filter((name) => name.endsWith('.json'))) {
    const todo = [JSON.parse(readFileSync(`${COURSES}/${file}`, 'utf8')).root as Node]
    for (let node = todo.pop(); node; node = todo.pop()) {
      seen.add(`${node.sfen.split(' ').slice(0, 3).join(' ')} 1`)
      for (const { child } of node.branches) if (child) todo.push(child)
    }
  }
  return [...seen]
}

/** Collects candidates once without the engine, so that the engine only has to confirm them. */
export function draft<T>(name: string, collect: () => T[]): T[] {
  const file = `.cache/${name}.json`
  if (!process.argv.includes('--draft') && existsSync(file)) return JSON.parse(readFileSync(file, 'utf8')) as T[]
  const found = collect()
  mkdirSync('.cache', { recursive: true })
  writeFileSync(file, JSON.stringify(found))
  console.log(`${found.length} candidates in ${file}`)
  return found
}
