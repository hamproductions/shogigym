import { Color, InitialPositionSFEN, PieceType, Square, formatMove, type Move, type Position } from 'tsshogi'
import { analyze, scoreToCp, type Analysis, type Candidate, type Score } from './engine'
import { positionOf, type Side } from './shogi'
import { PIECE_VALUE, pieceName } from './pieceValues'
import { capturesOn, exchangeGain, passed, worth } from './coach/exchange'
import { hasLegalMove } from './legalMoves'
export { PIECE_VALUE } from './pieceValues'
import i18n from './i18n'

export type Label = 'brilliant' | 'great' | 'best' | 'excellent' | 'good' | 'book' | 'inaccuracy' | 'mistake' | 'miss' | 'blunder'

export const LABELS: Record<Label, { text: string; symbol: string; color: string }> = {
  brilliant: {
    get text() {
      return i18n.t('labels.brilliant')
    },
    symbol: '!!',
    color: '#1baca6',
  },
  great: {
    get text() {
      return i18n.t('labels.great')
    },
    symbol: '!',
    color: '#5c8bb0',
  },
  best: {
    get text() {
      return i18n.t('labels.best')
    },
    symbol: '★',
    color: '#81b64c',
  },
  excellent: {
    get text() {
      return i18n.t('labels.excellent')
    },
    symbol: '◎',
    color: '#81b64c',
  },
  good: {
    get text() {
      return i18n.t('labels.good')
    },
    symbol: '○',
    color: '#95b776',
  },
  book: {
    get text() {
      return i18n.t('labels.book')
    },
    symbol: '本',
    color: '#a88865',
  },
  inaccuracy: {
    get text() {
      return i18n.t('labels.inaccuracy')
    },
    symbol: '?!',
    color: '#f0c15c',
  },
  mistake: {
    get text() {
      return i18n.t('labels.mistake')
    },
    symbol: '?',
    color: '#e58f2a',
  },
  miss: {
    get text() {
      return i18n.t('labels.miss')
    },
    symbol: '✗',
    color: '#ee6b55',
  },
  blunder: {
    get text() {
      return i18n.t('labels.blunder')
    },
    symbol: '??',
    color: '#ca3431',
  },
}

/** The label colour, dark enough for the white sign of the stamp on the board. */
export const stampColor = (color: string) =>
  `#${[1, 3, 5]
    .map((at) =>
      Math.round(parseInt(color.slice(at, at + 2), 16) * 0.56)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`

const UNPROMOTED_VALUE: Record<PieceType, number> = {
  ...PIECE_VALUE,
  [PieceType.PROM_PAWN]: 1,
  [PieceType.PROM_LANCE]: 3,
  [PieceType.PROM_KNIGHT]: 4,
  [PieceType.PROM_SILVER]: 5,
  [PieceType.HORSE]: 8,
  [PieceType.DRAGON]: 10,
}

export const winRate = (cp: number) => 1 / (1 + Math.exp(-cp / 600))

export const scoreWinRate = (score: Score) => winRate(scoreToCp(score))

export const negate = (score: Score): Score => ('cp' in score ? { cp: -score.cp } : { mate: -score.mate })

export const scoreForSide = (score: Score, scoreSide: Side, viewer: Side): Score => (scoreSide === viewer ? score : negate(score))

export type MoveReview = {
  usi: string
  label: Label
  loss: number
  before: Score
  after: Score
  best: Candidate
  reply: Candidate | null
  reasons: string[]
  bestReasons: string[]
}

function materialSwing(position: Position, pv: string[], perspective: Color, plies: number, listed = plies) {
  const p = position.clone()
  let swing = 0
  const captured: { by: Color; type: PieceType }[] = []
  for (const [i, usi] of pv.slice(0, plies).entries()) {
    const move = p.createMoveByUSI(usi)
    if (!move || !p.isValidMove(move)) break
    if (move.capturedPieceType) {
      const gain = PIECE_VALUE[move.capturedPieceType] + UNPROMOTED_VALUE[move.capturedPieceType]
      swing += move.color === perspective ? gain : -gain
      if (i < listed) captured.push({ by: move.color, type: move.capturedPieceType })
    }
    p.doMove(move)
  }
  return { swing, captured }
}

function attackedEnemies(position: Position, move: Move): PieceType[] {
  const after = position.clone()
  after.doMove(move)
  const out: PieceType[] = []
  for (const square of after.board.listNonEmptySquares()) {
    const piece = after.board.at(square)
    if (!piece || piece.color === move.color || piece.type === PieceType.KING) continue
    if (capturesOf(after, square, move.color).some((capture) => capture.from instanceof Square && capture.from.equals(move.to))) out.push(piece.type)
  }
  return out.sort((a, b) => PIECE_VALUE[b] - PIECE_VALUE[a])
}

