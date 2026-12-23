import { useEffect } from 'react'
import { scrollPanelTop } from '@/app/hooks/useLayout'
import type { Level } from '@/app/types'
import { Notebook } from '@/features/notebook/Notebook'
import { SheetShelf } from '@/features/sheets/SheetShelf'
import { SheetView } from '@/features/sheets/SheetView'
import type { SheetLink } from '@/features/sheets/types'
import { courseById } from '@/utils/model'
import { openLearn, useLearnView } from './learnView'
import { OpeningPicker } from './OpeningPicker'
import type { Lesson } from './useLesson'

export type LearnActions = { onLink: (link: SheetLink) => void; onRecall: (id: string) => void; onReview: (mistake?: string) => void }

export function LearnPage({ lesson, level, onLink, onRecall, onReview }: { lesson: Lesson; level: Level } & LearnActions) {
  const { tab, sheet } = useLearnView()
  const { showBoard } = lesson
  useEffect(() => {
    scrollPanelTop()
    if (sheet) showBoard()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, sheet])
  const openCourse = (id: string) => {
    const course = courseById(id)
    if (course) void lesson.open(course, 'study')
  }
  return (
    <>
      {tab === 'lessons' && (
        <OpeningPicker onOpen={lesson.open} level={level} setupId={lesson.pickerSetup} setSetupId={lesson.setPickerSetup} onPlan={showBoard} />
      )}
      {tab === 'sheets' &&
        (sheet ? (
          <SheetView id={sheet} onBack={() => openLearn('sheets')} onLink={onLink} onRecall={onRecall} />
        ) : (
          <SheetShelf onOpen={(id) => openLearn('sheets', id)} />
        ))}
      {tab === 'notebook' && (
        <Notebook onOpenCourse={openCourse} onOpenSheet={(id) => openLearn('sheets', id)} onReviewMistake={onReview} onReviewAll={() => onReview()} />
      )}
    </>
  )
}
