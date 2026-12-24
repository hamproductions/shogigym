import { Color, PieceType, Square } from 'tsshogi'
import {
  aims,
  camp,
  captures,
  exits,
  find,
  gain,
  lostBy,
  mated,
  nameOf,
  near,
  netOf,
  other,
  own,
  pile,
  play,
  price,
  reach,
  squareOf,
  turned,
  typeOf,
} from './rules.mjs'

const GENERALS = [PieceType.GOLD, PieceType.SILVER]
const ROOKS = [PieceType.ROOK, PieceType.DRAGON]
const LEAST = 6

const here = ({ after, me }, square, piece) => {
  const found = after.board.at(squareOf(square))
  return found?.color === me && (!piece || found.type === typeOf(piece))
}
const theirs = ({ after, me }, square, piece) => {
  const found = after.board.at(squareOf(square))
  return found?.color === other(me) && found.type === typeOf(piece)
}
const takes = ({ before, move }, square, piece) => {
  const found = before.board.at(squareOf(square))
  return move.to.equals(squareOf(square)) && found?.color === other(move.color) && found.type === typeOf(piece)
}
const backs = ({ after, move }) => captures(after, move.to).length
const mine = (scene) => turned(scene.after, scene.me)
const guardsOf = ({ after, me }) => {
  const [king] = find(after, me, PieceType.KING)
  return own(after, me).filter((square) => GENERALS.includes(after.board.at(square).type) && near(square, king) === 1).length
}
const winnable = (scene, square, least = LEAST) =>
  captures(mine(scene), squareOf(square)).some(
    (move) =>
      move.from.equals(scene.move.to) &&
      price(scene.after.board.at(squareOf(square)).type) - gain(play(mine(scene), move.usi), move.to, move.pieceType) >= least,
  )
const beside = (scene, type) => find(scene.after, scene.me, type)
const attacked = (scene, square) => captures(turned(scene.before, other(scene.me)), squareOf(square))
const checked = ({ after }) => after.checked

