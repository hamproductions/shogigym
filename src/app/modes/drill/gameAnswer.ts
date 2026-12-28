import { Color, PieceType, Square, type Position } from 'tsshogi'
import type { TFunction } from 'i18next'
import { distance } from '@/utils/attackers'
import { capturesOn, legalMove, passed, playMove, worth } from '@/utils/coach/exchange'
import { ideaOf, ideaText, sceneOf } from '@/utils/coach/ideas'
import { pieceWord } from '@/utils/coach/names'
import type { Scene } from '@/utils/coach/scene'
import i18n from '@/utils/i18n'
import { hasLegalMove } from '@/utils/legalMoves'
import type { Mistake } from '@/utils/mistakes'
import { squareName } from '@/utils/notation'
import { PIECE_VALUE } from '@/utils/pieceValues'
import { moveText } from '@/utils/shogi'
import type { PieceLoss } from './cards'

function nameOf(type: PieceType) {
  if (i18n.language === 'ja') {
    if (type === PieceType.PROM_PAWN) return 'と金'
    if (type === PieceType.ROOK) return '飛車'
    if (type === PieceType.KNIGHT) return '桂馬'
  }
  return pieceWord(type)
}

const guards = (position: Position, color: Color, target: Square) => position.listAttackers(target).filter((sq) => position.board.at(sq)?.color === color)

const goldSteps = new Set([PieceType.GOLD, PieceType.PROM_PAWN, PieceType.PROM_LANCE, PieceType.PROM_KNIGHT, PieceType.PROM_SILVER])

export function exchangeInGame(capture: PieceLoss, t: TFunction) {
  const { piece, taken, square } = capture
  if (capture.kind === 'loose') return t('cards.game.noRecapture', { piece: pieceWord(piece), target: pieceWord(taken), square: squareName(square) })
  return t(capture.paid === taken ? 'cards.game.tradeBack' : 'cards.game.tradePromotion', {
    gain: nameOf(capture.gain),
    square: squareName(square),
    piece: nameOf(piece),
    target: nameOf(taken),
  })
}

export function savedPiece(capture: PieceLoss, t: TFunction) {
  const { piece, taken, square, saved } = capture
  if (capture.kind === 'trade')
    return t('cards.game.kept', {
      paid: nameOf(capture.paid),
      gain: nameOf(capture.gain),
      square: squareName(capture.saved.square),
      safe: nameOf(capture.saved.piece),
    })
  const values = { piece: nameOf(piece), taken: nameOf(taken), lost: squareName(square) }
  if (!saved) return t('cards.game.inHand', values)
  if (saved.tookAttacker) return t('cards.game.tookFirst', values)
  return t(saved.square.equals(square) ? 'cards.game.safeNow' : 'cards.game.safeElsewhere', {
    ...values,
    safe: nameOf(saved.piece),
    square: squareName(saved.square),
  })
}

export function lostDrop(sfen: string, usi: string, reply?: string) {
  if (usi[1] !== '*') return
  const scene = sceneOf(sfen, usi)
  if (!scene) return
  const { after, me, to, move } = scene
  if (!capturesOn(after, to).some((m) => m.pieceType === PieceType.KING && (!reply || reply === m.usi))) return
  const values = { square: squareName(to), piece: nameOf(move.pieceType) }
  const guard = after.board
    .listSquaresByColor(me)
    .find((at) => Math.abs(to.file - at.file) === 1 && to.rank - at.rank === (me === Color.BLACK ? 1 : -1) && goldSteps.has(after.board.at(at)!.type))
  return guard
    ? i18n.t('cards.game.behind', { ...values, guard: nameOf(after.board.at(guard)!.type), from: squareName(guard) })
    : i18n.t('cards.game.kingTakes', values)
}

export function replyText(sfen: string, usi: string, t: TFunction, attempt?: { sfen: string; usi: string }) {
  const scene = sceneOf(sfen, usi)
  if (!scene) return
  const { before, move, to } = scene
  const square = squareName(to)
  if (move.capturedPieceType) {
    const values = { piece: nameOf(move.pieceType), target: nameOf(move.capturedPieceType), square }
    if (attempt) {
      if (!capturesOn(scene.after, to).length) return t('cards.game.noRecapture', values)
      const tried = sceneOf(attempt.sfen, attempt.usi)
      if (tried && !tried.move.capturedPieceType && !move.promote && worth(move.capturedPieceType) > worth(move.pieceType))
        return t('cards.game.costlyTrade', values)
    }
    return t('cards.game.capture', values)
  }
  if (move.pieceType === PieceType.KING && before.checked) return t('cards.game.escape', { square })
}

