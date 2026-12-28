import { useEffect, useState } from 'react'
import { scrollPanelTop } from '@/app/hooks/useLayout'
import type { Level } from '@/app/types'
import { CastleBuilder } from '@/features/castles/CastleBuilder'
import { Notebook } from '@/features/notebook/Notebook'
import { ReadPieces } from '@/features/read-pieces/ReadPieces'
import { SheetShelf } from '@/features/sheets/SheetShelf'
import { SheetView } from '@/features/sheets/SheetView'
import type { FlowLink } from '@/features/sheets/types'
import { courseById } from '@/utils/model'
import { openLearn, useLearnView } from './learnView'
import { OpeningPicker } from './OpeningPicker'
import type { Lesson } from './useLesson'

export type LearnActions = { onLink: (link: FlowLink) => void; onRecall: (id: string) => void; onReview: (mistake?: string) => void }

export function LearnPage({ lesson, level, onLink, onRecall, onReview }: { lesson: Lesson; level: Level } & LearnActions) {
  const { tab, sheet, castle, reading } = useLearnView()
  const [lastSheet, setLastSheet] = useState<string | null>(null)
  const { showBoard } = lesson
  useEffect(() => {
    if (tab !== 'sheets' || sheet || !lastSheet) scrollPanelTop()
    if (tab !== 'sheets') setLastSheet(null)
    if (sheet || castle || reading) showBoard()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, sheet, castle, reading])
  const openCourse = (id: string) => {
    const course = courseById(id)
    if (course) void lesson.open(course, 'study')
  }
  if (castle) return <CastleBuilder id={castle} />
  if (reading) return <ReadPieces />
  return (
    <>
      {tab === 'lessons' && (
        <OpeningPicker onOpen={lesson.open} level={level} setupId={lesson.pickerSetup} setSetupId={lesson.setPickerSetup} onPlan={showBoard} />
      )}
      {tab === 'sheets' &&
        (sheet ? (
          <SheetView
            id={sheet}
            onBack={() => {
              setLastSheet(sheet)
              openLearn('sheets')
            }}
            onSheet={(id) => openLearn('sheets', id)}
            onLink={onLink}
            onRecall={onRecall}
          />
        ) : (
          <SheetShelf last={lastSheet} onOpen={(id) => openLearn('sheets', id)} />
        ))}
      {tab === 'notebook' && (
        <Notebook
          onOpenCourse={openCourse}
          onOpenSheet={(id) => openLearn('sheets', id)}
          onOpenMate={(id) => onLink({ kind: 'tsume', id })}
          onReviewMistake={onReview}
          onReviewAll={() => onReview()}
        />
      )}
    </>
  )
}
