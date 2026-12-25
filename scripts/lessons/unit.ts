import { Position } from 'tsshogi'
import { solveCollect } from '../../src/app/modes/lesson/tasks/collect'
import type { LessonTask } from '../../src/utils/curriculum'

export type Text = { ja: string; en: string }
export type Marks = { last?: string; arrows?: string[]; ghosts?: string[]; boxes?: string[]; dashed?: string[] }
export type MoveKind = 'main' | 'alt' | 'deviation'
export type Step = {
  moves?: string[]
  kind?: MoveKind
  ask?: Text
  asks?: Record<string, Text>
  text?: Text
  task?: LessonTask
  marks?: Marks
  illustration?: { crop?: unknown; pieces?: unknown }
}
export type Variation = { from: number; moves: string[]; kind?: MoveKind; text: Text; steps?: Step[] }
export type Chapter = {
  no?: number
  title: Text
  side: 'sente' | 'gote'
  kind?: 'opening' | 'position'
  start: string
  steps: Step[]
  variations?: Variation[]
}
export type Reference = { title: string; url: string; license: string; adapted?: boolean }
export type Unit = {
  id: string
  order: number
  path: string[]
  title: Text
  intro: Text
  check?: { question: Text; answer: Text }
  references?: Reference[]
  practice?: boolean
  chapters: Chapter[]
}
export type Branch = { usi: string; kind: MoveKind; ask?: string; askEn?: string; child: Node }
export type Figure = { id: string; marks?: Marks; task?: LessonTask }
export type Node = { id: string; sfen: string; comment?: string; commentEn?: string; figures?: Figure[]; branches: Branch[] }

export const STARTPOS = 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1'
export const HANDICAPS = [
  'lnsgkgsnl/9/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1',
  '1nsgkgsn1/9/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1',
  '2sgkgs2/9/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1',
  '3gkg3/9/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1',
  'lnsgkgsnl/7b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1',
  'lnsgkgsnl/1r7/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1',
  'lnsgkgsn1/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL w - 1',
]
export const FREE_LICENSES = ['CC BY-SA 4.0', 'CC BY-SA 3.0', 'CC BY 4.0', 'CC0 1.0', 'MIT', 'Public domain']

export const questionsOf = (step: Step) => Object.entries({ ...(step.ask ? { 0: step.ask } : {}), ...step.asks })

export const textOf = (step: Step): Text | undefined => step.text ?? step.task?.done

const builtTask = (task: LessonTask, sfen: string): LessonTask => {
  if (task.kind !== 'collect' || !Array.isArray(task.squares) || !task.squares.length || typeof task.piece !== 'string') return task
  const line = solveCollect(sfen, task.piece, task.squares)
  return typeof line === 'string' ? task : { ...task, line }
}

export const provenance = (unit: Unit) =>
  [
    'この講座のために書き下ろした解説と局面です。',
    ...(unit.references ?? []).map((ref) => `${ref.adapted ? '翻案元' : '参考'}: ${ref.title} (${ref.url}, ${ref.license})`),
  ].join('\n')

export function buildUnit(unit: Unit) {
  let ids = 0
  const node = (sfen: string): Node => ({ id: `n${ids++}`, sfen, branches: [] })
  const annotate = (target: Node, step: Step, figureId: string) => {
    const text = textOf(step)
    if (!text) throw new Error(`Step without text ${figureId}`)
    target.comment = target.comment ? `${target.comment}\n${text.ja}` : text.ja
    target.commentEn = target.commentEn ? `${target.commentEn}\n${text.en}` : text.en
    const figure: Figure = {
      id: figureId,
      ...(step.marks ? { marks: step.marks } : {}),
      ...(step.illustration ?? {}),
      ...(step.task ? { task: builtTask(step.task, target.sfen) } : {}),
    }
    target.figures = [...(target.figures ?? []), figure]
  }
  const play = (from: Node, moves: string[], kind: MoveKind, where: string) => {
    if (!['main', 'alt', 'deviation'].includes(kind)) throw new Error(`Invalid move kind ${where}: ${kind}`)
    const position = Position.newBySFEN(from.sfen)
    if (!position) throw new Error(`Invalid position ${where}`)
    let current = from
    moves.forEach((usi, ply) => {
      const move = position.createMoveByUSI(usi)
      if (!move || !position.isValidMove(move) || !position.doMove(move)) throw new Error(`Illegal move ${where} ${usi}`)
      const existing = current.branches.find((branch) => branch.usi === usi)
      if (existing) {
        current = existing.child
        return
      }
      const child = node(position.sfen)
      current.branches.push({ usi, kind: ply === 0 ? kind : 'main', child })
      current = child
    })
    return current
  }
  return unit.chapters.map((chapter, index) => {
    const no = chapter.no ?? index + 1
    const where = `${unit.id}#${no}`
    const start = Position.newBySFEN(chapter.start === 'startpos' ? STARTPOS : chapter.start)
    if (!start) throw new Error(`Invalid start ${where}`)
    const root = node(start.sfen)
    const attachQuestions = (from: Node, step: Step, place: string) => {
      for (const [at, question] of questionsOf(step)) {
        const asked = play(from, step.moves?.slice(0, Number(at)) ?? [], step.kind ?? 'main', place)
        const branch = asked.branches.find((option) => option.usi === step.moves?.[Number(at)])
        if (!branch || branch.kind !== 'main') throw new Error(`Question without a main move ${place} move ${at}`)
        if ((asked.sfen.split(' ')[1] === 'b' ? 'sente' : 'gote') !== chapter.side) throw new Error(`Question on the opponent's move ${place} move ${at}`)
        branch.ask ??= question.ja
        branch.askEn ??= question.en
      }
    }
    const tips: Node[] = []
    let tip = root
    chapter.steps.forEach((step, n) => {
      const from = tip
      tip = step.moves?.length ? play(tip, step.moves, step.kind ?? 'main', `${where}.${n}`) : tip
      attachQuestions(from, step, `${where}.${n}`)
      annotate(tip, step, `${no}-${n + 1}`)
      tips.push(tip)
    })
    chapter.variations?.forEach((variation, v) => {
      const from = tips[variation.from]
      if (!from) throw new Error(`Variation without anchor ${where} v${v}`)
      let at = play(from, variation.moves, variation.kind ?? 'deviation', `${where} v${v}`)
      annotate(at, { text: variation.text }, `${no}-v${v + 1}`)
      variation.steps?.forEach((step, n) => {
        const before = at
        at = step.moves?.length ? play(at, step.moves, step.kind ?? 'main', `${where} v${v}.${n}`) : at
        attachQuestions(before, step, `${where} v${v}.${n}`)
        annotate(at, step, `${no}-v${v + 1}-${n + 1}`)
      })
    })
    return {
      id: `lesson-${unit.id}-${no}`,
      title: `${unit.title.ja}: ${chapter.title.ja}`,
      titleEn: `${unit.title.en}: ${chapter.title.en}`,
      myStrategy: 'lesson',
      opponentStrategy: 'lesson',
      mySide: chapter.side,
      userSide: chapter.side,
      noEngine: true,
      ...(unit.practice ? { quizTargets: true } : {}),
      source: provenance(unit),
      goalFormation: tip.comment ?? chapter.title.ja,
      root,
    }
  })
}

export const lessonOf = (unit: Unit) => ({
  id: unit.id,
  order: unit.order,
  title: unit.title,
  path: unit.path,
  intro: unit.intro,
  ...(unit.check ? { check: unit.check } : {}),
  source: provenance(unit),
  references: unit.references ?? [],
  courses: buildUnit(unit),
})