function capturesOf(position: Position, square: Square, color: Color): Move[] {
  const at = position.clone()
  at.setColor(color)
  if (at.board.at(square)?.color === color) return []
  return at.listAttackers(square).flatMap((from) => {
    if (at.board.at(from)?.color !== color || from.equals(square)) return []
    const move = at.createMove(from, square)
    if (!move) return []
    const legal = [move, move.withPromote()].find((candidate) => at.isValidMove(candidate))
    return legal ? [legal] : []
  })
}

const GIVEN = 6
const GIVEN_AWAY = 10

const lossOn = (after: Position, move: Move) => exchangeGain(after, move.to, move.pieceType) - (move.capturedPieceType ? worth(move.capturedPieceType) : 0)

function played(position: Position, move: Move) {
  const after = position.clone()
  after.doMove(move)
  return after
}

function newlyHanging(position: Position, after: Position, move: Move) {
  const early = passed(position)
  return after.board
    .listSquaresByColor(move.color)
    .filter((square) => !square.equals(move.to) && exchangeGain(after, square) >= GIVEN && !(early && exchangeGain(early, square) >= GIVEN))
}

const squareName = (usi: string) => `${usi[0]}${'一二三四五六七八九'['abcdefghi'.indexOf(usi[1])]}`

export function describeMove(sfen: string, usi: string): string[] {
  const position = positionOf(sfen)
  const move = position.createMoveByUSI(usi)
  if (!move || move.usi !== usi || !position.isValidMove(move)) return []
  const out: string[] = []
  if (move.capturedPieceType) out.push(i18n.t('moveFacts.captures', { piece: pieceName(move.capturedPieceType) }))
  const after = position.clone()
  after.doMove(move)
  if (after.checked) out.push(i18n.t('moveFacts.check'))
  if (move.promote) out.push(i18n.t('moveFacts.promotes', { piece: pieceName(after.board.at(move.to)!.type) }))
  if (!(move.from instanceof Square)) out.push(i18n.t('moveFacts.drops', { piece: pieceName(move.pieceType) }))
  const targets = attackedEnemies(position, move)
  if (targets.length >= 2) out.push(i18n.t('moveFacts.forks', { a: pieceName(targets[0]), b: pieceName(targets[1]) }))
  else if (targets.length === 1 && PIECE_VALUE[targets[0]] >= 5) out.push(i18n.t('moveFacts.attacks', { piece: pieceName(targets[0]) }))
  return out
}

function lineText(sfen: string, pv: string[], plies: number): string {
  const p = positionOf(sfen)
  const out: string[] = []
  for (const usi of pv.slice(0, plies)) {
    const move = p.createMoveByUSI(usi)
    if (!move || move.usi !== usi || !p.isValidMove(move)) break
    out.push(formatMove(p, move))
    p.doMove(move)
  }
  return out.join(' ') + (out.length === plies && pv.length > plies ? ' …' : '')
}

export function explainMistake(sfen: string, usi: string, best: Candidate, reply: Candidate | null): string[] {
  const position = positionOf(sfen)
  const move = position.createMoveByUSI(usi)
  if (!move) return []
  const reasons: string[] = []
  const after = position.clone()
  after.doMove(move)
  const capturedValue = move.capturedPieceType ? worth(move.capturedPieceType) : 0
  const loss = lossOn(after, move)
  if ('mate' in best.score && best.score.mate > 0 && best.move !== usi)
    reasons.push(i18n.t('moveFacts.missedMate', { count: best.score.mate, line: lineText(sfen, best.pv, Math.min(best.score.mate, 6)) }))
  if (reply && 'mate' in reply.score && reply.score.mate > 0)
    reasons.push(
      i18n.t('mate' in best.score && best.score.mate < 0 ? 'moveFacts.opponentMate' : 'moveFacts.allowsMate', {
        count: reply.score.mate,
        line: lineText(after.sfen, reply.pv, Math.min(reply.score.mate, 6)),
      }),
    )
  for (const square of newlyHanging(position, after, move))
    reasons.push(i18n.t('moveFacts.leavesHanging', { piece: pieceName(after.board.at(square)!.type), square: squareName(square.usi) }))
  if (reply) {
    const replyMove = after.createMoveByUSI(reply.move)
    const piece = { piece: pieceName(after.board.at(move.to)!.type), square: squareName(move.to.usi) }
    const free = (capture: Move) => !capturesOn(played(after, capture), move.to).length
    if (loss > 0 && replyMove?.to.equals(move.to) && after.isValidMove(replyMove) && free(replyMove))
      reasons.push(i18n.t('moveFacts.canBeTaken', { ...piece, move: formatMove(after, replyMove) }))
    else if (loss >= GIVEN && capturesOn(after, move.to).some(free)) reasons.push(i18n.t('moveFacts.enPrise', piece))
    const { swing, captured } = materialSwing(after, reply.pv, move.color, 4, 3)
    const lost = captured.filter((c) => c.by !== move.color).map((c) => pieceName(c.type))
    if (swing + capturedValue <= -4 && lost.length)
      reasons.push(i18n.t('moveFacts.losesMaterial', { pieces: lost.join(i18n.t('moveFacts.sep')), line: lineText(after.sfen, reply.pv, 3) }))
    const threat = describeMove(after.sfen, reply.move)
    if (threat.length)
      reasons.push(
        i18n.t('moveFacts.strongestReply', { move: formatMove(after, after.createMoveByUSI(reply.move)!), what: threat.join(i18n.t('moveFacts.sep')) }),
      )
  }
  if (best.move !== usi) {
    const { swing } = materialSwing(position, best.pv, move.color, 6)
    if (swing >= 4) reasons.push(i18n.t('moveFacts.bestWins', { move: lineText(sfen, [best.move], 1), line: lineText(sfen, best.pv, 3) }))
  }
  return reasons
}