export function replyPlan(sfen: string, usi: string, t: TFunction) {
  const scene = sceneOf(sfen, usi)
  if (!scene) return
  const { after, move, to } = scene
  if (move.pieceType === PieceType.PAWN && !move.promote && !after.checked) {
    const pawn = capturesOn(after, to).find((m) => m.pieceType === PieceType.PAWN && !m.promote)
    if (pawn) {
      const traded = playMove(after, pawn)
      const rook = capturesOn(traded, to).find((m) => m.pieceType === PieceType.ROOK && !m.promote)
      if (rook && !capturesOn(playMove(traded, rook), to).length) return t('cards.game.rookTrade', { square: squareName(to) })
    }
  }
  const idea = ideaOf(sfen, usi, { approved: true })
  if (!idea) return
  if (idea.kind === 'saveGuard') return t('cards.game.replyGuard', idea.values)
  return t('cards.game.replyPlan', { move: moveText(sfen, usi), idea: ideaText(idea).text })
}

function finish({ after, foe, me, to }: Scene) {
  if (!after.checked) return i18n.t('cards.game.noMove')
  const king = after.board.findKing(foe)
  const guard = guards(after, me, to)[0]
  if (king && guard && distance(king, to) === 1 && guards(after, me, king).some((at) => at.equals(to)))
    return i18n.t('cards.game.mateGuard', { piece: nameOf(after.board.at(to)!.type), guard: nameOf(after.board.at(guard)!.type), from: squareName(guard) })
  return i18n.t('cards.game.mate')
}

function onCapture({ after, to }: Scene, second?: string, third?: string) {
  if (!second || !third) return
  const takes = after.createMoveByUSI(second)
  if (!takes?.capturedPieceType || !takes.to.equals(to) || !after.isValidMove(takes)) return
  const next = playMove(after, takes)
  const back = next.createMoveByUSI(third)
  if (back?.capturedPieceType && next.isValidMove(back)) {
    return i18n.t('cards.game.answer', {
      their: nameOf(takes.pieceType),
      piece: nameOf(takes.capturedPieceType),
      ours: nameOf(back.pieceType),
      target: nameOf(back.capturedPieceType),
    })
  }
}

function changedReach({ after, before, me, foe, to, from }: Scene) {
  const view = passed(after)
  if (!view) return
  const value = (at: Square) => PIECE_VALUE[after.board.at(at)!.type]
  const targets = (color: Color) => after.board.listSquaresByColor(color).sort((a, b) => value(b) - value(a))
  for (const target of targets(foe)) {
    const hit = capturesOn(view, target).find(
      ({ from: at }) => at instanceof Square && (!at.equals(to) || !from) && !guards(before, me, target).some((sq) => sq.equals(at)),
    )
    if (hit) return i18n.t('cards.game.attack', { piece: nameOf(hit.pieceType), target: nameOf(after.board.at(target)!.type), square: squareName(target) })
  }
  for (const target of targets(me)) {
    const friend = after.board.at(target)!
    if (friend.type === PieceType.KING || target.equals(to) || !guards(after, me, target).some((sq) => sq.equals(to)) || guards(before, me, target).length)
      continue
    const test = view.clone()
    test.board.remove(target)
    if (legalMove(test, to, target))
      return i18n.t('cards.game.guard', { piece: nameOf(after.board.at(to)!.type), target: nameOf(friend.type), square: squareName(target) })
  }
}

export function gameAnswer({ sfen, bestPv }: Pick<Mistake, 'sfen' | 'bestPv'>, usi: string, line = bestPv) {
  const scene = sceneOf(sfen, usi)
  if (!scene) return ''
  const { after, before, move } = scene
  if (!hasLegalMove(after)) return finish(scene)
  if (after.checked && line?.[0] === usi) {
    const answer = onCapture(scene, line[1], line[2] ?? (line[1] === bestPv?.[1] ? bestPv?.[2] : undefined))
    if (answer) return answer
  }
  if (!before.checked && !after.checked && !move.promote && !move.capturedPieceType) {
    const reach = changedReach(scene)
    if (reach) return reach
  }
  const idea = ideaOf(sfen, usi, { approved: true })
  return idea ? ideaText(idea).text : ''
}
