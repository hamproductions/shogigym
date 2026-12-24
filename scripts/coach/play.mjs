import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { InitialPositionSFEN } from 'tsshogi'
import './loader.mjs'
import { searcher } from './engine.mjs'

const { chooseOpponentMove } = await import('@/utils/opponentMove')
const { parseInfo } = await import('@/utils/engineResults')
const { applyUsi, engineReady, positionOf } = await import('@/utils/shogi')
const { hasLegalMove } = await import('@/utils/legalMoves')
const { passed } = await import('@/utils/coach/exchange')

const [dir, games, minutes] = [process.argv[2], Number(process.argv[3] ?? 40), Number(process.argv[4] ?? 9)]
const PAIRS = [
  ['novice', 'first'],
  ['first', 'learner'],
  ['learner', 'novice'],
  ['novice', 'beginner'],
  ['first', 'first'],
]
const LONGEST = 100
const until = Date.now() + minutes * 60000

function seeded(start) {
  let seed = start
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

const fresh = (id) => ({ id, pair: PAIRS[id % PAIRS.length], sfens: [InitialPositionSFEN.STANDARD], moves: [], before: [], threat: [null], end: null })

async function turn(game, search, random) {
  const sfen = game.sfens.at(-1)
  const ply = game.moves.length
  if (!hasLegalMove(positionOf(sfen))) return (game.end = 'mate')
  const before = await search(sfen, 3, 120)
  game.before.push(before)
  if (ply >= LONGEST) return (game.end = 'cut')
  const strength = game.pair[ply % 2]
  const usi = chooseOpponentMove({ sfen, strength, maxLoss: strength === 'beginner' ? 0.2 : 0.15, analysis: before, history: game.moves, random })
  if (usi === 'resign' || usi === 'win') return (game.end = usi)
  const next = applyUsi(sfen, usi)
  if (!next) throw new Error(`illegal ${usi} at ${sfen}`)
  game.moves.push(usi)
  game.sfens.push(next)
  const pass = passed(positionOf(next))
  game.threat.push(pass && engineReady(pass.sfen) ? ((await search(pass.sfen, 1, 80)).candidates[0] ?? null) : null)
}

mkdirSync(dir, { recursive: true })
const search = await searcher(parseInfo, 'tsuyoura-micro')
let done = 0
for (let id = 1; id <= games && Date.now() < until; id++) {
  const path = `${dir}/g${String(id).padStart(3, '0')}.json`
  const game = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : fresh(id)
  const random = seeded(id * 7919 + game.moves.length)
  while (!game.end && Date.now() < until) await turn(game, search, random)
  writeFileSync(path, JSON.stringify(game))
  if (game.end) done++
}
console.log(`${done} of ${games} games finished in ${dir}`)
process.exit(0)
