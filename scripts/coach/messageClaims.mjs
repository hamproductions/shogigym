import { PieceType } from 'tsshogi'
import { aims, captures, find, gain, landing, legal, mated, netOf, other, play, price, squareOf, turned, typeOf } from './rules.mjs'

const LEAST = 6

const holds = (position, square, color, piece) => {
  const found = position.board.at(squareOf(square))
  return found?.color === color && found.type === typeOf(piece)
}
const takers = ({ position }, square) => captures(position, squareOf(square))
const profit = (position, move) => netOf(position, move.usi)
const free = ({ position }, square) => takers({ position }, square).some((move) => !captures(play(position, move.usi), move.to).length)
const theirTurn = ({ position }) => turned(position, other(position.color))
const wanted = (turn, text) => {
  const view = theirTurn(turn)
  const move = view.createMoveByUSI(turn.next.usi)
  return move && view.isValidMove(move) && landing(text)?.equals(move.to) ? { view, move, after: play(view, move.usi) } : null
}
const hitsOwn = (turn, text, piece, least = LEAST) => {
  const threat = wanted(turn, text)
  const again = threat && turned(threat.after, threat.view.color)
  return (
    !!threat &&
    find(threat.after, turn.position.color, typeOf(piece)).some((square) =>
      captures(again, square).some((move) => move.from.equals(threat.move.to) && profit(again, move) >= least),
    )
  )
}

const ways = ({ position }, text) => {
  const [king] = find(position, position.color, PieceType.KING)
  const checkers = aims(position, king, other(position.color))
  const kinds = new Set(legal(position).map((move) => (move.pieceType === PieceType.KING ? 'move the king' : 'other')))
  const taking = legal(position).some((move) => checkers.some((square) => square.equals(move.to)))
  const blocking = legal(position).some((move) => move.pieceType !== PieceType.KING && !checkers.some((square) => square.equals(move.to)))
  const real = [kinds.has('move the king') && 'move the king', taking && 'take that piece', blocking && 'block it'].filter(Boolean)
  return real.join(' / ') === text
}

const CLAIMS = {
  check: (t, v) => t.position.checked && holds(t.position, v.square, other(t.position.color), v.piece) && ways(t, v.ways),
  mateNow: ({ position }) => legal(position).some((move) => mated(play(position, move.usi))),
  mate: (t, v) => t.mateIn(v.count, true) && t.engineMate(Number(v.count)),
  mateQuiet: (t, v) => t.mateIn(v.count, false) && !t.mateIn(v.count, true) && t.engineMate(Number(v.count)),
  'chance.free': (t, v) => holds(t.position, v.square, other(t.position.color), v.piece) && free(t, v.square) && t.worthwhile(squareOf(v.square)),
  'chance.trade': (t, v) =>
    holds(t.position, v.square, other(t.position.color), v.piece) &&
    takers(t, v.square).some((move) => profit(t.position, move) > 0) &&
    t.worthwhile(squareOf(v.square)),
  'chance.back': (t, v) =>
    holds(t.position, v.square, other(t.position.color), v.piece) &&
    t.tookOn === squareOf(v.square).usi &&
    takers(t, v.square).some((move) => profit(t.position, move) > 0) &&
    t.worthwhile(squareOf(v.square)),
  'chance.attacker': (t, v) =>
    holds(t.position, v.square, other(t.position.color), v.piece) &&
    t.next.usi.slice(0, 2) === squareOf(v.square).usi &&
    takers(t, v.square).some((move) => profit(t.position, move) > 0) &&
    t.worthwhile(squareOf(v.square)),
  look: (t, v) => takers(t, v.square).some((move) => move.from.equals(squareOf(v.from)) && move.pieceType === typeOf(v.piece)),
  watch: (t, v) => holds(t.position, v.square, t.position.color, v.piece),
  watchHand: (t, v) => t.position.hand(t.position.color).count(typeOf(v.piece)) > 0,
  'danger.take': (t, v) => {
    const threat = wanted(t, v.move)
    return (
      !!threat && holds(t.position, v.square, t.position.color, v.piece) && threat.move.to.equals(squareOf(v.square)) && profit(threat.view, threat.move) > 0
    )
  },
  'danger.mate': (t, v) => mated(wanted(t, v.move)?.after ?? t.position),
  'danger.mating': (t, v) => !!wanted(t, v.move) && t.engineThreatMate(),
  'danger.fork': (t, v) => hitsOwn(t, v.move, v.first) && hitsOwn(t, v.move, v.second, 1),
  'danger.checkFork': (t, v) => hitsOwn(t, v.move, v.first) && wanted(t, v.move).after.checked && holds(t.position, v.firstSquare, t.position.color, v.first),
  'danger.enter': (t, v) => {
    const threat = wanted(t, v.move)
    return !!threat && threat.move.promote && threat.move.pieceType === typeOf(v.piece) && !captures(threat.after, threat.move.to).length
  },
}

