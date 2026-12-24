import type { SheetReviewItem } from '@/features/sheets/recallReview'
import type { LessonFigure, TapTask } from '@/utils/curriculum'
import type { Mistake } from '@/utils/mistakes'
import type { Check } from '@/features/is-it-mate/positions'
import type { BranchCard } from '@/features/which-one/rounds'
import type { Course, JosekiNode } from '@/utils/model'
import type { Side } from '@/utils/shogi'
import type { PieceType } from 'tsshogi'

export type MoveItem = { kind: 'position' | 'win'; key: string; course: Course; node: JosekiNode; moves: string[]; accept: string[] }
export type TapItem = { kind: 'tap'; key: string; sfen: string; side: Side; task: TapTask; figure?: LessonFigure; piece?: PieceType; course?: Course }
export type CheckItem = Check & { kind: 'check'; key: string }
export type BranchItem = BranchCard & { kind: 'branch'; key: string }
export type ReviewItem = MoveItem | CheckItem | BranchItem | { kind: 'mistake'; key: string; mistake: Mistake } | SheetReviewItem | TapItem

export const isRoundPiece = (item: ReviewItem) => item.kind === 'tap' && !!item.piece

export type ReviewQueue = 'today' | 'due' | 'new' | 'difficult' | 'mistakes' | 'pieces' | 'chart'
