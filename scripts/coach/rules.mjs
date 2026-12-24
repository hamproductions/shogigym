import { Color, PieceType, Position, Square, unpromotedPieceType } from 'tsshogi'

const NAMES = {
  pawn: PieceType.PAWN,
  lance: PieceType.LANCE,
  knight: PieceType.KNIGHT,
  silver: PieceType.SILVER,
  gold: PieceType.GOLD,
  bishop: PieceType.BISHOP,
  rook: PieceType.ROOK,
  king: PieceType.KING,
  tokin: PieceType.PROM_PAWN,
  'promoted lance': PieceType.PROM_LANCE,
  'promoted knight': PieceType.PROM_KNIGHT,
  'promoted silver': PieceType.PROM_SILVER,
  horse: PieceType.HORSE,
  dragon: PieceType.DRAGON,
}
const VALUES = {
  [PieceType.PAWN]: 1,
  [PieceType.LANCE]: 3,
  [PieceType.KNIGHT]: 4,
  [PieceType.SILVER]: 5,
  [PieceType.GOLD]: 6,
  [PieceType.BISHOP]: 8,
  [PieceType.ROOK]: 10,
  [PieceType.KING]: 100,
  [PieceType.PROM_PAWN]: 7,
  [PieceType.PROM_LANCE]: 6,
  [PieceType.PROM_KNIGHT]: 6,
  [PieceType.PROM_SILVER]: 6,
  [PieceType.HORSE]: 10,
  [PieceType.DRAGON]: 12,
}
const HAND = [PieceType.PAWN, PieceType.LANCE, PieceType.KNIGHT, PieceType.SILVER, PieceType.GOLD, PieceType.BISHOP, PieceType.ROOK]
const RANKS = '一二三四五六七八九'
const WIDE = '１２３４５６７８９'

export const typeOf = (name) => NAMES[name]
export const price = (type) => VALUES[type] + VALUES[unpromotedPieceType(type)]
export const other = (color) => (color === Color.BLACK ? Color.WHITE : Color.BLACK)
export const at = (sfen) => Position.newBySFEN(sfen)
export const squareOf = (text) => new Square(Number(text[0]), RANKS.indexOf(text[1]) + 1)
export const nameOf = (square) => `${square.file}${RANKS[square.rank - 1]}`
export const landing = (text) => {
  const found = /[☗☖]\s*([１-９])([一二三四五六七八九])/.exec(text)
  return found ? new Square(WIDE.indexOf(found[1]) + 1, RANKS.indexOf(found[2]) + 1) : null
}

export function turned(position, color) {
  const next = position.clone()
  next.setColor(color)
  return next
}

export function play(position, usi) {
  const next = position.clone()
  const move = next.createMoveByUSI(usi)
  return move && next.doMove(move) ? next : null
}

export const own = (position, color) => position.board.listNonEmptySquares().filter((square) => position.board.at(square).color === color)
export const find = (position, color, type) => own(position, color).filter((square) => position.board.at(square).type === type)

const variants = (position, from, to) => {
  const move = position.createMove(from, to)
  return move ? [move.withPromote(), move].filter((one, i, all) => position.isValidMove(one) && all.findIndex((two) => two.usi === one.usi) === i) : []
}

export const movesTo = (position, to) => own(position, position.color).flatMap((from) => variants(position, from, to))
export const captures = (position, to) => (position.board.at(to)?.color === other(position.color) ? movesTo(position, to) : [])

export function legal(position) {
  const board = Square.all.flatMap((to) => movesTo(position, to))
  const empty = Square.all.filter((to) => !position.board.at(to))
  const hand = position.hand(position.color)
  const drops = HAND.filter((type) => hand.count(type)).flatMap((type) => empty.flatMap((to) => variants(position, type, to)))
  return [...board, ...drops]
}

export const mated = (position) => position.checked && !legal(position).length

export function gain(position, to, standing = position.board.at(to)?.type, depth = 0) {
  if (!standing || depth > 8) return 0
  const best = new Map()
  for (const move of captures(position, to)) if (!best.has(move.pieceType) || move.promote) best.set(move.pieceType, move)
  let most = 0
  for (const move of best.values()) most = Math.max(most, price(standing) - gain(play(position, move.usi), to, move.pieceType, depth + 1))
  return most
}

export function netOf(position, usi) {
  const move = position.createMoveByUSI(usi)
  const taken = move.capturedPieceType ? price(move.capturedPieceType) : 0
  return taken - gain(play(position, usi), move.to, move.pieceType)
}

export function reach(position, from) {
  const { color } = position.board.at(from)
  return Square.all.filter((to) => position.board.at(to)?.color !== color && position.listAttackers(to).some((square) => square.equals(from)))
}

export const aims = (position, to, color) => position.listAttackers(to).filter((square) => position.board.at(square).color === color)

export function pile(position, to, color) {
  const copy = position.clone()
  let count = 0
  for (let found = aims(copy, to, color); found.length; found = aims(copy, to, color)) {
    count += found.length
    for (const square of found) copy.board.remove(square)
  }
  return count
}

export const near = (a, b) => Math.max(Math.abs(a.file - b.file), Math.abs(a.rank - b.rank))
export const exits = (position, color) => {
  const [king] = find(position, color, PieceType.KING)
  const view = turned(position, color)
  return king ? Square.all.filter((to) => near(to, king) === 1 && variants(view, king, to).length).length : 0
}
export const camp = (square, color) => (color === Color.BLACK ? square.rank : 10 - square.rank)

const worthOf = (score) => ('mate' in score ? Math.sign(score.mate) * 30000 : score.cp)
export const costOf = (review) => worthOf(review.best.score) - worthOf(review.after)
/** The engine answers by taking the piece, and that costs at least a pawn and a half. */
export const lostBy = (review) => review.best.move !== review.usi && costOf(review) >= 150 && review.reply?.move.slice(2, 4) === review.usi.slice(2, 4)
