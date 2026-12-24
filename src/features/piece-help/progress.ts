import { teachesPieces, pieceLearned } from '@/app/modes/drill/pieces'
import { HELP_CODES, helpCode, showsMoves, type HelpCode } from '@/appearance/pieceHelp'
import { pieceCode } from '@/appearance/pieceSets'
import { getSettings } from '@/appearance/settings'
import { courseById, courseLoaded, walkNodes } from '@/utils/model'
import { sharedStore } from '@/utils/sharedStore'
import type { LessonTask } from '@/utils/curriculum'
import { positionOf, reachable } from '@/utils/shogi'
import { Color, Square } from 'tsshogi'
import { HELP_TYPES } from './names'

type Progress = { clean: string[]; solved: string[]; asked: Record<string, number> }

const list = (saved: unknown) => (Array.isArray(saved) ? saved.filter((entry): entry is string => typeof entry === 'string') : [])

const store = sharedStore<Progress>('joseki-practice:piece-help:v1', ({ clean, solved, asked }) => ({
  clean: list(clean),
  solved: list(solved),
  asked: asked && typeof asked === 'object' ? (asked as Record<string, number>) : {},
}))

export const progress = store.get
export const subscribeProgress = store.subscribe

const missed = new Set<string>()

export const noteMiss = (taskId: string) => void missed.add(taskId)

function pieceAsked(task: LessonTask, sfen: string): HelpCode | undefined {
  const { board } = positionOf(sfen)
  const codeAt = (square: Square) => helpCode(pieceCode(board.at(square)!.type, Color.BLACK))
  if (task.kind === 'collect') return codeAt(Square.newByUSI(task.piece)!)
  const reaching = board.listNonEmptySquares().filter((from) => {
    if (board.at(from)!.color !== Color.BLACK) return false
    const reach = reachable(sfen, from).map(({ usi }) => usi)
    return task.squares.every((square) => reach.includes(square))
  })
  const codes = new Set(reaching.map(codeAt))
  return codes.size === 1 ? [...codes][0] : undefined
}

function tasksOf(courseId: string) {
  const tasks = new Map<HelpCode, string[]>()
  const course = courseById(courseId)
  if (!course || !courseLoaded(course)) return tasks
  walkNodes(course.root, ({ sfen, figures = [] }) => {
    for (const { id, task } of figures) {
      const code = task && pieceAsked(task, sfen)
      if (!code) continue
      tasks.set(code, [...(tasks.get(code) ?? []), `${course.id}:${id}`])
    }
  })
  return tasks
}

export function noteSolved(taskId: string, alone: boolean) {
  const clean = alone && !missed.has(taskId)
  missed.delete(taskId)
  const courseId = taskId.slice(0, taskId.indexOf(':'))
  if (!clean || !teachesPieces(courseId)) return
  store.change((kept) => {
    const done = [...new Set([...kept.clean, taskId])]
    const known = [...tasksOf(courseId)].filter(([, ids]) => ids.every((id) => done.includes(id))).map(([code]) => code)
    return { ...kept, clean: done, solved: [...new Set([...kept.solved, ...known])] }
  })
}

const stageOf = (code: HelpCode, { solved }: Progress) => (HELP_TYPES[code].some(pieceLearned) ? 2 : solved.includes(code) ? 1 : 0)

export function piecesToAsk(kept: Progress, settings = getSettings()) {
  if (settings.moveHelp === 'never') return []
  return HELP_CODES.filter((code) => showsMoves(settings, code) && stageOf(code, kept) > (kept.asked[code] ?? 0))
}

export const askedAbout = (codes: HelpCode[]) =>
  store.change((kept) => ({ ...kept, asked: { ...kept.asked, ...Object.fromEntries(codes.map((code) => [code, stageOf(code, kept)])) } }))
