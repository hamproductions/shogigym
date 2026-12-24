import type { Tsume } from '@/app/modes/tsume/useTsume'
import type { TesujiTrainer } from '@/app/modes/tesuji/useTesuji'
import type { Lesson } from '@/app/modes/lesson/useLesson'
import { openLearn, type LearnTab } from '@/app/modes/lesson/learnView'
import type { Mode } from '@/app/types'
import type { FlowLink } from '@/features/sheets/types'
import type { SheetRecaller } from '@/features/sheets/useSheetRecall'
import { goodMoveCards } from '@/features/notebook/goodMoves'
import { loadMistakes, mistakeId, type Mistake } from '@/utils/mistakes'
import { courseById, type Course } from '@/utils/model'

type Links = {
  mode: Mode
  course: Course | null
  enterMode: (mode: Mode, practice?: Mistake[], begin?: () => void) => void
  lesson: Lesson
  tesuji: TesujiTrainer
  tsume: Tsume
  recall: SheetRecaller
}

export function useSheetLinks({ mode, course, enterMode, lesson, tesuji, tsume, recall }: Links) {
  const toLearn = () => {
    recall.stop()
    if (mode === 'lesson' && !course) return
    enterMode('lesson', undefined, lesson.leave)
  }
  return {
    onShelf: (tab: LearnTab) => {
      openLearn(tab)
      toLearn()
    },
    onSheet: (id: string) => {
      openLearn('sheets', id)
      toLearn()
    },
    onRecall: (id: string) => enterMode('tesuji', undefined, () => recall.start(id)),
    onReview: (mistake?: string) =>
      enterMode(
        'drill',
        mistake ? [...loadMistakes(), ...goodMoveCards()].filter((card) => card.id === mistake || mistakeId(card) === mistake) : loadMistakes(),
      ),
    onLink: ({ kind, id }: FlowLink) => {
      if (kind === 'tesuji') return enterMode('tesuji', undefined, () => tesuji.start(id))
      if (kind === 'tsume') return enterMode('tsume', undefined, () => tsume.follow(id))
      openLearn('lessons')
      const target = kind === 'course' ? courseById(id) : undefined
      if (target) return enterMode('lesson', undefined, () => void lesson.open(target, 'study'))
      lesson.setPickerSetup(`lesson-${id}`)
    },
  }
}
