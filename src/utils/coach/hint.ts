import { Square } from 'tsshogi'
import type { Candidate } from '@/utils/engine'
import i18n from '@/utils/i18n'
import { squareName } from '@/utils/notation'
import { moveText } from '@/utils/shogi'
import { ideaOf, ideaText } from './ideas'
import type { CoachMessage, Mark } from './message'
import { pieceWord } from './names'
import { sceneOf } from './scene'

export type HintStep = { text: string; marks: Mark[]; arrow?: string }

function pieceToMove(sfen: string, usi: string): HintStep {
  const { move } = sceneOf(sfen, usi)!
  const piece = pieceWord(move.pieceType)
  if (!(move.from instanceof Square)) return { text: i18n.t('coachSays.watchHand', { piece }), marks: [] }
  return { text: i18n.t('coachSays.watch', { piece, square: squareName(move.from) }), marks: [{ usi: move.from.usi, tone: 'look' }] }
}

export function hintSteps(sfen: string, best: Candidate, message: CoachMessage | null): HintStep[] {
  const { move: usi, score } = message?.shows ?? best
  const idea = ideaOf(sfen, usi, { approved: true, review: { after: score } })
  if (!idea) return []
  const { text, hint } = ideaText(idea)
  const played = { text: i18n.t('coachSays.about', { move: moveText(sfen, usi), text }), marks: message?.marks ?? [], arrow: usi }
  const chance = message?.chance
  if (message?.kind === 'mate') return [pieceToMove(sfen, usi), played]
  if (!chance) return [{ text: hint, marks: message?.marks ?? [] }, played]
  const look = i18n.t('coachSays.look', { square: squareName(chance.target), piece: pieceWord(chance.by), from: squareName(chance.from) })
  return [{ text: look, marks: [...message.marks, { usi: chance.from.usi, tone: 'look' }] }, played]
}
