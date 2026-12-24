import type { Weakness } from '@/utils/learning'
import { weightOf, type Moment } from './moments'
import { problemKind } from './problem'
import { LESSONS } from './topics'

/** The one line a learner keeps from a game: what to look at before the next move. */
export type Rule = Weakness | 'missed'

const RULES: Record<string, Rule> = {
  missedMateNow: 'missedMate',
  missedMate: 'missedMate',
  allowsMateNow: 'allowedMate',
  allowsMate: 'allowedMate',
  taken: 'hangs',
  loses: 'hangs',
  missed: 'missed',
  allows: 'allowedTactic',
}
const GENERAL: Weakness[] = ['slippedWin', 'openingSlip']
const VAGUE: Rule[] = [...GENERAL, 'other']

export const ruleOf = ({ sfen, usi, review, tag }: Moment): Rule => RULES[problemKind(sfen, usi, review)] ?? (GENERAL.includes(tag) ? tag : 'other')

export const ruleLesson = (rule: Rule) => (rule === 'missed' ? LESSONS.hangs[0] : LESSONS[rule][0])

export type GameLesson = Moment & { rule: Rule }

/** A lesson that names something to look for is worth more than general advice. */
const worthOf = (lesson: GameLesson) => weightOf(lesson) * (VAGUE.includes(lesson.rule) ? 0.5 : 1)

export function gameLesson(moments: Moment[]): GameLesson | null {
  const lessons = moments.map((moment) => ({ ...moment, rule: ruleOf(moment) }))
  return lessons.length ? lessons.reduce((best, lesson) => (worthOf(lesson) > worthOf(best) ? lesson : best)) : null
}
