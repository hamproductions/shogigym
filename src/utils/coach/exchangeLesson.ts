import { PieceType, type Square } from 'tsshogi'
import type { MoveReview } from '@/utils/analysis'
import i18n from '@/utils/i18n'
import { isBad } from '@/utils/mistake'
import { squareName } from '@/utils/notation'
import { captureOf, mateIn } from './chance'
import { capturesOn, worth } from './exchange'
import { pieceWord } from './names'
import { sceneOf, SERIOUS } from './scene'

export type ExchangeLesson = {
  kind: 'guard' | 'check' | 'loose' | 'missed' | 'escaped'
  square: Square
  taker: PieceType
  lost?: PieceType
  captured?: PieceType
}

export function exchangeLesson(sfens: string[], moves: string[], review: MoveReview): ExchangeLesson | null {
  const ply = moves.length - 2
  if (ply < 0 || !isBad(review.label) || review.usi !== moves[ply] || review.best.move === review.usi || !review.reply) return null
  if (mateIn(review.best) > 0 || mateIn(review.reply) > 0) return null
  const played = sceneOf(sfens[ply], review.usi)
  if (!played || played.after.sfen !== sfens[ply + 1]) return null
  const reply = sceneOf(sfens[ply + 1], moves[ply + 1])
  if (!reply?.from || reply.after.sfen !== sfens[ply + 2] || reply.after.checked) return null
  const { before, after, to, move } = played
  const missed = captureOf(sfens[ply], review.best.move)
  const gotAway = missed?.target.equals(reply.from) && missed.gain >= SERIOUS
  if (!reply.move.capturedPieceType)
    return gotAway && !capturesOn(reply.after, reply.to).length ? { kind: 'escaped', square: reply.from, taker: reply.move.pieceType } : null
  const taken = { square: reply.to, taker: reply.move.pieceType, lost: reply.move.capturedPieceType }
  if (gotAway) return { ...taken, kind: 'missed' }
  if (!reply.to.equals(to) || review.reply.move.slice(2, 4) !== to.usi || capturesOn(reply.after, to).length) return null
  const captured = move.capturedPieceType
  if (worth(move.pieceType) - (captured ? worth(captured) : 0) < SERIOUS) return null
  if (after.checked && reply.move.pieceType === PieceType.KING) return { ...taken, kind: 'check' }
  if (!before.listAttackers(to).some((from) => from.equals(reply.from))) return null
  return captured ? { ...taken, kind: 'guard', captured } : { ...taken, kind: 'loose' }
}

export function exchangeText({ kind, square, taker, lost, captured }: ExchangeLesson, retry: boolean) {
  return i18n.t(`coachSays.${retry ? 'retry' : 'exchange'}.${kind}`, {
    square: squareName(square),
    taker: pieceWord(taker),
    lost: lost && pieceWord(lost),
    captured: captured && pieceWord(captured),
  })
}