const quiet = Object.entries(CLAIMS).flatMap(([key, claim]) => (key.startsWith('danger.') ? [[key.replace('danger.', 'threat.'), claim]] : []))
export const MESSAGE_CLAIMS = { ...CLAIMS, ...Object.fromEntries(quiet), 'chance.seen': CLAIMS['chance.trade'] }

const answered = ({ after, review }) => (review.reply ? play(after, review.reply.move) : null)

export function exchangeHolds({ before, after, review, answer }, key, values) {
  const played = before.createMoveByUSI(review.usi)
  const reply = after.createMoveByUSI(answer)
  const result = play(after, answer)
  if (!result || result.checked) return false
  if (review.best.move === review.usi || !['mistake', 'miss', 'blunder'].includes(review.label)) return false
  if (key === 'exchange.escaped' || key === 'exchange.missed' || key === 'chance.again') {
    const best = before.createMoveByUSI(review.best.move)
    if (!best || !before.isValidMove(best) || !best.to.equals(reply.from) || best.capturedPieceType !== reply.pieceType || netOf(before, best.usi) < LEAST)
      return false
    if (key === 'exchange.escaped')
      return (
        !reply.capturedPieceType && reply.pieceType === typeOf(values.taker) && best.to.equals(squareOf(values.square)) && !captures(result, reply.to).length
      )
  }
  if (!reply.capturedPieceType || !reply.to.equals(squareOf(values.square))) return false
  if (key === 'chance.again') {
    if (!holds(result, values.square, reply.color, values.piece) || !captures(result, reply.to).some((m) => netOf(result, m.usi) >= LEAST)) return false
  } else if (reply.capturedPieceType !== typeOf(values.lost) || (values.taker && reply.pieceType !== typeOf(values.taker))) return false
  if (key === 'exchange.missed' || key === 'chance.again') return true
  if (!played.to.equals(reply.to) || captures(result, reply.to).length || netOf(before, played.usi) > -LEAST) return false
  if (key === 'exchange.check') return after.checked && reply.pieceType === PieceType.KING
  if (!aims(before, played.to, reply.color).some((from) => reply.from.equals(from))) return false
  if (key === 'exchange.loose') return !played.capturedPieceType
  return key === 'exchange.guard' && played.capturedPieceType === typeOf(values.captured)
}

export const PROBLEM_CLAIMS = {
  'problem.missedMateNow': ({ before, review }) => mated(play(before, review.best.move)),
  'problem.missedMate': ({ engineMissed }) => engineMissed(),
  'problem.allowsMateNow': (scene) => mated(answered(scene)),
  'problem.allowsMate': ({ engineAllowed }) => engineAllowed(),
  'problem.taken': ({ after, me }, v) =>
    holds(after, v.square, me, v.piece) &&
    captures(after, squareOf(v.square)).some((move) => profit(after, move) > 0) &&
    gain(after, squareOf(v.square)) >= LEAST / 2,
  'problem.took': ({ after, answer, me }, v) =>
    holds(after, v.square, me, v.piece) && answer.slice(2, 4) === squareOf(v.square).usi && landing(v.move)?.equals(squareOf(v.square)) !== false,
  'problem.spared': ({ after, answer, me }, v) =>
    holds(after, v.square, me, v.piece) && answer.slice(2, 4) !== squareOf(v.square).usi && captures(after, squareOf(v.square)).length > 0,
  'problem.missed': ({ before, me }, v) =>
    holds(before, v.square, other(me), v.piece) && captures(before, squareOf(v.square)).some((move) => profit(before, move) > 0),
  'problem.loses': ({ after, review, me }, v) => {
    let position = after
    const lost = []
    for (const usi of review.reply.pv.slice(0, 3)) {
      const move = position.createMoveByUSI(usi)
      if (move.capturedPieceType && move.color !== me) lost.push(price(move.capturedPieceType))
      position = play(position, usi)
    }
    const told = v.pieces.split(', ').map((name) => price(typeOf(name)))
    return told.join() === lost.join()
  },
  'problem.better': ({ review, usi }) => review.best.move !== usi,
  'problem.plain': ({ review, usi }) => review.best.move !== usi,
}
