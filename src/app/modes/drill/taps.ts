import type { LessonTask } from '@/utils/curriculum'
import { courseById, courseLoaded, loadCourses, walkNodes } from '@/utils/model'
import { positionOf, sideColor } from '@/utils/shogi'
import { cardKey, cardStore, getCard, isDueCard, recordWhenDue, type Card } from '@/utils/srs'
import { taskRecords } from '@/app/modes/lesson/tasks/records'
import { turnTo } from '@/app/modes/lesson/tasks/collect'
import type { TapItem } from './cards'
import { duePieceCards, duePieces, pieceCourses, pieceKey, pieceTaught, starSheet, teachesPieces } from './pieces'

const PREFIX = cardKey('task', '')
const ASKED_AGAIN = /^lesson-rules-(moves|promotion|drops|checkmate|fouls)-\d+:/
const TASKS_A_DAY = 2

const courseOf = (taskId: string) => taskId.slice(0, taskId.indexOf(':'))

/** A solved task comes back: a piece as "where can it go?", any other tap task as itself. */
export function rememberTask(id: string, task: LessonTask, sfen: string, solved: boolean) {
  const course = courseOf(id)
  const piece = teachesPieces(course) ? pieceTaught(task, positionOf(sfen), sfen) : undefined
  if (piece) recordWhenDue(pieceKey(piece.type), solved)
  else if (task.kind === 'tap' && ASKED_AGAIN.test(id)) recordWhenDue(cardKey('task', id), solved, course)
}

export function rememberTap({ key, piece, course }: TapItem, right: boolean) {
  recordWhenDue(key, right, course?.id)
  if (piece && right) starSheet()
}

type Waiting = { id: string; level: number; due: number }

const stored = (card: Card): Waiting => ({ id: card.key.slice(PREFIX.length), level: card.level, due: card.due })

/** Tasks solved before they had a card count as due. */
function waitingTasks(keep: (card: Pick<Card, 'level' | 'due' | 'mistakes'>) => boolean): Waiting[] {
  const cards = Object.values(cardStore()).filter((card) => card.key.startsWith(PREFIX))
  const solved = Object.keys(taskRecords()).filter((id) => ASKED_AGAIN.test(id) && !teachesPieces(courseOf(id)) && !getCard(cardKey('task', id)))
  return [...cards.filter(keep).map(stored), ...solved.map((id) => ({ id, level: 0, due: 0, mistakes: 0 })).filter(keep)]
    .filter(({ id }) => courseById(courseOf(id)))
    .sort((a, b) => a.level - b.level || a.due - b.due)
}

const dueTasks = (now: number) => waitingTasks((card) => isDueCard(card, now)).slice(0, TASKS_A_DAY)

function taskCard({ id }: Waiting): TapItem[] {
  const course = courseById(courseOf(id))
  if (!course || !courseLoaded(course)) return []
  const found: TapItem[] = []
  walkNodes(course.root, ({ sfen, figures = [] }) => {
    const figure = figures.find((entry) => `${course.id}:${entry.id}` === id)
    if (figure?.task?.kind !== 'tap' || found.length) return
    const { userSide } = course
    found.push({ kind: 'tap', key: cardKey('task', id), sfen: turnTo(sfen, sideColor(userSide)), side: userSide, task: figure.task, figure, course })
  })
  return found
}

export async function loadTaps(now = Date.now(), pieces = duePieces(now).length > 0) {
  const courses = dueTasks(now).flatMap(({ id }) => courseById(courseOf(id)) ?? [])
  await loadCourses([...courses, ...(pieces ? pieceCourses() : [])])
}

/** Everything of this kind with a date, due or not. */
export const tapCards = () => Object.values(cardStore()).filter(({ key }) => key.startsWith(PREFIX) || key.startsWith(cardKey('piece', '')))

/** Three pieces make one round, and the round counts as one card. */
export const countTaps = (now: number) => dueTasks(now).length + (duePieces(now).length ? 1 : 0)

export const dueTaps = (now: number): TapItem[] => [...duePieceCards(now), ...dueTasks(now).flatMap(taskCard)]