export const IDEA_CLAIMS = {
  'kinds.mate': (s, v) => here(s, v.square, v.piece) && mated(s.after),
  'kinds.mating': (s, v) => s.engineMate(Number(v.count ?? 1)),
  'kinds.evadeTake': (s) => s.before.checked && aims(s.before, find(s.before, s.me, PieceType.KING)[0], other(s.me)).some((square) => square.equals(s.move.to)),
  'kinds.evadeMove': (s, v) => s.before.checked && here(s, v.square, 'king'),
  'kinds.evadeBlock': (s, v) => s.before.checked && s.move.pieceType !== PieceType.KING && here(s, v.square, v.piece),
  'kinds.fork': (s, v) =>
    here(s, v.square, v.piece) &&
    theirs(s, v.firstSquare, v.first) &&
    theirs(s, v.secondSquare, v.second) &&
    winnable(s, v.firstSquare) &&
    winnable(s, v.secondSquare, 1),
  'kinds.checkFork': (s, v) => checked(s) && theirs(s, v.firstSquare, v.first) && winnable(s, v.firstSquare),
  'kinds.takeBack': (s, v) => takes(s, v.square, v.captured) && s.previous?.slice(2, 4) === s.move.to.usi && s.previousTook,
  'kinds.bishopTrade': (s, v) => takes(s, v.square, 'bishop') && s.move.pieceType === PieceType.BISHOP && backs(s) > 0,
  'kinds.free': (s, v) => takes(s, v.square, v.captured) && !backs(s) && price(typeOf(v.captured)) >= LEAST,
  'kinds.fileOpen': (s, v) => takes(s, v.square, 'pawn') && s.move.pieceType === PieceType.ROOK && s.move.from.file === s.move.to.file,
  'kinds.pawnGrab': (s, v) => takes(s, v.square, 'pawn') && !backs(s),
  'kinds.winTrade': (s, v) => takes(s, v.square, v.captured) && netOf(s.before, s.move.usi) > 0,
  'kinds.sacrifice': (s, v) => takes(s, v.square, v.captured) && s.move.pieceType === typeOf(v.piece) && netOf(s.before, s.move.usi) < 0 && s.approved,
  'kinds.pawnTrade': (s, v) => takes(s, v.square, 'pawn') && s.move.pieceType === PieceType.PAWN && backs(s) > 0,
  'kinds.pawnBacked': (s, v) =>
    takes(s, v.square, 'pawn') &&
    s.move.pieceType === typeOf(v.piece) &&
    backs(s) > 0 &&
    captures(s.after, s.move.to).every((move) => captures(play(s.after, move.usi), move.to).length > 0),
  'kinds.pawnRisk': (s, v) => takes(s, v.square, 'pawn') && s.move.pieceType === typeOf(v.piece) && backs(s) > 0,
  'kinds.trade': (s, v) => takes(s, v.square, v.captured) && backs(s) > 0 && Math.abs(price(typeOf(v.captured)) - price(typeOf(v.piece))) < 3,
  'kinds.tradeUneven': (s, v) => takes(s, v.square, v.captured) && backs(s) > 0 && s.move.pieceType === typeOf(v.piece),
  'kinds.loose': (s, v) => here(s, v.square, v.piece) && backs(s) > 0 && netOf(s.before, s.move.usi) < 0 && !!s.review && lostBy(s.review),
  'kinds.check': (s, v) => checked(s) && aims(s.after, find(s.after, other(s.me), PieceType.KING)[0], s.me).some((square) => square.equals(squareOf(v.square))),
  'kinds.saveMove': (s, v) => s.move.from.equals(squareOf(v.square)) && attacked(s, v.square).length > 0 && gain(s.after, s.move.to) < LEAST,
  'kinds.saveGuard': (s, v) =>
    here(s, v.square, v.piece) &&
    attacked(s, v.square).length > 0 &&
    captures(s.after, squareOf(v.square)).some((move) => captures(play(s.after, move.usi), move.to).length > 0),
  'kinds.saveBlock': (s, v) => here(s, v.square, v.piece) && attacked(s, v.square).length > captures(s.after, squareOf(v.square)).length,
  'kinds.promotion': (s, v) => s.move.promote && here(s, v.square, v.piece),
  'kinds.attack': (s, v) =>
    theirs(s, v.square, v.piece) &&
    gain(mine(s), squareOf(v.square)) > 0 &&
    captures(mine(s), squareOf(v.square)).some((move) => move.pieceType === typeOf(v.by)),
  'kinds.attackFree': (s, v) =>
    theirs(s, v.square, v.piece) && captures(mine(s), squareOf(v.square)).length > 0 && !aims(s.after, squareOf(v.square), other(s.me)).length,
  'kinds.castle': (_, v) => v.name !== 'Right King',
  'kinds.strategy': (_, v) => v.name !== 'Right King',
  'kinds.kingHome': (s, v) => here(s, v.square, 'king') && guardsOf(s) === Number(v.count),
  'kinds.kingWalk': (s, v) =>
    here(s, v.square, 'king') && beside(s, PieceType.ROOK).some((rook) => Math.abs(rook.file - s.move.to.file) > Math.abs(rook.file - s.move.from.file)),
  'kinds.kingAway': (s, v) =>
    here(s, v.square, 'king') &&
    find(s.after, other(s.me), PieceType.ROOK).some((rook) => Math.abs(rook.file - s.move.to.file) > Math.abs(rook.file - s.move.from.file)),
  'kinds.kingStep': (s, v) => here(s, v.square, 'king'),
  'kinds.rookPawnContact': (s, v) =>
    here(s, v.square, 'pawn') &&
    captures(s.after, s.move.to).concat(captures(mine(s), ahead(s))).length > 0 &&
    beside(s, PieceType.ROOK).some((rook) => rook.file === s.move.to.file),
  'kinds.rookPawn': (s, v) => here(s, v.square, 'pawn') && beside(s, PieceType.ROOK).some((rook) => rook.file === s.move.to.file),
  'kinds.openBishop': (s, v) =>
    s.move.from.equals(squareOf(v.from)) && beside(s, PieceType.BISHOP).some((square) => reach(s.after, square).length > reach(s.before, square).length + 1),
  'kinds.closeBishop': (s, v) =>
    here(s, v.square, 'pawn') &&
    beside(s, PieceType.BISHOP).some((square) => Math.abs(square.file - s.move.to.file) === Math.abs(square.rank - s.move.to.rank)),
  'kinds.contact': (s, v) => here(s, v.square, 'pawn') && theirs(s, v.target, 'pawn') && ahead(s).equals(squareOf(v.target)),
  'kinds.edgeEscape': (s, v) => here(s, v.square, 'pawn') && exits(s.after, s.me) > exits(s.before, s.me),
  'kinds.edgePlan': (s, v) => here(s, v.square, 'pawn') && Math.abs(find(s.after, s.me, PieceType.KING)[0].file - s.move.to.file) <= 3,
  'kinds.edgeAttack': (s, v) => here(s, v.square, 'pawn') && Math.abs(find(s.after, other(s.me), PieceType.KING)[0].file - s.move.to.file) <= 4,
  'kinds.edgeSpace': (s, v) => here(s, v.square, 'pawn'),
  'kinds.room': (s, v) =>
    !s.after.board.at(squareOf(v.room)) && beside(s, typeOf(v.piece)).some((square) => reach(s.after, square).some((to) => to.equals(squareOf(v.room)))),
  'kinds.centre': (s, v) => here(s, v.square, 'pawn') && s.move.to.file === 5,
  'kinds.space': (s, v) =>
    here(s, v.square, 'pawn') &&
    reach(s.after, s.move.to)
      .concat(ownAhead(s))
      .some((to) => to.equals(squareOf(v.ahead))),
  'kinds.pressureWins': (s, v) => counts(s, v) && Number(v.count) > Number(v.guards) && gain(mine(s), squareOf(v.square)) > 0,
  'kinds.pressure': (s, v) => counts(s, v) && Number(v.count) <= Number(v.guards),
  'kinds.breakthrough': (s, v) => captureOrStep(s, v).length > 0,
  'kinds.guardFile': (s, v) =>
    here(s, v.to, v.piece) &&
    aims(s.after, squareOf(v.square), s.me).some((square) => square.equals(s.move.to)) &&
    find(s.after, other(s.me), PieceType.ROOK).some((rook) => rook.file === squareOf(v.square).file),
  'kinds.closeFile': (s, v) => here(s, v.square, 'pawn') && s.after.board.at(ahead(s))?.type === typeOf(v.piece),
  'kinds.invade': (s, v) => here(s, v.square, v.piece) && camp(s.move.to, s.me) <= 3,
  'kinds.support': (s, v) =>
    here(s, v.square, v.piece) &&
    aims(s.after, squareOf(v.square), other(s.me)).length > 0 &&
    aims(s.after, squareOf(v.square), s.me).some((square) => square.equals(squareOf(v.to))),
  'kinds.connect': (s, v) => here(s, v.square, v.piece) && aims(s.after, squareOf(v.square), s.me).some((square) => square.equals(squareOf(v.to))),
  'kinds.openLine': (s, v) =>
    here(s, v.square, v.piece) && reach(s.after, squareOf(v.square)).length - reach(s.before, squareOf(v.square)).length === Number(v.count),
  'kinds.cutoff': (s, v) => exits(s.after, other(s.me)) === Number(v.now) && exits(s.before, other(s.me)) === Number(v.was) && Number(v.now) < Number(v.was),
  'kinds.swing': (s, v) => s.move.pieceType === PieceType.ROOK && s.move.to.file === Number(v.file),
  'kinds.aimRook': (s, v) => s.move.pieceType === PieceType.ROOK && s.move.to.file === Number(v.file),
  'kinds.silverClimb': (s, v) =>
    here(s, v.square, 'silver') && beside(s, PieceType.ROOK).some((rook) => rook.file === Number(v.file) && Math.abs(rook.file - s.move.to.file) <= 1),
  'kinds.guardKing': (s, v) => here(s, v.square, v.piece) && guardsOf(s) === Number(v.count),
  'kinds.knightJump': (s, v) => here(s, v.square, 'knight'),
  'kinds.dropGuard': (s, v) => here(s, v.square, v.piece) && s.move.usi[1] === '*' && camp(s.move.to, s.me) >= 7,
  'kinds.dropFront': (s, v) => here(s, v.square, v.piece) && s.move.usi[1] === '*',
  'kinds.stepAside': (s, v) => here(s, v.square, v.piece) && aims(s.before, s.move.from, other(s.me)).length > 0,
  'kinds.develop': (s, v) =>
    here(s, v.square, v.piece) && reach(s.after, s.move.to).length === Number(v.now) && reach(s.before, s.move.from).length === Number(v.was),
  'kinds.retreat': (s, v) => here(s, v.square, v.piece) && camp(s.move.to, s.me) > camp(s.move.from, s.me),
  'kinds.reposition': (s, v) => here(s, v.square, v.piece),
  'tactics.底歩': (s) =>
    camp(s.move.to, s.me) === 9 && own(s.after, other(s.me)).some((square) => square.rank === s.move.to.rank && ROOKS.includes(s.after.board.at(square).type)),
  'tactics.合わせの歩': (s) => s.after.board.at(ahead(s))?.type === PieceType.PAWN && s.after.board.at(ahead(s)).color === other(s.me),
  'tactics.焦点の歩': (s) => aims(s.after, s.move.to, other(s.me)).length >= 2,
  'tactics.叩きの歩': (s) => s.after.board.at(ahead(s))?.color === other(s.me),
  'tactics.垂れ歩': (s) => camp(s.move.to, s.me) === 4 && !s.after.board.at(ahead(s)) && gain(s.after, s.move.to) <= 0,
  'tactics.頭金': (s) => checked(s) && s.after.board.at(ahead(s))?.type === PieceType.KING,
  'tactics.尻金': checked,
  'tactics.肩銀': checked,
  'tactics.一間竜': (s) => checked(s) && near(s.move.to, find(s.after, other(s.me), PieceType.KING)[0]) === 2,
  'tactics.両王手': (s) => aims(s.after, find(s.after, other(s.me), PieceType.KING)[0], s.me).length === 2,
  'tactics.空き王手': (s) => checked(s) && !aims(s.after, find(s.after, other(s.me), PieceType.KING)[0], s.me).some((square) => square.equals(s.move.to)),
  'tactics.吊るし桂': (s) => !checked(s) && here(s, nameSquare(s), 'knight'),
  'tactics.腹銀': (s) => !checked(s) && near(s.move.to, find(s.after, other(s.me), PieceType.KING)[0]) === 1,
  'tactics.捨て駒の王手': (s) => checked(s) && backs(s) > 0 && s.approved && netOf(s.before, s.move.usi) < 0,
}

