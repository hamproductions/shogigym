import { PieceType, Square, formatMove } from 'tsshogi'
import { detectTesuji } from '@/app/tesuji'
import type { MoveReview } from '@/utils/analysis'
import { familiarName } from '@/utils/formation'
import type { FormationTag } from '@/utils/formationTags'
import i18n from '@/utils/i18n'
import { hasLegalMove } from '@/utils/legalMoves'
import { squareName } from '@/utils/notation'
import { capturesOn, exchangeGain, grabs, passed, playMove, worth } from './exchange'
import { named, pieceWord } from './names'
import { quietIdea } from './quiet'
import { SERIOUS, SURE_MATE, sceneOf, type Idea, type Scene } from './scene'
import { tacticIdea } from './tactics'

export { SERIOUS, sceneOf, type Idea } from './scene'

const EVEN = 3
const VAGUE_NAMES = ['居飛車', '振り飛車', '居玉', '力戦', '右玉']

function captureIdea({ move, after, to, loss }: Scene, previous?: string): Idea | null {
  const captured = move.capturedPieceType
  if (!captured) return null
  if (move.promote && worth(captured) < SERIOUS) return null
  const values = { captured: pieceWord(captured), piece: pieceWord(move.pieceType), square: squareName(to) }
  const takers = capturesOn(after, to)
  if (previous?.slice(2, 4) === to.usi) return { kind: 'takeBack', values }
  if (captured === PieceType.BISHOP && move.pieceType === PieceType.BISHOP && takers.length) return { kind: 'bishopTrade', values }
  if (!takers.length) {
    if (worth(captured) >= SERIOUS) return { kind: 'free', values }
    return move.pieceType === PieceType.ROOK && move.from instanceof Square && move.from.file === to.file
      ? { kind: 'fileOpen', values: { ...values, file: to.file } }
      : { kind: 'pawnGrab', values }
  }
  if (loss <= -SERIOUS) return { kind: 'winTrade', values }
  if (loss >= SERIOUS) return { kind: 'sacrifice', values }
  if (captured === PieceType.PAWN) return { kind: move.pieceType === PieceType.PAWN ? 'pawnTrade' : loss <= 0 ? 'pawnBacked' : 'pawnRisk', values }
  return { kind: Math.abs(worth(captured) - worth(move.pieceType)) < EVEN ? 'trade' : 'tradeUneven', values }
}

function saveIdea({ before, after, to, from }: Scene): Idea | null {
  const theirs = passed(before)
  const [danger] = theirs ? grabs(theirs) : []
  if (!danger || danger.gain < SERIOUS) return null
  const values = { ...named(before, danger.target), attack: formatMove(theirs!, danger.move), to: squareName(to) }
  if (from?.equals(danger.target)) return exchangeGain(after, to) < SERIOUS ? { kind: 'saveMove', values } : null
  if (!after.board.at(danger.target) || exchangeGain(after, danger.target) >= SERIOUS) return null
  const attack = capturesOn(after, danger.target).find((move) => move.usi === danger.move.usi)
  if (!attack) {
    const { from: attacker } = danger.move
    const aims = after.listAttackers(danger.target).some((square) => attacker instanceof Square && square.equals(attacker))
    return attacker instanceof Square && !attacker.equals(to) && !aims ? { kind: 'saveBlock', values } : null
  }
  return capturesOn(playMove(after, attack), danger.target).length ? { kind: 'saveGuard', values } : null
}

function attackIdea({ before, after, foe }: Scene): Idea | null {
  const next = passed(after)
  if (!next) return null
  const known = new Set(grabs(before).flatMap((grab) => (grab.gain >= SERIOUS ? grab.target.usi : [])))
  const target = grabs(next).find((grab) => grab.gain >= SERIOUS && !known.has(grab.target.usi))
  if (!target) return null
  const guarded = after.listAttackers(target.target).some((square) => after.board.at(square)?.color === foe)
  return { kind: target.free && !guarded ? 'attackFree' : 'attack', values: { ...named(after, target.target), by: pieceWord(target.move.pieceType) } }
}

function formationIdea(tags: FormationTag[]): Idea | null {
  const tag = tags.findLast((entry) => ['castle', 'strategy'].includes(entry.kind) && !VAGUE_NAMES.includes(entry.name))
  if (!tag) return null
  const name = familiarName(tag.name, i18n.language)
  return name ? { kind: tag.kind, formation: tag.name, values: { name } } : null
}

const evasion = ({ before, move, foe, to }: Scene) => {
  const king = before.board.findKing(move.color)
  const checkers = king ? before.listAttackers(king).filter((square) => before.board.at(square)?.color === foe) : []
  if (checkers.some((square) => square.equals(to))) return 'evadeTake'
  return move.pieceType === PieceType.KING ? 'evadeMove' : 'evadeBlock'
}

type IdeaContext = { review?: Pick<MoveReview, 'after'> | null; approved?: boolean; previous?: string; tags?: FormationTag[] }

export function ideaOf(sfen: string, usi: string, { review, approved = false, previous, tags = [] }: IdeaContext = {}): Idea | null {
  const scene = sceneOf(sfen, usi)
  if (!scene) return null
  const { before, move, after, to, loss } = scene
  const values = { piece: pieceWord(after.board.at(to)!.type), square: squareName(to) }
  if (after.checked && !hasLegalMove(after)) return { kind: 'mate', values }
  if (review && 'mate' in review.after && review.after.mate > 0 && review.after.mate <= SURE_MATE)
    return { kind: 'mating', values: { ...values, count: review.after.mate } }
  if (before.checked) return { kind: evasion(scene), values }
  if (loss >= SERIOUS && !approved) return { kind: 'loose', values }
  return (
    tacticIdea(scene, sfen, usi, approved) ??
    captureIdea(scene, previous) ??
    (after.checked ? { kind: 'check', values } : null) ??
    saveIdea(scene) ??
    (move.promote ? { kind: 'promotion', values } : null) ??
    attackIdea(scene) ??
    formationIdea(tags) ??
    quietIdea(scene) ?? { kind: 'reposition', values }
  )
}

export function provenTesuji(sfen: string, usi: string) {
  const found = detectTesuji(sfen, usi)
  const idea = found && ideaOf(sfen, usi)
  return idea && (idea.kind === 'mate' || idea.tactic === found.ja) ? found : null
}

export function ideaText(idea: Idea) {
  const base = idea.kind === 'tactic' ? `ideas.tactics.${idea.tactic}` : `ideas.kinds.${idea.kind}`
  const tactic = idea.tactic && idea.kind !== 'tactic' ? i18n.t(`ideas.tactics.${idea.tactic}.name`) : ''
  return {
    name: tactic || i18n.t(`${base}.name`),
    text: i18n.t(`${base}.text`, idea.values),
    why: i18n.t(`${base}.why`, idea.values),
    hint: i18n.t(idea.kind === 'tactic' ? 'ideas.tacticHint' : `${base}.hint`, { ...idea.values, name: tactic || i18n.t(`${base}.name`) }),
  }
}