export function reviewReasons(sfen: string, review: Pick<MoveReview, 'usi' | 'label' | 'best' | 'reply'>): string[] {
  const { usi, label, best, reply } = review
  const critical = (reply && 'mate' in reply.score && reply.score.mate > 0) || ('mate' in best.score && best.score.mate > 0 && best.move !== usi)
  const explain = critical || ['inaccuracy', 'mistake', 'miss', 'blunder'].includes(label)
  return [...new Set([...(explain ? explainMistake(sfen, usi, best, reply) : []), ...describeMove(sfen, usi)])]
}

export function bestMoveReasons(sfen: string, best: Candidate): string[] {
  const what = describeMove(sfen, best.move)
  const reasons = what.length ? [i18n.t('moveFacts.bestDoes', { move: lineText(sfen, [best.move], 1), what: what.join(i18n.t('moveFacts.sep')) })] : []
  reasons.push(i18n.t('moveFacts.engineLine', { line: lineText(sfen, best.pv, 8) }))
  return reasons
}

function givenOn(sfen: string, usi: string) {
  const position = positionOf(sfen)
  const move = position.createMoveByUSI(usi)
  return move ? lossOn(played(position, move), move) : 0
}

function checkmates(sfen: string, usi: string) {
  const position = positionOf(sfen)
  const move = position.createMoveByUSI(usi)
  const after = move && played(position, move)
  return !!after?.checked && !hasLegalMove(after)
}

const isTaken = (usi: string, answer: string | undefined) => !!answer && answer.slice(2, 4) === usi.slice(2, 4)

/** The answer takes the piece that just moved, and the engine agrees that this hurts. */
export function givesAway(sfen: string, { usi, best, reply, after }: Pick<MoveReview, 'usi' | 'best' | 'reply' | 'after'>) {
  return best.move !== usi && isTaken(usi, reply?.move) && scoreToCp(best.score) - scoreToCp(after) >= CLEAR_LOSS && givenOn(sfen, usi) >= GIVEN
}

const SWING = /^(2h[1-9]h|8b[1-9]b)$/
const QUIET_HANDS = /^[bp\d-]+$/i
const CLEAR_LOSS = 150
const HOME = positionOf(InitialPositionSFEN.STANDARD).board
const OPENING_MOVED = 16
const SWING_LIMIT = 0.1
const PUNISHED_SWING_LIMIT = 0.08

const movedPieces = ({ board }: Position) =>
  HOME.listNonEmptySquares().filter((square) => {
    const home = HOME.at(square)!
    const piece = board.at(square)
    return piece?.type !== home.type || piece.color !== home.color
  }).length

function openingChoice(sfen: string, usi: string) {
  const [, turn, hands] = sfen.split(' ')
  const position = positionOf(sfen)
  if (usi[1] === '*' || !QUIET_HANDS.test(hands) || movedPieces(position) > OPENING_MOVED || givenOn(sfen, usi) >= GIVEN_AWAY) return null
  const swings = SWING.test(usi) && position.board.at(Square.newByUSI(usi.slice(0, 2))!)?.type === PieceType.ROOK
  return swings && usi[1] === (turn === 'b' ? 'h' : 'b') ? 'strategy' : 'development'
}

