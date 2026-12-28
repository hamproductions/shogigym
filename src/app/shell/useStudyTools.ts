import { useLayoutEffect, useState } from 'react'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Layout } from '@/app/hooks/useLayout'
import type { Drill } from '@/app/modes/drill/useDrill'
import type { Lesson } from '@/app/modes/lesson/useLesson'

type Inputs = {
  session: BoardSession
  layout: Layout
  lesson: Lesson
  drill: Drill
  reviewing: boolean
  enabled: boolean
}

export type StudyTools = {
  simple: boolean
  expanded: boolean
  review: boolean
  toggle: () => void
}

export function useStudyTools({ session, layout, lesson, drill, reviewing, enabled }: Inputs) {
  const { mode, course, preview, liveSfen } = session
  const review = mode === 'drill' && reviewing && drill.asking
  const revealed = lesson.asking && (lesson.showAnswer || (lesson.hasQuestion && lesson.answered && lesson.readingComplete))
  const chapter = mode === 'lesson' && course && (lesson.task.open || lesson.question || lesson.hidesAnswer || revealed)
  const key = review ? `review:${drill.drill?.index}` : chapter ? `${course.id}:${lesson.lessonMode}:${lesson.task.id}:${liveSfen}` : ''
  const [choice, setChoice] = useState<{ key: string; panel: 'tools' | 'hidden' } | null>(null)
  if (choice && (choice.key !== key || (choice.panel === 'hidden' && !layout.panelHidden))) setChoice(null)
  const active = !!key && enabled && !preview
  const simple = active && !choice
  const expanded = active && choice?.panel === 'tools'
  const { compact, setDrawer } = layout
  useLayoutEffect(() => {
    if (simple && compact) setDrawer(true)
  }, [key, simple, compact, setDrawer])
  const toggle = () => {
    if (simple) layout.revealPanel()
    setChoice(simple ? { key, panel: 'tools' } : null)
  }
  const study: StudyTools = { simple, expanded, review, toggle }
  const togglePanel = () => {
    setChoice({ key, panel: 'hidden' })
    layout.setPanel({ hidden: true })
  }
  return {
    study,
    layout: simple ? { ...layout, drawer: compact, panelHidden: false, panelSide: !compact, zoned: false, twoPanels: false, togglePanel } : layout,
  }
}
