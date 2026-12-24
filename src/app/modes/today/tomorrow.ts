import { REVIEW_LIMIT } from '@/app/daily'
import { mateToday, mustChooseOpening, nextChapter, nextOpening } from '@/app/path'
import { countDue, type TsumeAttempt } from '@/app/practice'
import type { Level } from '@/app/types'
import type { Text } from '@/data/strategies'
import { courseTitle } from '@/utils/model'

const DAY = 24 * 3600_000

export type Suggestion = { kind: 'review'; count: number } | { kind: 'choose' } | { kind: 'lesson'; title: Text } | { kind: 'tsume'; mate: number }

export async function suggestTomorrow(level: Level, main: string, history: TsumeAttempt[]): Promise<Suggestion> {
  const due = await countDue(Date.now() + DAY)
  if (due) return { kind: 'review', count: Math.min(due, REVIEW_LIMIT) }
  if (mustChooseOpening(level)) return { kind: 'choose' }
  const next = nextOpening(level, main) ?? nextChapter(level)
  if (next) return { kind: 'lesson', title: { ja: courseTitle(next.course, 'ja'), en: courseTitle(next.course, 'en') } }
  return { kind: 'tsume', mate: mateToday(history, level) }
}
