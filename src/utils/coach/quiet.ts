import { Color, PieceType, Square, type Position } from 'tsshogi'
import { squareName } from '@/utils/notation'
import { aimedAt, capturesOn, grabAt, legalMove, passed, playMove } from './exchange'
import { pieceWord } from './names'
import type { Idea, Scene } from './scene'

const GENERALS = [PieceType.GOLD, PieceType.SILVER, PieceType.PROM_PAWN, PieceType.PROM_LANCE, PieceType.PROM_KNIGHT, PieceType.PROM_SILVER, PieceType.HORSE]
const KING_GUARDS = [PieceType.GOLD, PieceType.SILVER]
const LONG = [PieceType.ROOK, PieceType.BISHOP, PieceType.LANCE, PieceType.HORSE, PieceType.DRAGON]

const own = (square: Square, color: Color) => (color === Color.BLACK ? square : new Square(10 - square.file, 10 - square.rank))
const gap = (a: Square, b: Square) => Math.max(Math.abs(a.file - b.file), Math.abs(a.rank - b.rank))
const find = (position: Position, color: Color, type: PieceType) =>
  position.board.listSquaresByColor(color).find((square) => position.board.at(square)!.type === type) ?? null
const turnOf = (position: Position, color: Color) => {
  const next = position.clone()
  next.setColor(color)
  return next
}
const guards = (position: Position, color: Color, king: Square) =>
  position.board.listSquaresByColor(color).filter((square) => KING_GUARDS.includes(position.board.at(square)!.type) && gap(square, king) === 1).length

const aimedDirectly = (position: Position, target: Square, color: Color) =>
  position.listAttackers(target).some((square) => position.board.at(square)?.color === color)

const reach = (position: Position, from: Square) =>
  Square.all.filter((to) => {
    const piece = position.board.at(to)
    return !to.equals(from) && piece?.color !== position.board.at(from)!.color && position.listAttackers(to).some((square) => square.equals(from))
  }).length

const wayOut = (position: Position, color: Color, king: Square) => {
  const view = turnOf(position, color)
  return Square.all.filter((to) => gap(to, king) === 1 && legalMove(view, king, to)).length
}

function kingIdea({ before, after, me, foe, from, to }: Scene): Idea {
  const values = { square: squareName(to) }
  const rook = find(after, me, PieceType.ROOK)
  const near = guards(after, me, to)
  if (near >= 2 && near > guards(before, me, from!)) return { kind: 'kingHome', values: { ...values, count: near } }
  if (rook && Math.abs(to.file - rook.file) > Math.abs(from!.file - rook.file)) return { kind: 'kingWalk', values }
  const enemy = find(after, foe, PieceType.ROOK)
  if (enemy && Math.abs(to.file - enemy.file) > Math.abs(from!.file - enemy.file)) return { kind: 'kingAway', values }
  return { kind: 'kingStep', values }
}

