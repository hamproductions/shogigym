import { Position, type Move } from 'tsshogi'
import { myGames, outcomeOf, type StoredGame } from '@/app/games'
import { isAiGame } from '@/utils/mistakes'
import { colorSide, samePosition } from '@/utils/shogi'
import { asksForWin, type LastCapture, type MistakeItem } from './cards'

function captureBefore(game: StoredGame, card: MistakeItem): LastCapture | undefined {
  const { ply, played, best, sfen } = card.mistake
  if (game.moves[ply - 1] !== played) return
  const previous = game.moves[ply - 2]
  if (typeof previous !== 'string' || previous.slice(2, 4) !== best.slice(2, 4)) return
  const position = Position.newBySFEN(game.start)
  if (!position) return
  let last: Move | undefined
  for (let i = 0; i < ply - 1; i++) {
    const usi = game.moves[i]
    if (typeof usi !== 'string') return
    const move = position.createMoveByUSI(usi)
    if (!move || move.usi !== usi || !position.doMove(move)) return
    last = move
  }
  if (!last?.capturedPieceType || colorSide(position.color) !== game.userSide || !samePosition(position.sfen, sfen)) return
  const attempt = position.createMoveByUSI(played)
  const answer = position.createMoveByUSI(best)
  if (!attempt || attempt.usi !== played || !position.isValidMove(attempt)) return
  if (!answer?.capturedPieceType || answer.usi !== best || !position.isValidMove(answer) || asksForWin(card)) return
  return { piece: last.pieceType, taken: last.capturedPieceType, promoted: last.promote ? position.board.at(last.to)?.type : undefined }
}

export function recaptureFromGame(due: MistakeItem[]) {
  const candidates = due.filter(({ mistake: m }) => !m.trick && isAiGame(m.game) && m.ply > 1 && typeof m.best === 'string' && m.best !== m.played)
  if (!candidates.length) return
  const games = myGames().filter((game) => game.vsAi && game.start)
  let recent
  for (const game of games) {
    const lost = outcomeOf(game) === 'lost'
    if (recent && !lost) continue
    for (const card of candidates) {
      const capture = captureBefore(game, card)
      if (!capture) continue
      if (lost) return { ...card, capture }
      recent = { ...card, capture }
      break
    }
  }
  return recent
}
