type Turn = 0 | 1
type Cells = (string | null)[]
export type Board = { cells: Cells; hands: [Record<string, number>, Record<string, number>]; turn: Turn }
type Step = { from: number; to: number; piece: string; promote: boolean }

export const VALUE: Record<string, number> = {
  P: 1,
  L: 3,
  N: 4,
  S: 5,
  G: 6,
  B: 8,
  R: 10,
  '+P': 5,
  '+L': 5,
  '+N': 5,
  '+S': 6,
  '+B': 11,
  '+R': 13,
  K: 1000,
}
export const KING_FALLS = 700
const DEPTH = 6

const ORTHOGONAL = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
]
const DIAGONAL = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
]
const GOLD = [
  [0, -1],
  [1, -1],
  [-1, -1],
  [1, 0],
  [-1, 0],
  [0, 1],
]
const STEPS: Record<string, number[][]> = {
  P: [[0, -1]],
  N: [
    [1, -2],
    [-1, -2],
  ],
  S: [[0, -1], ...DIAGONAL],
  G: GOLD,
  '+P': GOLD,
  '+L': GOLD,
  '+N': GOLD,
  '+S': GOLD,
  K: [...ORTHOGONAL, ...DIAGONAL],
  '+B': ORTHOGONAL,
  '+R': DIAGONAL,
}
const SLIDES: Record<string, number[][]> = { L: [[0, -1]], B: DIAGONAL, '+B': DIAGONAL, R: ORTHOGONAL, '+R': ORTHOGONAL }

const fileOf = (cell: number) => cell % 9
const rankOf = (cell: number) => Math.floor(cell / 9)
const inside = (x: number, y: number) => x >= 0 && x < 9 && y >= 0 && y < 9
const squareOf = (cell: number) => `${9 - fileOf(cell)}${'abcdefghi'[rankOf(cell)]}`
export const usiOf = ({ from, to, piece, promote }: Step) => `${from < 0 ? `${piece}*` : squareOf(from)}${squareOf(to)}${promote ? '+' : ''}`
const typeOf = (piece: string) => piece.toUpperCase()
const ownedBy = (piece: string, turn: Turn) => (piece === typeOf(piece)) === (turn === 0)
const other = (turn: Turn): Turn => (turn === 0 ? 1 : 0)
const depthInto = (rank: number, turn: Turn) => (turn === 0 ? rank : 8 - rank)

export function parse(sfen: string): Board {
  const [rows, turn, held] = sfen.split(' ')
  const cells: Cells = []
  for (const [token] of rows.replaceAll('/', '').matchAll(/\+?[A-Za-z]|\d/g)) {
    if (/\d/.test(token)) cells.push(...Array<null>(Number(token)).fill(null))
    else cells.push(token)
  }
  const hands: Board['hands'] = [{}, {}]
  for (const [, count, piece] of (held ?? '').matchAll(/(\d*)([A-Za-z])/g)) hands[ownedBy(piece, 0) ? 0 : 1][typeOf(piece)] = Number(count || 1)
  return { cells, hands, turn: turn === 'b' ? 0 : 1 }
}

function reach(cells: Cells, from: number, turn: Turn) {
  const type = typeOf(cells[from]!)
  const forward = turn === 0 ? 1 : -1
  const out: number[] = []
  for (const [dx, dy] of STEPS[type] ?? []) if (inside(fileOf(from) + dx, rankOf(from) + dy * forward)) out.push(from + dx + dy * forward * 9)
  for (const [dx, dy] of SLIDES[type] ?? [])
    for (let x = fileOf(from) + dx, y = rankOf(from) + dy * forward; inside(x, y); x += dx, y += dy * forward) {
      out.push(y * 9 + x)
      if (cells[y * 9 + x]) break
    }
  return out
}

const stuck = (piece: string, rank: number) => (piece === 'N' ? rank < 2 : 'PL'.includes(piece) && rank < 1)

export function steps({ cells, hands, turn }: Board, loud: boolean): Step[] {
  const out: Step[] = []
  cells.forEach((piece, from) => {
    if (!piece || !ownedBy(piece, turn)) return
    const type = typeOf(piece)
    for (const to of reach(cells, from, turn)) {
      const target = cells[to]
      if (target && ownedBy(target, turn)) continue
      const rank = depthInto(rankOf(to), turn)
      const promote = 'RBSNLP'.includes(type) && (rank < 3 || depthInto(rankOf(from), turn) < 3)
      if (loud && !target && !(promote && 'PRB'.includes(type))) continue
      if (promote) out.push({ from, to, piece: type, promote: true })
      if (!promote || ('SNL'.includes(type) && !stuck(type, rank))) out.push({ from, to, piece: type, promote: false })
    }
  })
  if (loud) return out
  const pawnFiles = new Set(cells.flatMap((piece, cell) => (piece && ownedBy(piece, turn) && typeOf(piece) === 'P' ? [fileOf(cell)] : [])))
  for (const [piece, count] of Object.entries(hands[turn]))
    if (count)
      cells.forEach((filled, to) => {
        if (filled || stuck(piece, depthInto(rankOf(to), turn)) || (piece === 'P' && pawnFiles.has(fileOf(to)))) return
        out.push({ from: -1, to, piece, promote: false })
      })
  return out
}

