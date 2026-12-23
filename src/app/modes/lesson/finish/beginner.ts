import type { Text } from '@/data/strategies'
import { lessonText } from '@/utils/book'
import type { Course, JosekiNode } from '@/utils/model'

const UNITS = /^lesson-(rules-|basics-|castles-first$)/
const LINE = { ja: /覚え(?:ておこう|よう|ること)[：:]\s*(.+)$/, en: /\b[Rr]emember:\s*(.+)$/ }

export const isBeginnerUnit = (course: Pick<Course, 'setupId'>) => UNITS.test(course.setupId)
export const teachesFirstGame = (course: Pick<Course, 'setupId'>) => course.setupId === 'lesson-rules-game'

const lineIn = (text: string | undefined, lang: keyof typeof LINE) =>
  text
    ?.split('\n')
    .map((part) => LINE[lang].exec(part)?.[1])
    .findLast(Boolean)

export function lineToRemember(course: Course, moves: string[]): Text | undefined {
  const nodes: JosekiNode[] = [course.root]
  for (const usi of moves) {
    const next = nodes.at(-1)!.branches.find((branch) => branch.usi === usi)?.child
    if (!next) break
    nodes.push(next)
  }
  for (const { comment, commentEn } of nodes.reverse()) {
    const ja = lineIn(comment, 'ja')
    const en = lineIn(lessonText(comment, commentEn, 'en', course), 'en')
    if (ja) return { ja, en: en ? en[0].toUpperCase() + en.slice(1) : ja }
  }
  return undefined
}
