import { readFileSync, writeFileSync } from 'node:fs'
import { Position, Square, PieceType } from 'tsshogi'

const PIECES = { P: 18, L: 4, N: 4, S: 4, G: 4, B: 2, R: 2 }
const MATES_WITH = {
  gold: ['gold'],
  silver: ['silver'],
  rook: ['rook', 'dragon'],
  bishop: ['bishop', 'horse'],
  lance: ['lance'],
  knight: ['knight'],
  pawn: ['pawn'],
}
const SIX = 6
const MOST_PIECES = 12

function legalMoves(p, first = false) {
  const froms = [
    ...p.board.listNonEmptySquares().filter((s) => p.board.at(s).color === p.color),
    ...Object.values(PieceType).filter((t) => p.hand(p.color).count(t) > 0),
  ]
  const moves = []
  for (const from of froms)
    for (let f = 1; f <= 9; f++)
      for (let r = 1; r <= 9; r++) {
        const m = p.createMove(from, new Square(f, r))
        for (const move of m ? [m, m.withPromote()] : []) {
          if (!p.isValidMove(move)) continue
          moves.push(move)
          if (first) return moves
        }
      }
  return moves
}

const hasLegalMove = (p) => legalMoves(p, true).length > 0

const matingMoves = (sfen) =>
  legalMoves(Position.newBySFEN(sfen)).filter((move) => {
    const p = Position.newBySFEN(sfen)
    return p.doMove(move) && p.checked && !hasLegalMove(p)
  })

const lettersOf = (sfen) => {
  const [board, , hands] = sfen.split(' ')
  const held = hands === '-' ? '' : hands.replace(/(\d+)(\w)/g, (_, count, piece) => piece.repeat(Number(count)))
  return `${board}${held}`.replace(/[^A-Za-z]/g, '').toUpperCase()
}

function withEverythingLeftInTheirHand(sfen) {
  const [board, color, hands] = sfen.split(' ')
  const letters = lettersOf(sfen)
  const left = Object.entries(PIECES).map(([piece, total]) => [piece.toLowerCase(), total - letters.split(piece).length + 1])
  const own = hands.replace(/\d*[a-z]/g, '').replace('-', '')
  const theirs = ['r', 'b', 'g', 's', 'n', 'l', 'p'].map((piece) => left.find(([name]) => name === piece)).filter(([, count]) => count > 0)
  return `${board} ${color} ${own}${theirs.map(([piece, count]) => `${count > 1 ? count : ''}${piece}`).join('')} 1`
}

function faultsOf({ sfen, answer }, group) {
  const p = Position.newBySFEN(sfen)
  if (!p) return ['the position cannot be read']
  const letters = lettersOf(sfen)
  const faults = []
  if (letters.split('K').length !== 3) faults.push('needs both kings')
  if (Object.entries(PIECES).some(([piece, total]) => letters.split(piece).length - 1 > total)) faults.push('too many pieces of one kind')
  if (p.board.listNonEmptySquares().length > MOST_PIECES) faults.push(`more than ${MOST_PIECES} pieces`)
  if (p.color !== 'black') faults.push('the learner plays from the bottom, so Sente has to move')
  if (p.board.isChecked('white') || p.board.isChecked('black')) faults.push('a king is in check before the move')
  const move = p.createMoveByUSI(answer)
  if (!move) return [...faults, 'the answer is not a move']
  if (MATES_WITH[group] && !MATES_WITH[group].includes(move.pieceType)) faults.push(`mates with ${move.pieceType}`)
  for (const [position, name] of [
    [sfen, 'as shown'],
    [withEverythingLeftInTheirHand(sfen), 'with every other piece in the defender’s hand'],
  ]) {
    const mates = matingMoves(position).map(({ usi }) => usi)
    if (!mates.includes(answer)) faults.push(`${name}: the answer does not mate`)
    const others = mates.filter((usi) => usi.slice(0, 4) !== answer.slice(0, 4))
    if (others.length) faults.push(`${name}: also mates ${others.join(' ')}`)
  }
  return faults
}

function verifyFirst() {
  const groups = JSON.parse(readFileSync('src/data/tsume-first.json', 'utf8'))
  const pictures = JSON.parse(readFileSync('data/sheets/mate-shapes.json', 'utf8')).blocks.flatMap(({ cards }) => cards.map(({ board }) => board.sfen))
  const all = groups.flatMap(({ id, puzzles }) => puzzles.map((puzzle) => ({ ...puzzle, group: id })))
  const faults = all.flatMap((puzzle) => faultsOf(puzzle, puzzle.group).map((fault) => `${puzzle.id}: ${fault}`))
  for (const { id, picture, puzzles } of groups) {
    if (puzzles.length !== SIX) faults.push(`${id}: ${puzzles.length} puzzles instead of ${SIX}`)
    if (id in MATES_WITH && !pictures.includes(picture)) faults.push(`${id}: its picture is not on the sheet mate-shapes`)
  }
  for (const key of ['id', 'sfen']) if (new Set(all.map((puzzle) => puzzle[key])).size !== all.length) faults.push(`the same ${key} twice`)
  faults.forEach((fault) => console.log(fault))
  console.log(`${all.length} easy mates in ${groups.length} groups, ${faults.length} faults`)
  return faults.length
}

const problems = JSON.parse(readFileSync('src/data/tsume.json', 'utf8'))
let bad = 0
const kept = []
for (const pr of problems) {
  const p = Position.newBySFEN(pr.sfen)
  let ok = pr.pv.length === pr.mate
  pr.pv.forEach((usi, i) => {
    if (!ok) return
    const m = p.createMoveByUSI(usi)
    if (!m || !p.doMove(m)) ok = false
    else if (i % 2 === 0 && !p.checked) ok = false
  })
  if (!ok || !p.checked || hasLegalMove(p)) bad++
  else kept.push(pr)
}
if (process.argv.includes('--prune')) {
  writeFileSync('src/data/tsume.json', JSON.stringify(kept) + '\n')
  console.log(`pruned ${bad}`)
  bad = 0
}
console.log(`${problems.length} problems, ${bad} failed`)
process.exit(verifyFirst() + bad ? 1 : 0)
