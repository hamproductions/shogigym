import { InitialPositionSFEN, Move, RecordFormatType, importCSA, importKI2, importKIF, type Record } from 'tsshogi'
import { applyUsi } from './shogi'

export class UnreadableGame extends Error {
  readonly problem: 'link' | 'noMoves' | 'illegal'
  readonly at: number

  constructor(problem: UnreadableGame['problem'], at = 0) {
    super(problem)
    this.problem = problem
    this.at = at
  }
}

/** The number of the first move that the rules do not allow, or 0. */
export function firstIllegalMove(start: string, moves: string[]) {
  let at: string | null = start
  for (const [index, usi] of moves.entries()) {
    at = applyUsi(at, usi)
    if (!at) return index + 1
  }
  return 0
}

export const usiMoves = (data: string) =>
  /\bmoves\b/.test(data)
    ? data
        .slice(data.search(/\bmoves\b/) + 5)
        .trim()
        .split(/\s+/)
        .filter(Boolean)
    : []

const READERS: Partial<{ [format in RecordFormatType]: { read: (text: string) => Record | Error; parts: RegExp } }> = {
  [RecordFormatType.KIF]: { read: importKIF, parts: /(?<=\n)/ },
  [RecordFormatType.KI2]: { read: importKI2, parts: /(?=[▲△☗☖])/ },
  [RecordFormatType.CSA]: { read: importCSA, parts: /(?<=\n)/ },
}

const movesOf = (record: Record) => record.moves.flatMap(({ move }) => (move instanceof Move ? [move.usi] : []))

/** Reads as much of the record as possible: the reader stops late, the first wrong move often comes earlier. */
function brokenAt(data: string, format: RecordFormatType | undefined) {
  const reader = format && READERS[format]
  if (!reader) return 0
  const parts = data.split(reader.parts)
  let [good, bad] = [0, parts.length]
  let readable: Record | null = null
  while (bad - good > 1) {
    const middle = Math.floor((good + bad) / 2)
    const record = reader.read(parts.slice(0, middle).join(''))
    if (record instanceof Error) bad = middle
    else [good, readable] = [middle, record]
  }
  if (!readable) return 0
  const moves = movesOf(readable)
  return firstIllegalMove(readable.initialPosition.sfen, moves) || moves.length + 1
}

export function unreadable(data: string, format: RecordFormatType | undefined, error: Error) {
  const tokens = usiMoves(data)
  const start = /\bsfen\s+(\S+\s+[bw]\s+\S+\s+\d+)/.exec(data)?.[1] ?? InitialPositionSFEN.STANDARD
  const at = tokens.length ? firstIllegalMove(start, tokens) : /move/i.test(error.message) ? brokenAt(data, format) : 0
  if (at) return new UnreadableGame('illegal', at)
  return new UnreadableGame(/https?:\/\//.test(data) ? 'link' : 'noMoves')
}
