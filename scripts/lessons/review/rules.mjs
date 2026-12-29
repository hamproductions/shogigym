const LETTERS = ' PLNSGBRK'
const [P, L, N, S, G, B, R, K] = [1, 2, 3, 4, 5, 6, 7, 8]
const DIAGONAL = [
  [1, -1],
  [-1, -1],
  [1, 1],
  [-1, 1],
]
const STRAIGHT = [
  [0, -1],
  [0, 1],
  [1, 0],
  [-1, 0],
]
const GOLD = [
  [0, -1],
  [1, -1],
  [-1, -1],
  [1, 0],
  [-1, 0],
  [0, 1],
]
const STEPS = {
  [P]: [[0, -1]],
  [N]: [
    [1, -2],
    [-1, -2],
  ],
  [S]: [[0, -1], ...DIAGONAL],
  [G]: GOLD,
  [K]: [...STRAIGHT, ...DIAGONAL],
  [P + 8]: GOLD,
  [L + 8]: GOLD,
  [N + 8]: GOLD,
  [S + 8]: GOLD,
  [B + 8]: STRAIGHT,
  [R + 8]: DIAGONAL,
}
const SLIDES = { [L]: [[0, -1]], [B]: DIAGONAL, [R]: STRAIGHT, [B + 8]: DIAGONAL, [R + 8]: STRAIGHT }
const MAX = { [P]: 18, [L]: 4, [N]: 4, [S]: 4, [G]: 4, [B]: 2, [R]: 2, [K]: 2 }

export const START = 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1'
export const at = (file, rank) => (rank - 1) * 9 + file - 1
export const squareOf = (usi) => at(Number(usi[0]), usi.charCodeAt(1) - 96)
export const usiOf = (square) => `${(square % 9) + 1}${String.fromCharCode(97 + Math.floor(square / 9))}`
const fileOf = (square) => (square % 9) + 1
const rankOf = (square) => Math.floor(square / 9) + 1
export const base = (piece) => (Math.abs(piece) > 8 ? Math.abs(piece) - 8 : Math.abs(piece))
export const letter = (piece) => `${Math.abs(piece) > 8 ? '+' : ''}${LETTERS[base(piece)]}`

export function parse(sfen) {
  const [board, turn, hands = '-'] = sfen.trim().split(/\s+/)
  const cells = new Int8Array(81)
  board.split('/').forEach((row, r) => {
    let file = 9
    let promoted = 0
    for (const c of row) {
      if (/\d/.test(c)) file -= Number(c)
      else if (c === '+') promoted = 8
      else {
        const type = LETTERS.indexOf(c.toUpperCase()) + promoted
        cells[at(file, r + 1)] = c === c.toUpperCase() ? type : -type
        promoted = 0
        file--
      }
    }
    if (file !== 0) throw new Error(`rank ${r + 1} does not fill nine squares: ${sfen}`)
  })
  const hand = { 1: new Int8Array(8), '-1': new Int8Array(8) }
  if (hands !== '-')
    for (const [, count, c] of hands.matchAll(/(\d*)([RBGSNLP])/gi))
      hand[c === c.toUpperCase() ? 1 : -1][LETTERS.indexOf(c.toUpperCase())] += Number(count || 1)
  return { cells, hand, turn: turn === 'w' ? -1 : 1 }
}

export function write({ cells, hand, turn }) {
  const rows = []
  for (let rank = 1; rank <= 9; rank++) {
    let row = ''
    let empty = 0
    for (let file = 9; file >= 1; file--) {
      const piece = cells[at(file, rank)]
      if (!piece) {
        empty++
        continue
      }
      row += (empty || '') + (piece > 0 ? letter(piece) : letter(piece).toLowerCase())
      empty = 0
    }
    rows.push(row + (empty || ''))
  }
  const held = [1, -1].map((side) =>
    [R, B, G, S, N, L, P].map((type) => {
      const count = hand[side][type]
      const name = side > 0 ? LETTERS[type] : LETTERS[type].toLowerCase()
      return count ? (count > 1 ? count : '') + name : ''
    }),
  )
  return `${rows.join('/')} ${turn > 0 ? 'b' : 'w'} ${held.flat().join('') || '-'}`
}

