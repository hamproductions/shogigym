import type { Position } from 'tsshogi'
import type { AiStrength } from '@/appearance/settings'
import { attackersBySquare, exchangeLoss, legalMoves, mateInOne, otherColor } from './attackers'
import type { Analysis, Score } from './engine'
import { naturalMove, pieceAfter, type Habits } from './naturalMove'
import { PIECE_VALUE } from './pieceValues'
import { positionOf } from './shogi'

export { legalMoves } from './attackers'
export type { Habits } from './naturalMove'

export const HABITS: Partial<Record<AiStrength, Habits>> = {
  first: { careful: 0, mate: 0.25, take: 0.53, near: 0.48, far: 0.19, spread: 2.1 },
  novice: { careful: 0, mate: 0.3, take: 0.6, near: 0.54, far: 0.22, spread: 1.83 },
  learner: { careful: 0, mate: 1, take: 0.81, near: 0.76, far: 0.33, spread: 1.07 },
  beginner: { careful: 0.3, mate: 1, take: 0.88, near: 0.84, far: 0.52, spread: 0.92 },
  club: { careful: 0.42, mate: 1, take: 0.91, near: 0.88, far: 0.6, spread: 0.85 },
  strong: { careful: 0.62, mate: 1, take: 0.96, near: 0.94, far: 0.73, spread: 0.73 },
}

const NEEDS_ENGINE = new Set<AiStrength>(['club', 'strong', 'max'])

export const playsLikeHuman = (strength: AiStrength) => !NEEDS_ENGINE.has(strength)

export const canPlayAgainst = (strength: AiStrength, engine: boolean) => engine || playsLikeHuman(strength)

export const usesSearch = (strength: AiStrength, habits = HABITS[strength]) => habits?.careful !== 0

const winRateOf = (score: Score) => ('mate' in score ? Number(score.mate > 0) : 1 / (1 + Math.exp(-score.cp / 600)))
const mating = (score: Score) => 'mate' in score && score.mate > 0
const longMate = (score: Score) => 'mate' in score && Math.abs(score.mate) > 1

function givesAway(position: Position, usi: string) {
  const move = position.createMoveByUSI(usi)
  if (!move) return true
  const after = position.clone()
  after.doMove(move, { ignoreValidation: true })
  const attackers = attackersBySquare(after.board, otherColor(move.color))[move.to.index]
  const guarded = attackersBySquare(after.board, move.color)[move.to.index].length > 0
  const gain = move.capturedPieceType ? PIECE_VALUE[move.capturedPieceType] : 0
  return exchangeLoss(PIECE_VALUE[pieceAfter(move).type], attackers, guarded) - gain > 1
}

type Choice = {
  sfen: string
  strength: AiStrength
  maxLoss: number
  habits?: Habits
  analysis?: Analysis
  history?: readonly string[]
  random?: () => number
}

export function chooseOpponentMove({ sfen, strength, maxLoss, habits = HABITS[strength], analysis, history = [], random = Math.random }: Choice): string {
  const { candidates = [], bestmove = 'resign' } = analysis ?? {}
  const any = <T>(list: T[]) => list[Math.floor(random() * list.length)] as T | undefined
  const best = candidates[0]
  const within = (loss: number) => candidates.filter((candidate) => winRateOf(best.score) - winRateOf(candidate.score) <= loss)
  if (best && mating(best.score) && !playsLikeHuman(strength)) return best.move
  if (!habits) return any(within(maxLoss))?.move ?? bestmove

  const position = positionOf(sfen)
  const moves = legalMoves(position)
  if (!moves.length) return 'resign'
  const mate = random() < habits.mate ? mateInOne(position, moves) : undefined
  if (mate) return mate.usi
  if (best && !longMate(best.score) && random() < habits.careful) {
    const careful = any(within(maxLoss).filter((candidate) => !givesAway(position, candidate.move)))
    if (careful) return careful.move
  }
  return naturalMove(position, moves, habits, history, random)?.usi ?? bestmove
}
