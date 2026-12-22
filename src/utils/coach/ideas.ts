import { Color, PieceType, Square, formatMove, type Move, type Position } from 'tsshogi'
import { detectTesuji } from '@/app/tesuji'
import type { MoveReview } from '@/utils/analysis'
import type { Candidate } from '@/utils/engine'
import { familiarName } from '@/utils/formation'
import type { FormationTag } from '@/utils/formationTags'
import i18n from '@/utils/i18n'
import { hasLegalMove } from '@/utils/legalMoves'
import { squareName } from '@/utils/notation'
import { pieceName } from '@/utils/pieceValues'
import { positionOf } from '@/utils/shogi'
import { capturesOn, exchangeGain, grabs, opponentOf, passed, playMove, worth } from './exchange'
import { quietIdea } from './quiet'

export const SERIOUS = 6

type Values = Record<string, string | number>
export type Idea = { kind: string; values: Values; tactic?: string; formation?: string }
export type Scene = { before: Position; move: Move; after: Position; me: Color; foe: Color; to: Square; from: Square | null }

const FORKS = ['両取り', 'ふんどしの桂', '割り打ちの銀', '王手飛車取り', '王手両取り']
const MAJOR = [PieceType.ROOK, PieceType.BISHOP]

export function sceneOf(sfen: string, usi: string): Scene | null {
  const before = positionOf(sfen)
  const move = before.createMoveByUSI(usi)
  if (!move || move.usi !== usi || !before.isValidMove(move)) return null
  const after = playMove(before, move)
  return { before, move, after, me: move.color, foe: opponentOf(move.color), to: move.to, from: move.from instanceof Square ? move.from : null }
}

export const named = (position: Position, square: Square) => ({ piece: pieceName(position.board.at(square)!.type), square: squareName(square) })

function tacticIdea({ move, after, to, me }: Scene, sfen: string, usi: string): Idea | null {
  const tactic = detectTesuji(sfen, usi)?.ja
  if (!tactic || tactic === '突き捨ての歩' || (tactic === '捨て駒の王手' && move.capturedPieceType)) return null
  const values: Values = { square: squareName(to), piece: pieceName(after.board.at(to)!.type) }
  const home = me === Color.BLACK ? to.rank : 10 - to.rank
  const ahead = after.board.at(new Square(to.file, to.rank + (me === Color.BLACK ? -1 : 1)))
  if (tactic === '叩きの歩' && home >= 6 && ahead) return { kind: 'closeFile', values: { ...values, piece: pieceName(ahead.type) } }
  if (!FORKS.includes(tactic)) return { kind: 'tactic', tactic, values }
  const again = after.clone()
  again.setColor(me)
  const targets = after.board
    .listSquaresByColor(opponentOf(me))
    .filter((target) => after.board.at(target)!.type !== PieceType.KING && after.listAttackers(target).some((from) => from.equals(to)))
    .sort((a, b) => worth(after.board.at(b)!.type) - worth(after.board.at(a)!.type))
    .slice(0, 2)
    .map((target) => named(after, target))
  if (!targets.length) return null
  if (targets.length === 1) return { kind: 'checkFork', tactic, values: { ...values, first: targets[0].piece, firstSquare: targets[0].square } }
  return {
    kind: 'fork',
    tactic,
    values: { ...values, first: targets[0].piece, firstSquare: targets[0].square, second: targets[1].piece, secondSquare: targets[1].square },
  }
}

function captureIdea({ before, move, after, to }: Scene, previous?: string): Idea | null {
  const captured = move.capturedPieceType
  if (!captured) return null
  if (move.promote && worth(captured) < SERIOUS) return null
  const values = { captured: pieceName(captured), piece: pieceName(move.pieceType), square: squareName(to) }
  const takers = capturesOn(after, to)
  if (previous?.slice(2, 4) === to.usi) return { kind: 'takeBack', values }
  if (MAJOR.slice(1).includes(captured) && move.pieceType === PieceType.BISHOP && takers.length) return { kind: 'bishopTrade', values }
  if (!takers.length) {
    if (worth(captured) >= SERIOUS) return { kind: 'free', values }
    return move.pieceType === PieceType.ROOK && move.from instanceof Square && move.from.file === to.file
      ? { kind: 'fileOpen', values: { ...values, file: to.file } }
      : { kind: 'pawnGrab', values }
  }
  const net = worth(captured) - exchangeGain(after, to, move.pieceType)
  if (net >= SERIOUS) return { kind: 'winTrade', values }
  if (net <= -SERIOUS) return { kind: 'sacrifice', values }
  return before.board.at(to)!.type === PieceType.PAWN ? { kind: 'pawnTrade', values } : { kind: 'trade', values }
}

