import { endOfPracticeDay, reviewGoal } from '@/app/daily'
import { knowsMate, mateToday, mustChooseOpening, nextChapter, nextOpening } from '@/app/path'
import { captureDue, countDue, type TsumeAttempt } from '@/app/practice'
import type { Level } from '@/app/types'
import type { Text } from '@/data/strategies'
import { chapterNameOf } from '@/features/path/names'
import { courseTitle } from '@/utils/model'
import type { PieceType } from 'tsshogi'

export type Suggestion =
  { kind: 'review'; count: number; taken?: PieceType } | { kind: 'choose' } | { kind: 'lesson'; title: Text } | { kind: 'tsume'; mate: number }

export async function suggestTomorrow(level: Level, main: string, history: TsumeAttempt[]): Promise<Suggestion> {
  const start = endOfPracticeDay()
  const due = await countDue(start)
  if (due) return { kind: 'review', count: reviewGoal(level, knowsMate(level), due), taken: captureDue(start)?.taken }
  if (mustChooseOpening(level)) return { kind: 'choose' }
  const next = nextOpening(level, main) ?? nextChapter(level)
  if (next)
    return {
      kind: 'lesson',
      title: { ja: chapterNameOf(courseTitle(next.course, 'ja'), next.setup.ja), en: chapterNameOf(courseTitle(next.course, 'en'), next.setup.name) },
    }
  return { kind: 'tsume', mate: mateToday(history, level) }
}