const copy = (position) => ({
  cells: position.cells.slice(),
  hand: { 1: position.hand[1].slice(), '-1': position.hand[-1].slice() },
  turn: position.turn,
})

export function reach(position, square) {
  const piece = position.cells[square]
  const side = Math.sign(piece)
  const type = Math.abs(piece)
  const found = []
  const inside = (file, rank) => file >= 1 && file <= 9 && rank >= 1 && rank <= 9
  for (const [df, dr] of STEPS[type] ?? []) {
    const [file, rank] = [fileOf(square) + df * side, rankOf(square) + dr * side]
    if (inside(file, rank)) found.push(at(file, rank))
  }
  for (const [df, dr] of SLIDES[type] ?? []) {
    let [file, rank] = [fileOf(square) + df * side, rankOf(square) + dr * side]
    while (inside(file, rank)) {
      found.push(at(file, rank))
      if (position.cells[at(file, rank)]) break
      file += df * side
      rank += dr * side
    }
  }
  return found
}

export const attackers = (position, square, side) => {
  const found = []
  for (let from = 0; from < 81; from++)
    if (position.cells[from] && Math.sign(position.cells[from]) === side && reach(position, from).includes(square)) found.push(from)
  return found
}

export const kingOf = (position, side) => position.cells.indexOf(K * side)
const RAYS = [...STRAIGHT, ...DIAGONAL].map(([df, dr]) => {
  const near = new Set(Object.entries(STEPS).flatMap(([type, steps]) => (steps.some(([f, r]) => f === -df && r === -dr) ? [Number(type)] : [])))
  const far = new Set(Object.entries(SLIDES).flatMap(([type, slides]) => (slides.some(([f, r]) => f === -df && r === -dr) ? [Number(type)] : [])))
  return { df, dr, near, far }
})
function attacked({ cells }, square, by) {
  const [file, rank] = [fileOf(square), rankOf(square)]
  for (const { df, dr, near, far } of RAYS) {
    let [f, r] = [file + df * by, rank + dr * by]
    for (let distance = 1; f >= 1 && f <= 9 && r >= 1 && r <= 9; distance++, f += df * by, r += dr * by) {
      const piece = cells[at(f, r)] * by
      if (!piece) continue
      if (piece > 0 && (far.has(piece) || (distance === 1 && near.has(piece)))) return true
      break
    }
  }
  const back = rank + 2 * by
  return back >= 1 && back <= 9 && [-1, 1].some((df) => file + df >= 1 && file + df <= 9 && cells[at(file + df, back)] === N * by)
}
export function inCheck(position, side = position.turn) {
  const king = kingOf(position, side)
  return king >= 0 && attacked(position, king, -side)
}

const deadEnd = (type, side, square) => {
  const rank = side > 0 ? rankOf(square) : 10 - rankOf(square)
  return type === N ? rank <= 2 : (type === P || type === L) && rank === 1
}
const inCamp = (side, square) => (side > 0 ? rankOf(square) <= 3 : rankOf(square) >= 7)
const canPromote = (type) => type <= 8 && type !== G && type !== K

export function apply(position, usi) {
  const next = copy(position)
  const side = position.turn
  const to = squareOf(usi.slice(2, 4))
  if (usi[1] === '*') {
    const type = LETTERS.indexOf(usi[0])
    next.hand[side][type]--
    next.cells[to] = type * side
  } else {
    const from = squareOf(usi)
    const taken = next.cells[to]
    if (taken) next.hand[side][base(taken)]++
    next.cells[to] = next.cells[from] + (usi[4] === '+' ? 8 * side : 0)
    next.cells[from] = 0
  }
  next.turn = -side
  return next
}