function saveIdea({ before, after, to, from }: Scene): Idea | null {
  const theirs = passed(before)
  const [danger] = theirs ? grabs(theirs) : []
  if (!danger || danger.gain < SERIOUS) return null
  const values = { ...named(before, danger.target), attack: formatMove(theirs!, danger.move), to: squareName(to) }
  if (from?.equals(danger.target)) return exchangeGain(after, to) < SERIOUS ? { kind: 'saveMove', values } : null
  if (!after.board.at(danger.target) || exchangeGain(after, danger.target) >= SERIOUS) return null
  if (danger.move.from instanceof Square && danger.move.from.equals(to)) return { kind: 'saveTake', values }
  return { kind: capturesOn(after, danger.target).length ? 'saveGuard' : 'saveBlock', values }
}

function attackIdea({ before, after }: Scene): Idea | null {
  const next = passed(after)
  if (!next) return null
  const known = new Set(grabs(before).flatMap((grab) => (grab.gain >= SERIOUS ? grab.target.usi : [])))
  const target = grabs(next).find((grab) => grab.gain >= SERIOUS && !known.has(grab.target.usi))
  return target ? { kind: target.free ? 'attackFree' : 'attack', values: { ...named(after, target.target), by: pieceName(target.move.pieceType) } } : null
}

function formationIdea(tags: FormationTag[]): Idea | null {
  const tag = tags.findLast((entry) => ['castle', 'strategy'].includes(entry.kind) && !['居飛車', '振り飛車', '居玉', '力戦'].includes(entry.name))
  if (!tag) return null
  const name = familiarName(tag.name, i18n.language)
  return name ? { kind: tag.kind, formation: tag.name, values: { name } } : null
}

type IdeaContext = { review?: Pick<MoveReview, 'after'> | null; previous?: string; tags?: FormationTag[] }

export function ideaOf(sfen: string, usi: string, { review, previous, tags = [] }: IdeaContext = {}): Idea | null {
  const scene = sceneOf(sfen, usi)
  if (!scene) return null
  const { before, move, after, to } = scene
  const values = { piece: pieceName(after.board.at(to)!.type), square: squareName(to) }
  if (after.checked && !hasLegalMove(after)) return { kind: 'mate', values }
  if (review && 'mate' in review.after && review.after.mate > 0) return { kind: 'mating', values: { ...values, count: review.after.mate } }
  if (before.checked)
    return { kind: move.capturedPieceType ? 'evadeTake' : move.pieceType === PieceType.KING ? 'evadeMove' : 'evadeBlock', values: { ...values } }
  return (
    tacticIdea(scene, sfen, usi) ??
    captureIdea(scene, previous) ??
    (after.checked ? { kind: 'check', values } : null) ??
    saveIdea(scene) ??
    (move.promote ? { kind: 'promotion', values } : null) ??
    attackIdea(scene) ??
    formationIdea(tags) ??
    quietIdea(scene) ?? { kind: 'reposition', values }
  )
}

export type Next = { sfen: string; usi: string; move: string; danger: boolean; idea: Idea }

function nextFrom(position: Position, usi: string, mate = 0): Next | null {
  const sfen = position.sfen
  const scene = sceneOf(sfen, usi)
  if (!scene) return null
  const { move, after, to } = scene
  const next = { sfen, usi, move: formatMove(position, move) }
  if (mate > 0) return { ...next, danger: true, idea: { kind: 'mating', values: { count: mate, square: squareName(to), piece: pieceName(move.pieceType) } } }
  const idea = ideaOf(sfen, usi)
  if (!idea) return null
  const wins = !!move.capturedPieceType && worth(move.capturedPieceType) - exchangeGain(after, to, move.pieceType) >= SERIOUS
  const enters = move.promote && MAJOR.includes(move.pieceType) && !capturesOn(after, to).length
  return { ...next, danger: wins || enters || ['fork', 'checkFork', 'mate'].includes(idea.kind), idea }
}

export function nextOf(sfen: string, candidate: Candidate | null): Next | null {
  const position = passed(positionOf(sfen))
  if (!position) return null
  if (candidate) return nextFrom(position, candidate.move, 'mate' in candidate.score ? candidate.score.mate : 0)
  const [grab] = grabs(position)
  return grab && grab.gain >= SERIOUS ? nextFrom(position, grab.move.usi) : null
}

export function ideaText(idea: Idea) {
  const base = idea.kind === 'tactic' ? `ideas.tactics.${idea.tactic}` : `ideas.kinds.${idea.kind}`
  const tactic = idea.tactic && idea.kind !== 'tactic' ? i18n.t(`ideas.tactics.${idea.tactic}.name`) : ''
  return {
    name: tactic || i18n.t(`${base}.name`),
    text: i18n.t(`${base}.text`, idea.values),
    why: i18n.t(`${base}.why`, idea.values),
    hint: i18n.t(idea.kind === 'tactic' ? 'ideas.tacticHint' : `${base}.hint`, { ...idea.values, name: tactic }),
  }
}
