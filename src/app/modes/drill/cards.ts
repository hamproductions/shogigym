import type { SheetReviewItem } from '@/features/sheets/recallReview'
import type { LessonFigure, TapTask } from '@/utils/curriculum'
import type { Mistake } from '@/utils/mistakes'
import type { Check } from '@/features/is-it-mate/positions'
import type { BranchCard } from '@/features/which-one/rounds'
import type { Course, JosekiNode } from '@/utils/model'
import { applyUsi, positionOf, type Side } from '@/utils/shogi'
import { hasLegalMove } from '@/utils/legalMoves'
import type { PieceType, Square } from 'tsshogi'

export type MoveSource = { course: Course; node: JosekiNode }
export type MoveItem = MoveSource & { kind: 'position' | 'win'; key: string; moves: string[]; accept: string[]; sources?: ReadonlyMap<string, MoveSource> }
export type TapItem = { kind: 'tap'; key: string; sfen: string; side: Side; task: TapTask; figure?: LessonFigure; piece?: PieceType; course?: Course }
export type CheckItem = Check & { kind: 'check'; key: string }
export type BranchItem = BranchCard & { kind: 'branch'; key: string }
type SavedPiece = { piece: PieceType; square: Square; tookAttacker: boolean }
export type PieceLoss = { piece: PieceType; taken: PieceType; square: Square } & (
  { kind: 'loose'; saved: SavedPiece | null } | { kind: 'trade'; paid: PieceType; gain: PieceType; saved: SavedPiece }
)
export type GameCapture = { kind: 'recapture'; piece: PieceType; taken: PieceType; promoted?: PieceType } | PieceLoss
export type MistakeItem = { kind: 'mistake'; key: string; mistake: Mistake; capture?: GameCapture }
export type ReviewItem = MoveItem | CheckItem | BranchItem | MistakeItem | SheetReviewItem | TapItem

export function winsNow(sfen: string, usi: string) {
  const next = applyUsi(sfen, usi)
  return !!next && !hasLegalMove(positionOf(next))
}

export const asksForWin = (item: ReviewItem) => item.kind === 'mistake' && !item.mistake.trick && winsNow(item.mistake.sfen, item.mistake.best)

export const isRoundPiece = (item: ReviewItem) => item.kind === 'tap' && !!item.piece

export type ReviewQueue = 'today' | 'due' | 'new' | 'difficult' | 'mistakes' | 'pieces' | 'chart'
