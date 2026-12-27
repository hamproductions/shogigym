import { endOfPracticeDay, reviewGoal } from '@/app/daily'
import type { GameCapture } from '@/app/modes/drill/cards'
import { knowsMate, mateToday, mustChooseOpening, nextChapter, nextOpening } from '@/app/path'
import { captureDue, countDue, type TsumeAttempt } from '@/app/practice'
import type { Level } from '@/app/types'
import type { Text } from '@/data/strategies'
import { chapterNameOf } from '@/features/path/names'
import { courseTitle } from '@/utils/model'

export type Suggestion =
  { kind: 'review'; count: number; capture?: GameCapture } | { kind: 'choose' } | { kind: 'lesson'; title: Text } | { kind: 'tsume'; mate: number }

export async function suggestTomorrow(level: Level, main: string, history: TsumeAttempt[]): Promise<Suggestion> {
  const start = endOfPracticeDay()
  const due = await countDue(start)
  if (due) return { kind: 'review', count: reviewGoal(level, knowsMate(level), due), capture: captureDue(start) }
  if (mustChooseOpening(level)) return { kind: 'choose' }
  const next = nextOpening(level, main) ?? nextChapter(level)
  if (next)
    return {
      kind: 'lesson',
      title: { ja: chapterNameOf(courseTitle(next.course, 'ja'), next.setup.ja), en: chapterNameOf(courseTitle(next.course, 'en'), next.setup.name) },
    }
  return { kind: 'tsume', mate: mateToday(history, level) }
}
