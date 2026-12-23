import { Square } from 'tsshogi'
import type { SourceMarks } from '@/app/hooks/useBoardSession'
import type { LessonFigure, LessonTask } from '@/utils/curriculum'

const FOUND = { color: 0x2f7d4f, badge: '#2f7d4f', opacity: 0.5 }
const MISSED = { color: 0xb33a26, badge: '#b33a26', opacity: 0.45 }
const STAR = { color: 0xe0a23a, badge: '#a86b10', opacity: 0.4 }
const POINTER = { color: 0x2b6cb0, opacity: 0.7 }

export type TaskView = { sfen: string; found: string[]; moved: boolean; miss: string | null; pointer: string | null }

export function withoutAnswers(figure: LessonFigure, squares: string[]): LessonFigure {
  const { marks } = figure
  if (!marks) return figure
  const keep = (list?: string[]) => list?.filter((usi) => !squares.includes(usi))
  return {
    ...figure,
    marks: {
      ...marks,
      last: marks.last && squares.includes(marks.last) ? undefined : marks.last,
      arrows: marks.arrows?.filter((usi) => !squares.includes(usi.slice(2, 4))),
      ghosts: keep(marks.ghosts),
      boxes: keep(marks.boxes),
      dashed: keep(marks.dashed),
    },
  }
}

export function taskMarks(task: LessonTask, { sfen, found, moved, miss, pointer }: TaskView, reading: SourceMarks): SourceMarks {
  const at = (usi: string | null, look: { color: number; opacity: number; badge?: string }, label?: string) => {
    const square = usi && Square.newByUSI(usi)
    return square ? [{ square, label, ...look }] : []
  }
  const hidden = (usi: string) => task.squares.includes(usi)
  return {
    at: sfen.split(' ')[0],
    arrows: moved ? [] : reading.arrows.filter(({ usi }) => !hidden(usi.slice(2, 4))),
    heat: [
      ...(moved ? [] : reading.heat.filter(({ square }) => !hidden(square.usi))),
      ...(task.kind === 'tap'
        ? found.flatMap((usi) => at(usi, FOUND, '✓'))
        : task.squares.filter((usi) => !found.includes(usi)).flatMap((usi) => at(usi, STAR, '★'))),
      ...at(miss, MISSED, '✕'),
      ...at(pointer, POINTER),
    ],
  }
}