function pawnIdea({ before, after, me, foe, from, to }: Scene): Idea | null {
  if (!from) return null
  const at = own(to, me)
  const left = own(from, me)
  const values = { square: squareName(to), file: to.file }
  const ahead = new Square(to.file, to.rank + (me === Color.BLACK ? -1 : 1))
  const blocker = ahead.valid ? after.board.at(ahead) : null
  const contact = blocker?.type === PieceType.PAWN && blocker.color === foe
  const bishop = find(after, me, PieceType.BISHOP)
  const home = bishop && own(bishop, me)
  const rook = find(after, me, PieceType.ROOK)
  const behind = !!rook && rook.file === to.file && own(rook, me).rank > at.rank && after.listAttackers(to).some((square) => square.equals(rook))
  if (behind) return contact ? { kind: 'rookPawnContact', values } : { kind: 'rookPawn', values }
  if (bishop && home?.file === 8 && home.rank === 8 && left.file === 7 && left.rank === 7 && reach(after, bishop) - reach(before, bishop) >= 2)
    return { kind: 'openBishop', values: { ...values, from: squareName(from) } }
  if (home && at.file === 6 && at.rank === 6 && ['88', '77'].includes(`${home.file}${home.rank}`) && !before.board.at(own(new Square(7, 7), me)))
    return { kind: 'closeBishop', values }
  if (contact) return { kind: 'contact', values: { ...values, target: squareName(ahead) } }
  if (to.file === 1 || to.file === 9) {
    const mine = find(after, me, PieceType.KING)
    const theirs = find(after, foe, PieceType.KING)
    if (mine && gap(mine, from) <= 1 && wayOut(after, me, mine) > wayOut(before, me, mine)) return { kind: 'edgeEscape', values }
    if (mine && Math.abs(mine.file - to.file) <= 3) return { kind: 'edgePlan', values }
    if (theirs && Math.abs(theirs.file - to.file) <= 3) return { kind: 'edgeAttack', values }
    return { kind: 'edgeSpace', values }
  }
  const view = turnOf(after, me)
  const guest = [PieceType.KNIGHT, PieceType.SILVER].find((type) =>
    after.board.listSquaresByColor(me).some((square) => after.board.at(square)!.type === type && legalMove(view, square, from)),
  )
  if (guest) return { kind: 'room', values: { ...values, piece: pieceWord(guest), room: squareName(from) } }
  return at.file === 5 ? { kind: 'centre', values } : ahead.valid ? { kind: 'space', values: { ...values, ahead: squareName(ahead) } } : null
}

function pressureIdea({ before, after, me, foe }: Scene): Idea | null {
  const targets = after.board
    .listSquaresByColor(foe)
    .filter((square) => after.board.at(square)!.type !== PieceType.KING)
    .flatMap((square) => {
      const count = aimedAt(after, square, me)
      if (count < 2 || count <= aimedAt(before, square, me)) return []
      return [{ square, count, guards: aimedAt(after, square, foe) }]
    })
    .sort((a, b) => b.count - b.guards - (a.count - a.guards) || b.count - a.count)
  const [target] = targets
  if (!target) return null
  const values = { square: squareName(target.square), piece: pieceWord(after.board.at(target.square)!.type), count: target.count, guards: target.guards }
  if (target.count <= target.guards) return { kind: 'pressure', values }
  const next = passed(after)
  return next && grabAt(next, target.square) ? { kind: 'pressureWins', values } : null
}

function breakIdea({ before, after, me }: Scene): Idea | null {
  const next = passed(after)
  if (!next) return null
  for (const type of [PieceType.ROOK, PieceType.BISHOP]) {
    const from = find(after, me, type)
    if (!from) continue
    const landing = (position: Position) =>
      Square.all.filter((to) => {
        const move = own(to, me).rank <= 3 ? legalMove(position, from, to) : null
        return !!move?.promote && !capturesOn(playMove(position, move), to).length
      })
    const now = landing(next)
    const old = before.board.at(from)?.type === type ? new Set(landing(before).map((to) => to.usi)) : new Set<string>()
    const fresh = now.find((to) => !old.has(to.usi))
    if (fresh) return { kind: 'breakthrough', values: { piece: pieceWord(type), square: squareName(fresh) } }
  }
  return null
}

function supportIdea({ before, after, me, foe, from, to }: Scene): Idea | null {
  const friends = after.board
    .listSquaresByColor(me)
    .filter((square) => !square.equals(to) && after.board.at(square)!.type !== PieceType.KING)
    .filter((square) => after.listAttackers(square).some((guard) => guard.equals(to)))
    .filter((square) => !from || !before.listAttackers(square).some((guard) => guard.equals(from)))
  const pressed = friends.find((square) => aimedDirectly(after, square, foe))
  if (pressed) return { kind: 'support', values: { piece: pieceWord(after.board.at(pressed)!.type), square: squareName(pressed), to: squareName(to) } }
  const linked = friends.find((square) => GENERALS.includes(after.board.at(square)!.type))
  return linked ? { kind: 'connect', values: { piece: pieceWord(after.board.at(linked)!.type), square: squareName(linked), to: squareName(to) } } : null
}

