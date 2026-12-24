import { PieceType, formatMove, type Position } from 'tsshogi'
import type { Candidate } from '@/utils/engine'
import i18n from '@/utils/i18n'
import { squareName } from '@/utils/notation'
import { positionOf } from '@/utils/shogi'
import { mateIn } from './chance'
import { capturesOn, grabs, passed } from './exchange'
import { ideaOf, SERIOUS, type Idea } from './ideas'
import { pieceWord } from './names'
import { sceneOf, type Values } from './scene'

type Harm = { kind: 'mate' | 'mating' | 'take' | 'fork' | 'checkFork' | 'enter'; square: string; values: Values }
export type Next = { sfen: string; usi: string; move: string; danger: boolean; harm: Harm | null; idea: Idea }

const MAJOR = [PieceType.ROOK, PieceType.BISHOP]

function harmOf(sfen: string, usi: string, move: string, idea: Idea, mate: number): Harm | null {
  const { move: played, after, to, loss, foe } = sceneOf(sfen, usi)!
  const king = after.board.findKing(foe)
  const values = { ...idea.values, move, square: squareName(to), piece: pieceWord(played.pieceType), count: mate }
  if (idea.kind === 'mate') return { kind: 'mate', square: king?.usi ?? to.usi, values }
  if (mate > 0) return { kind: 'mating', square: king?.usi ?? to.usi, values }
  if (played.capturedPieceType && -loss >= SERIOUS) return { kind: 'take', square: to.usi, values: { ...values, piece: pieceWord(played.capturedPieceType) } }
  if (idea.kind === 'fork' || idea.kind === 'checkFork') return { kind: idea.kind, square: to.usi, values }
  if (played.promote && MAJOR.includes(played.pieceType) && !capturesOn(after, to).length) return { kind: 'enter', square: to.usi, values }
  return null
}

function nextFrom(position: Position, usi: string, mate = 0): Next | null {
  const { sfen } = position
  const idea = ideaOf(sfen, usi, { approved: true, review: mate > 0 ? { after: { mate } } : null })
  if (!idea) return null
  const move = formatMove(position, position.createMoveByUSI(usi)!)
  const harm = harmOf(sfen, usi, move, idea, mate)
  return { sfen, usi, move, danger: !!harm, harm, idea }
}

export function nextOf(sfen: string, candidate: Candidate | null): Next | null {
  const position = passed(positionOf(sfen))
  if (!position) return null
  if (candidate) return nextFrom(position, candidate.move, mateIn(candidate))
  const [grab] = grabs(position)
  return grab && grab.gain >= SERIOUS ? nextFrom(position, grab.move.usi) : null
}

export const harmText = ({ kind, values }: Harm, yours: boolean) => i18n.t(`coachSays.${yours ? 'threat' : 'danger'}.${kind}`, values)
