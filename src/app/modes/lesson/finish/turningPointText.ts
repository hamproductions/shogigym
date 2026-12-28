import type { TFunction } from 'i18next'
import { legalMoves, mateInOne } from '@/utils/attackers'
import { strip } from '@/utils/book'
import { capturesOn, playMove } from '@/utils/coach/exchange'
import { pieceInText } from '@/utils/coach/names'
import { lossOnReply, sceneOf } from '@/utils/coach/scene'
import { hasLegalMove } from '@/utils/legalMoves'
import { repetitionOf } from '@/utils/repetition'
import { colorSide, isMate, moveText } from '@/utils/shogi'
import type { GameTurn } from './gameSummary'

export function finalTurn(sfens: string[], moves: string[]): GameTurn | null {
  if (moves.length < 2 || sfens.length !== moves.length + 1) return null
  const ply = moves.length - 1
  const sfen = sfens[ply - 1]
  const usi = moves[ply - 1]
  const reply = moves[ply]
  const turn = sceneOf(sfen, usi)
  if (!turn || !isMate(turn.after.sfen, reply)) return null
  const visits = new Map<string, number>()
  for (const position of sfens.slice(0, ply - 1)) {
    const key = strip(position)
    visits.set(key, (visits.get(key) ?? 0) + 1)
  }
  const options = legalMoves(turn.before, { allPromotions: true })
  const mate = mateInOne(turn.before, options)
  let forced: GameTurn['forced'] = 'mate'
  const best =
    mate ??
    options.find((move) => {
      if (move.usi === usi) return false
      const after = playMove(turn.before, move)
      if ((visits.get(strip(after.sfen)) ?? 0) >= 3) {
        const repetition = repetitionOf(sfens[0], [...moves.slice(0, ply - 1), move.usi])
        if (repetition?.checkedBy === colorSide(turn.before.color)) {
          forced = 'perpetual'
          return false
        }
        if (repetition) return true
      }
      const sameReply = after.createMoveByUSI(reply)
      if (sameReply && after.isValidMove(sameReply) && mateInOne(after, [sameReply])) return false
      const replies = legalMoves(after, { allPromotions: true })
      return !mateInOne(after, replies)
    })
  return best ? { ply, sfen, usi, reply, best: best.usi } : { ply, sfen, usi, reply, forced }
}

export function turningPointText({ ply, sfen, usi, best, previousCapture, reply, forced }: GameTurn, t: TFunction) {
  const words = { ply, move: moveText(sfen, usi) }
  if (forced) return t(forced === 'perpetual' ? 'finish.turn.perpetual' : 'finish.turn.forced', words)
  const played = sceneOf(sfen, usi)
  const better = best && best !== usi ? sceneOf(sfen, best) : null
  if (better?.after.checked && !hasLegalMove(better.after)) return t('finish.turn.missedMate', words)
  const response = played && reply ? sceneOf(played.after.sfen, reply) : null
  if (response?.after.checked && !hasLegalMove(response.after)) return t('finish.turn.mated', words)
  const missed = better && !played?.to.equals(better.to) ? better.move.capturedPieceType : null
  if (missed && previousCapture && better?.to.equals(previousCapture)) return t('finish.turn.back', words)
  if (played && response) {
    const loss = lossOnReply(played.move, response.move, response.after)
    if (loss?.gain) return t('finish.turn.trade', { ...words, paid: pieceInText(loss.paid), gain: pieceInText(loss.gain) })
    if (loss) return t('finish.turn.lost', { ...words, piece: pieceInText(loss.taken) })
  }
  if (missed && better && !capturesOn(better.after, better.to).length) return t('finish.turn.free', words)
  if (response?.after.checked) return t('finish.turn.check', words)
  if (better?.after.checked && !played?.after.checked) return t('finish.turn.couldCheck', words)
  if (response?.move.capturedPieceType)
    return t('finish.turn.taken', { ...words, piece: pieceInText(response.move.capturedPieceType), attacker: pieceInText(response.move.pieceType) })
  return t('finish.turn.here', words)
}