export function play(board: Board, { from, to, piece, promote }: Step): [Board, number] {
  const { turn } = board
  const cells = board.cells.slice()
  const hands: Board['hands'] = [{ ...board.hands[0] }, { ...board.hands[1] }]
  const taken = cells[to] && typeOf(cells[to])
  let won = 0
  if (taken) {
    const plain = taken.replace('+', '')
    won += VALUE[taken] + (taken === 'K' ? 0 : VALUE[plain])
    hands[turn][plain] = (hands[turn][plain] ?? 0) + 1
  }
  if (from < 0) hands[turn][piece]--
  else cells[from] = null
  const settled = promote ? `+${piece}` : piece
  if (promote) won += VALUE[settled] - VALUE[piece]
  cells[to] = turn === 0 ? settled : settled.toLowerCase()
  return [{ cells, hands, turn: other(turn) }, won]
}

function settle(board: Board, floor: number, ceiling: number, depth: number): number {
  let best = Math.max(floor, 0)
  if (best >= ceiling || !depth) return best
  const worth = ({ to }: Step) => VALUE[typeOf(board.cells[to] ?? 'P')]
  for (const step of steps(board, true).sort((a, b) => worth(b) - worth(a))) {
    const [next, won] = play(board, step)
    best = Math.max(best, won >= 900 ? won : won - settle(next, won - ceiling, won - best, depth - 1))
    if (best >= ceiling) break
  }
  return best
}

const attacked = ({ cells }: Board, cell: number, by: Turn) =>
  cells.some((piece, from) => !!piece && ownedBy(piece, by) && reach(cells, from, by).includes(cell))

export const inCheck = (board: Board, turn: Turn) => attacked(board, board.cells.indexOf(turn === 0 ? 'K' : 'k'), other(turn))

export const legalSteps = (board: Board) => steps(board, false).filter((step) => !inCheck(play(board, step)[0], board.turn))

function stepOf(board: Board, usi: string) {
  const all = steps(board, false)
  const step = all.find((move) => usiOf(move) === usi) ?? all.find((move) => usiOf(move) === `${usi}+`)
  return step && { ...step, promote: usi.endsWith('+') }
}

export type Outcome = { gain: number; reply: string | null }

/** Material the mover is ahead after the opponent's best reply, counted in exchanges, and that reply. */
export function outcome(sfen: string, usi: string): Outcome | null {
  const board = parse(sfen)
  const step = stepOf(board, usi)
  if (!step) return null
  const [next, won] = play(board, step)
  let worst: Outcome = { gain: Infinity, reply: null }
  for (const answer of legalSteps(next)) {
    const [after, lost] = play(next, answer)
    const gain = won - lost + settle(after, -9999, 9999, DEPTH)
    if (gain < worst.gain) worst = { gain, reply: usiOf(answer) }
  }
  return worst
}

export type Shape = { near: number; tempting: number; holds: number; gain: number; check: boolean; mate: boolean }

/** What makes a position easy or hard to read around one move. */
export function shapeOf(sfen: string, usi: string): Shape | null {
  const board = parse(sfen)
  const step = stepOf(board, usi)
  if (!step) return null
  const away = (cell: number) => Math.max(Math.abs(fileOf(cell) - fileOf(step.to)), Math.abs(rankOf(cell) - rankOf(step.to)))
  const [next, won] = play(board, step)
  const gains = legalSteps(next).map((answer) => {
    const [after, lost] = play(next, answer)
    return won - lost + settle(after, -9999, 9999, 4)
  })
  const check = inCheck(next, next.turn)
  return {
    near: board.cells.filter((piece, cell) => piece && away(cell) <= 2 && cell !== step.from).length,
    tempting: legalSteps(board).filter((move) => usiOf(move) !== usi && (board.cells[move.to] || inCheck(play(board, move)[0], other(board.turn)))).length,
    holds: gains.filter((gain) => gain < 3).length,
    gain: gains.length ? Math.min(...gains) : KING_FALLS,
    check,
    mate: check && !gains.length,
  }
}