function strikes(sfen: string, usi: string, answer: string | undefined) {
  const position = positionOf(sfen)
  const move = position.createMoveByUSI(usi)
  if (!answer || !move || !position.doMove(move)) return false
  const reply = position.createMoveByUSI(answer)
  if (!reply) return false
  const { file, rank } = reply.to
  const facing = position.board.at(new Square(file, rank + (reply.color === Color.BLACK ? -1 : 1)))
  return !!reply.capturedPieceType || (reply.pieceType === PieceType.PAWN && !!facing && facing.color !== reply.color)
}

export function classify(params: { sfen: string; usi: string; before: Analysis; after: Analysis | null; inBook: boolean; previousLoss?: number }): MoveReview {
  const { sfen, usi, before, after, inBook } = params
  const best = before.candidates[0]
  const mates = checkmates(sfen, usi)
  const reply = (!mates && after?.candidates[0]) || null
  const afterScore = mates ? { mate: 1 } : reply ? negate(reply.score) : best.score
  const bestWp = scoreWinRate(best.score)
  const userWp = scoreWinRate(afterScore)
  const loss = Math.max(0, best.move === usi || mates ? 0 : bestWp - userWp)
  const second = before.candidates[1]
  const onlyMove = second ? bestWp - scoreWinRate(second.score) >= 0.1 : false

  const choice = openingChoice(sfen, usi)
  const strategic = choice === 'strategy' && loss < (strikes(sfen, usi, reply?.move) ? PUNISHED_SWING_LIMIT : SWING_LIMIT)
  const slack = choice === 'development' ? 0.05 : 0

  const given = givenOn(sfen, usi)
  const costly = givesAway(sfen, { usi, best, reply, after: afterScore })

  let label: Label
  if (costly && given >= GIVEN_AWAY && loss <= 0.2) label = 'mistake'
  else if (strategic || (inBook && loss < 0.18)) label = 'book'
  else if (best.move === usi && given >= GIVEN && userWp >= 0.45 && bestWp < 0.95) label = 'brilliant'
  else if (best.move === usi && onlyMove && bestWp >= 0.45) label = 'great'
  else if (best.move === usi || mates) label = 'best'
  else if (loss <= 0.02 && !costly) label = 'excellent'
  else if (loss <= 0.05 + slack && !costly) label = 'good'
  else if (loss <= 0.1 + slack) label = 'inaccuracy'
  else if (loss <= 0.2) label = (params.previousLoss ?? 0) >= 0.1 && bestWp >= 0.6 ? 'miss' : 'mistake'
  else label = (params.previousLoss ?? 0) >= 0.1 && bestWp >= 0.6 && userWp >= 0.4 ? 'miss' : 'blunder'

  return {
    usi,
    label,
    loss,
    before: best.score,
    after: afterScore,
    best,
    reply,
    reasons: [...(strategic ? [i18n.t('moveFacts.strategyChoice')] : []), ...reviewReasons(sfen, { usi, label, best, reply })],
    bestReasons: best.move === usi ? [] : bestMoveReasons(sfen, best),
  }
}

export function usiPosition(sfen: string): string {
  return `position sfen ${sfen}`
}

export const usiGame = (start: string, moves: readonly string[]) => usiPosition(moves.length ? `${start} moves ${moves.join(' ')}` : start)

export async function reviewMove(
  sfen: string,
  usi: string,
  opts: { inBook?: boolean; movetime?: number; previousLoss?: number; idle?: boolean; signal?: AbortSignal; verifyCheck?: boolean } = {},
): Promise<MoveReview> {
  const movetime = opts.movetime ?? 300
  const before = await analyze(usiPosition(sfen), { multipv: 3, movetime, idle: opts.idle, signal: opts.signal })
  const position = positionOf(sfen)
  const move = position.createMoveByUSI(usi)
  if (!move || !position.doMove(move)) throw new Error(`illegal ${usi}`)
  const known = before.candidates.find((c) => c.move === usi && c.pv.length > 1)
  const after: Analysis = known
    ? { bestmove: known.pv[1], candidates: [{ ...known, move: known.pv[1], pv: known.pv.slice(1), score: negate(known.score) }] }
    : await analyze(usiPosition(position.sfen), { multipv: 3, movetime, idle: opts.idle, signal: opts.signal })
  const grade = (result: Analysis) => classify({ sfen, usi, before, after: result, inBook: opts.inBook ?? false, previousLoss: opts.previousLoss })
  const review = grade(after)
  if (!opts.verifyCheck || !position.checked || review.loss > 0.05 || !givesAway(sfen, review)) return review
  const reply = await analyze(usiPosition(position.sfen), { multipv: 1, movetime: movetime * 2, maxDepth: 18, idle: opts.idle, signal: opts.signal })
  return reply.candidates.length ? grade(reply) : review
}
