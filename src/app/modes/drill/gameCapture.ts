import { Position, Square, type Move } from 'tsshogi'
import { myGames, outcomeOf, type StoredGame } from '@/app/games'
import { capturesOn, exchangeGain, playMove, worth } from '@/utils/coach/exchange'
import { SERIOUS } from '@/utils/coach/scene'
import { hasLegalMove } from '@/utils/legalMoves'
import { isBad } from '@/utils/mistake'
import { isAiGame } from '@/utils/mistakes'
import { colorSide, samePosition } from '@/utils/shogi'
import type { GameCapture, MistakeItem } from './cards'

function legal(position: Position, usi: string | undefined) {
  if (typeof usi !== 'string') return
  const move = position.createMoveByUSI(usi)
  if (move?.usi === usi && position.isValidMove(move)) return move
}

function costlyAnswer(corrected: Position, answer: Move) {
  const gained = answer.capturedPieceType ? worth(answer.capturedPieceType) : 0
  return corrected.board.listSquaresByColor(answer.color).some((square) => {
    const piece = square.equals(answer.to) ? answer.pieceType : corrected.board.at(square)!.type
    const loss = worth(piece) - gained
    return loss >= SERIOUS && capturesOn(corrected, square).some((take) => loss - exchangeGain(playMove(corrected, take), square, take.pieceType) >= SERIOUS)
  })
}

function captureAt(position: Position, last: Move | undefined, card: MistakeItem, next: string | undefined): GameCapture | undefined {
  const { played, best, label } = card.mistake
  const attempt = legal(position, played)
  const answer = legal(position, best)
  if (!attempt || !answer) return
  const corrected = playMove(position, answer)
  if (!hasLegalMove(corrected)) return
  if (last?.capturedPieceType && answer.capturedPieceType && answer.to.equals(last.to)) {
    const promoted = last.promote ? position.board.at(last.to)?.type : undefined
    return { kind: 'recapture', piece: last.pieceType, taken: last.capturedPieceType, promoted }
  }
  if (!isBad(label)) return
  const after = playMove(position, attempt)
  const reply = legal(after, next)
  if (!reply?.capturedPieceType) return
  const moved = reply.to.equals(attempt.to)
  const gain = attempt.capturedPieceType
  if (gain && !moved) return
  const paid = moved ? attempt.pieceType : reply.capturedPieceType
  if (worth(paid) - (gain ? worth(gain) : 0) < SERIOUS) return
  const end = playMove(after, reply)
  if (capturesOn(end, reply.to).length || !hasLegalMove(end)) return
  const origin = moved ? attempt.from : reply.to
  const same = origin instanceof Square ? answer.from instanceof Square && answer.from.equals(origin) : answer.from === origin
  const square = same ? answer.to : origin
  const lost = { piece: reply.pieceType, taken: reply.capturedPieceType, square: reply.to }
  if (!(square instanceof Square)) return { kind: 'loose', ...lost, saved: null }
  const safe = corrected.board.at(square)
  if (!safe || safe.color !== position.color || capturesOn(corrected, square).length) return
  const tookAttacker = reply.from instanceof Square && answer.to.equals(reply.from)
  const saved = { piece: safe.type, square, tookAttacker }
  if (gain) {
    if (costlyAnswer(corrected, answer)) return
    return { kind: 'trade', ...lost, paid, gain, saved }
  }
  return { kind: 'loose', ...lost, saved }
}

function fromGame(game: StoredGame, candidates: MistakeItem[]) {
  const matches = candidates.filter(({ mistake: m }) => game.moves[m.ply - 1] === m.played)
  if (!matches.length) return
  const position = Position.newBySFEN(game.start)
  if (!position) return
  let last: Move | undefined
  let loss: MistakeItem | undefined
  let cursor = 0
  for (const card of matches) {
    const { ply, sfen } = card.mistake
    while (cursor < ply - 1) {
      last = legal(position, game.moves[cursor++])
      if (!last || !position.doMove(last)) return loss
    }
    if (colorSide(position.color) !== game.userSide || !samePosition(position.sfen, sfen)) continue
    const capture = captureAt(position, last, card, game.moves[ply])
    if (capture?.kind === 'recapture') return { ...card, capture }
    if (capture) loss ??= { ...card, capture }
  }
  return loss
}

export function gameCapture(due: MistakeItem[]) {
  const candidates = due
    .filter(({ mistake: m }) => !m.trick && isAiGame(m.game) && Number.isInteger(m.ply) && m.ply > 0 && typeof m.sfen === 'string' && m.best !== m.played)
    .sort((a, b) => a.mistake.ply - b.mistake.ply)
  if (!candidates.length) return
  let recent
  for (const game of myGames()) {
    if (game.vsAi !== true || typeof game.start !== 'string' || !game.start) continue
    const lost = outcomeOf(game) === 'lost'
    if (recent && !lost) continue
    const card = fromGame(game, candidates)
    if (!card) continue
    if (lost) return card
    recent = card
  }
  return recent
}
