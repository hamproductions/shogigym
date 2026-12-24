import { readFileSync, writeFileSync } from 'node:fs'
import { PieceType, Position, Square } from 'tsshogi'
import { outcome } from '../src/app/modes/tesuji/exchange'
import type { Trick } from '../src/app/modes/tesuji/firstTricks'
import { enginePositionIssue } from '../src/utils/shogi'
import { movesThatMate } from './lessons/sheet-mate'
import { bestMoves, draft, legalMoves } from './tesuji-lab'

type Quiet = { trick: string; sfen: string; answer: string }

const SOURCE = 'src/data/tesuji-first.json'
const TARGET = 'src/data/tesuji-quiet.json'
const EACH = 2
const DRAFTS = 5
const LINES = 8
const NODES = 120000
const STANDS_OUT = 260
const AROUND = [-1, 0, 1].flatMap((file) => [-1, 0, 1].map((rank) => [file, rank])).filter(([file, rank]) => file || rank)

/** The same small board with one of their pieces one step away from where it stood. */
function* oneStepAway(sfen: string, marks: string[]) {
  const position = Position.newBySFEN(sfen)!
  const theirs = position.board.listNonEmptySquares().filter((square) => position.board.at(square)!.color !== position.color)
  const others = theirs.filter((square) => position.board.at(square)!.type !== PieceType.PAWN)
  const order = [...others.filter((square) => marks.includes(square.usi)), ...others.filter((square) => !marks.includes(square.usi))]
  for (const from of order)
    for (const [file, rank] of AROUND) {
      if (from.file + file < 1 || from.file + file > 9 || from.rank + rank < 1 || from.rank + rank > 9) continue
      const to = new Square(from.file + file, from.rank + rank)
      if (position.board.at(to)) continue
      const next = position.clone()
      next.board.set(to, next.board.remove(from)!)
      if (!enginePositionIssue(next.sfen) && !next.checked) yield next
    }
}

function isQuiet(position: Position, answer: string) {
  const moves = legalMoves(position)
  if (!moves.includes(answer) || movesThatMate(position).length) return false
  const own = outcome(position.sfen, answer)
  if (!own || own.gain > 0 || !own.reply) return false
  return moves.every((usi) => outcome(position.sfen, usi)!.gain < 1)
}

async function nothingStandsOut(sfen: string) {
  const lines = await bestMoves(sfen, LINES, NODES)
  return lines.length === LINES && lines[0].score - lines.at(-1)!.score < STANDS_OUT && Math.abs(lines[0].score) < 20000
}

function collect(): Quiet[] {
  const tricks = JSON.parse(readFileSync(SOURCE, 'utf8')) as Trick[]
  return tricks.flatMap(({ id, tiny }) => {
    const found: Quiet[] = []
    for (const { sfen, answer, marks } of tiny)
      for (const position of oneStepAway(sfen, marks ?? [])) {
        if (found.length >= DRAFTS) break
        if (isQuiet(position, answer)) found.push({ trick: id, sfen: position.sfen, answer })
      }
    console.log(`${id}: ${found.length} candidates`)
    return found
  })
}

const drafts = draft('tesuji-quiet', collect)
if (process.argv.includes('--draft')) process.exit(0)

const kept: (Quiet & { id: string })[] = []
for (const entry of drafts) {
  const count = kept.filter(({ trick }) => trick === entry.trick).length
  if (count < EACH && (await nothingStandsOut(entry.sfen))) kept.push({ id: `quiet-${entry.trick}-${count + 1}`, ...entry })
}
writeFileSync(TARGET, JSON.stringify(kept))
console.log(kept.map(({ id, sfen, answer }) => `${id} ${answer} ${sfen}`).join('\n'))
console.log(`${kept.length} quiet boards -> ${TARGET}`)
process.exit(0)