const HINTS = [
  [/^There is a checkmate right now/, (s) => mated(s.after)],
  [/checkmate/, (s) => s.mates],
  [/a check\b|useful check/, (s) => checked(s)],
  [/^You are in check/, (s) => s.before.checked],
  [/free to take/, (s) => !!s.move.capturedPieceType && !backs(s)],
  [/pawn to take|loose pawn|take the pawn/, (s) => s.move.capturedPieceType === PieceType.PAWN],
  [/has no guard/, (s, v) => !aims(s.after, squareOf(v.square), other(s.me)).length],
  [/about to be taken/, (s) => attacked(s, nameOf(s.move.from)).length > 0],
  [/standing under attack/, (s) => aims(s.before, s.move.from, other(s.me)).length > 0],
  [/blocked by its own pawn/, (s) => s.move.pieceType === PieceType.PAWN],
  [/further from your rook/, (s) => farther(s, s.me)],
  [/further from the enemy rook/, (s) => farther(s, other(s.me))],
  [/under fire/, (s, v) => aims(s.after, squareOf(v.square), other(s.me)).length > 0],
  [/is close to|will start|is alone|is thin|is attacking alone|hole in/, () => false],
]
const farther = ({ after, move }, color) =>
  find(after, color, PieceType.ROOK).some((rook) => Math.abs(rook.file - move.to.file) > Math.abs(rook.file - move.from.file))
export const hintHolds = (hint, scene, values) => HINTS.every(([words, claim]) => !words.test(hint) || claim(scene, values))

function ahead({ move, me }) {
  return new Square(move.to.file, move.to.rank + (me === Color.BLACK ? -1 : 1))
}
const ownAhead = (scene) => (scene.after.board.at(ahead(scene)) ? [ahead(scene)] : [])
const nameSquare = ({ move }) => `${move.to.file}${'一二三四五六七八九'[move.to.rank - 1]}`
const counts = (scene, { square, piece, count, guards }) =>
  theirs(scene, square, piece) &&
  pile(scene.after, squareOf(square), scene.me) === Number(count) &&
  pile(scene.after, squareOf(square), other(scene.me)) === Number(guards)
const captureOrStep = (scene, { piece, square }) => {
  const view = mine(scene)
  return find(scene.after, scene.me, typeOf(piece)).filter((from) => {
    const move = view.createMove(from, squareOf(square))?.withPromote()
    return move && view.isValidMove(move) && !captures(play(view, move.usi), move.to).length
  })
}
