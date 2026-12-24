import type { ModeSlots, Snapshot } from '@/app/hooks/useModeSwitch'
import { changePlaces, type SparConfig } from './game'

export type LessonLinks = {
  slots: Pick<ModeSlots, 'current'>
  onBackToLesson?: (courseId: string) => void
  onResumeGame?: (game: Snapshot) => void
  lessonAfter?: (courseId: string) => { label: string; run: () => void } | undefined
}

export function lessonReturn({ origin, parked }: SparConfig, { slots, onBackToLesson, onResumeGame, lessonAfter }: LessonLinks) {
  const { courseId = '', fromGame } = origin ?? {}
  return {
    backToLesson: onBackToLesson && (courseId || fromGame) ? () => onBackToLesson(courseId) : undefined,
    nextLesson: courseId && lessonAfter ? () => lessonAfter(courseId) : undefined,
    backToGame: parked && onResumeGame ? () => onResumeGame(changePlaces(slots.current('spar'), parked)) : undefined,
  }
}