function fileIdea({ before, after, me, foe, from, to }: Scene): Idea | null {
  const rook = find(after, foe, PieceType.ROOK)
  if (!rook) return null
  const step = me === Color.BLACK ? -1 : 1
  const pawn = after.board
    .listSquaresByColor(me)
    .find((square) => square.file === rook.file && after.board.at(square)!.type === PieceType.PAWN && own(square, me).rank >= 6)
  if (!pawn) return null
  for (const square of [pawn, new Square(pawn.file, pawn.rank + step)]) {
    const newly = after.listAttackers(square).some((guard) => guard.equals(to)) && !(from && before.listAttackers(square).some((guard) => guard.equals(from)))
    if (newly) return { kind: 'guardFile', values: { piece: pieceWord(after.board.at(to)!.type), square: squareName(square), to: squareName(to) } }
  }
  return null
}

function lineIdea({ before, after, me, to }: Scene): Idea | null {
  for (const square of after.board.listSquaresByColor(me)) {
    const type = after.board.at(square)!.type
    if (square.equals(to) || !LONG.includes(type)) continue
    const gained = reach(after, square) - reach(before, square)
    if (gained >= 2) return { kind: 'openLine', values: { piece: pieceWord(type), square: squareName(square), count: gained } }
  }
  return null
}

export function quietIdea(scene: Scene): Idea | null {
  const { before, move, after, me, foe, from, to } = scene
  const type = move.pieceType
  const at = own(to, me)
  const king = find(after, me, PieceType.KING)
  const target = find(after, foe, PieceType.KING)
  const values = { piece: pieceWord(after.board.at(to)!.type), square: squareName(to), file: to.file }
  if (target && gap(to, target) <= 2) {
    const [was, now] = [wayOut(before, foe, target), wayOut(after, foe, target)]
    if (now < was) return { kind: 'cutoff', values: { ...values, was, now } }
  }
  const opened = breakIdea(scene)
  if (opened) return opened
  if (type === PieceType.KING) return kingIdea(scene)
  if (type === PieceType.PAWN && from) return pawnIdea(scene) ?? { kind: 'invade', values }
  if (type === PieceType.ROOK && from && at.rank >= 7 && from.rank === to.rank)
    return { kind: at.file >= 5 && own(from, me).file < 5 ? 'swing' : 'aimRook', values: { ...values, gote: Number(me === Color.WHITE) } }
  if (at.rank <= 3 && (!from || own(from, me).rank > at.rank)) return { kind: 'invade', values }
  const rook = find(after, me, PieceType.ROOK)
  if (type === PieceType.SILVER && from && at.rank < own(from, me).rank && at.rank <= 6 && rook && Math.abs(rook.file - to.file) <= 1)
    return { kind: 'silverClimb', values: { ...values, file: rook.file } }
  const settled = king && !(own(king, me).file === 5 && own(king, me).rank === 9)
  if (settled && KING_GUARDS.includes(after.board.at(to)!.type) && gap(to, king) === 1 && (!from || gap(from, king) > 1))
    return { kind: 'guardKing', values: { ...values, count: guards(after, me, king) } }
  const file = fileIdea(scene)
  if (file) return file
  const pressure = pressureIdea(scene)
  if (pressure) return pressure
  if (type === PieceType.KNIGHT && from) return { kind: 'knightJump', values }
  const support = supportIdea(scene) ?? lineIdea(scene)
  if (support) return support
  if (!from) return { kind: at.rank >= 7 ? 'dropGuard' : 'dropFront', values }
  if (aimedDirectly(before, from, foe) && aimedAt(before, from, foe) > aimedAt(before, from, me)) return { kind: 'stepAside', values }
  const [was, now] = [reach(before, from), reach(after, to)]
  if (now > was) return { kind: 'develop', values: { ...values, was, now } }
  return { kind: at.rank > own(from, me).rank ? 'retreat' : 'reposition', values }
}