function candidates(position) {
  const { cells, hand, turn } = position
  const found = []
  for (let from = 0; from < 81; from++) {
    if (Math.sign(cells[from]) !== turn) continue
    const type = Math.abs(cells[from])
    for (const to of reach(position, from)) {
      if (Math.sign(cells[to]) === turn) continue
      const usi = usiOf(from) + usiOf(to)
      if (canPromote(type) && (inCamp(turn, from) || inCamp(turn, to))) found.push(`${usi}+`)
      if (!deadEnd(type, turn, to)) found.push(usi)
    }
  }
  for (let type = P; type <= R; type++) {
    if (!hand[turn][type]) continue
    const files = new Set()
    if (type === P) for (let s = 0; s < 81; s++) if (cells[s] === P * turn) files.add(fileOf(s))
    for (let to = 0; to < 81; to++) if (!cells[to] && !deadEnd(type, turn, to) && !files.has(fileOf(to))) found.push(`${LETTERS[type]}*${usiOf(to)}`)
  }
  return found
}

const allowed = (position, usi) => {
  const next = apply(position, usi)
  if (inCheck(next, position.turn)) return false
  return !(usi.startsWith('P*') && inCheck(next) && !hasMove(next))
}
export const legalMoves = (position) => candidates(position).filter((usi) => allowed(position, usi))
const hasMove = (position) => candidates(position).some((usi) => allowed(position, usi))
export const isMate = (position) => inCheck(position) && !hasMove(position)

export function whyIllegal(position, usi) {
  if (legalMoves(position).includes(usi)) return null
  if (usi[1] === '*') {
    const type = LETTERS.indexOf(usi[0])
    if (!position.hand[position.turn][type]) return 'the piece is not in hand'
    if (position.cells[squareOf(usi.slice(2, 4))]) return 'the square is taken'
    return candidates(position).includes(usi) ? 'own king in check, or mate by a dropped pawn' : 'nifu or a piece that could never move'
  }
  const piece = position.cells[squareOf(usi)]
  if (!piece) return 'no piece on the starting square'
  if (Math.sign(piece) !== position.turn) return 'the wrong side moves'
  if (!candidates(position).includes(usi)) return 'the piece does not move that way or may not promote'
  return 'own king stays in check'
}

export function faults(position) {
  const found = []
  const count = new Int8Array(9)
  for (let square = 0; square < 81; square++) {
    const piece = position.cells[square]
    if (!piece) continue
    count[base(piece)]++
    const side = Math.sign(piece)
    if (deadEnd(Math.abs(piece), side, square)) found.push(`${letter(piece)} on ${usiOf(square)} can never move`)
    if (Math.abs(piece) === P)
      for (let below = square + 9; below < 81; below += 9) if (position.cells[below] === piece) found.push(`two pawns of one side on file ${fileOf(square)}`)
  }
  for (const side of [1, -1]) for (let type = P; type <= R; type++) count[type] += position.hand[side][type]
  for (const [type, max] of Object.entries(MAX)) if (count[type] > max) found.push(`${count[type]} pieces of kind ${LETTERS[type]}`)
  for (const side of [1, -1]) if (position.cells.filter((piece) => piece === K * side).length > 1) found.push('two kings on one side')
  if (inCheck(position, -position.turn)) found.push('the side that is not to move is in check')
  return found
}

const checksOf = (position) =>
  candidates(position)
    .map((usi) => [usi, apply(position, usi)])
    .filter(([usi, next]) => inCheck(next) && !inCheck(next, position.turn) && !(usi.startsWith('P*') && !hasMove(next)))

export function forcesMate(position, plies, memo = new Map()) {
  const key = `${write(position)} ${plies}`
  if (memo.has(key)) return memo.get(key)
  const checks = checksOf(position)
  const found = checks.some(([, next]) => !hasMove(next)) || (plies >= 3 && checks.some(([, next]) => isMated(next, plies - 1, memo)))
  memo.set(key, found)
  return found
}
export const isMated = (position, plies, memo = new Map()) =>
  inCheck(position) && legalMoves(position).every((reply) => plies >= 2 && forcesMate(apply(position, reply), plies - 1, memo))

export const matingMoves = (position, plies, memo = new Map()) =>
  checksOf(position)
    .filter(([, next]) => isMated(next, plies - 1, memo))
    .map(([usi]) => usi)
