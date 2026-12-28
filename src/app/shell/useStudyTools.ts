import { useLayoutEffect, useState } from 'react'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Layout } from '@/app/hooks/useLayout'
import type { Drill } from '@/app/modes/drill/useDrill'
import type { Lesson } from '@/app/modes/lesson/useLesson'
import { isDone as tacticDone } from '@/app/modes/tesuji/state'
import type { TesujiTrainer } from '@/app/modes/tesuji/useTesuji'
import { isDone as mateDone } from '@/app/modes/tsume/state'
import type { Tsume } from '@/app/modes/tsume/useTsume'
import type { MateRound } from '@/features/is-it-mate/useMateRound'
import type { SheetRecaller } from '@/features/sheets/useSheetRecall'

type Inputs = {
  session: BoardSession
  layout: Layout
  lesson: Lesson
  drill: Drill
  tsume: Tsume
  tesuji: TesujiTrainer
  mateRound: MateRound
  recall: SheetRecaller
  playing: boolean
  enabled: boolean
}

export type StudyTools = {
  simple: boolean
  expanded: boolean
  places: boolean
  toggle: () => void
}

function studyKey({ session, lesson, drill, tsume, tesuji, mateRound, recall, playing }: Inputs) {
  const { mode, course, liveSfen } = session
  if (mode === 'drill' && drill.asking) return `review:${drill.drill?.turn}`
  if (mode === 'tsume') {
    if (mateRound.active) return !mateRound.finished && mateRound.card.phase !== 'done' ? `mate:${mateRound.at}` : ''
    const puzzle = tsume.tsume
    return puzzle && !mateDone(puzzle) ? `tsume:${puzzle.problem.id}` : ''
  }
  if (mode === 'tesuji') {
    if (recall.active) return recall.hidesAnswer ? `sheet:${recall.state?.sheet.id}:${recall.state?.at}` : ''
    const tactic = tesuji.drill
    return tactic && !tacticDone(tactic) ? `tactic:${tactic.item.id}` : ''
  }
  if (mode === 'spar' && playing) return 'play'
  const revealed = lesson.asking && (lesson.showAnswer || (lesson.hasQuestion && lesson.answered && lesson.readingComplete))
  const chapter = mode === 'lesson' && course && (lesson.task.open || lesson.question || lesson.hidesAnswer || revealed)
  return chapter ? `${course.id}:${lesson.lessonMode}:${lesson.task.id}:${liveSfen}` : ''
}

export function useStudyTools(inputs: Inputs) {
  const { session, layout, enabled } = inputs
  const key = studyKey(inputs)
  const [choice, setChoice] = useState<{ key: string; panel: 'tools' | 'hidden' } | null>(null)
  if (choice && (choice.key !== key || (choice.panel === 'hidden' && !layout.panelHidden))) setChoice(null)
  const active = !!key && enabled && !session.preview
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
  const study: StudyTools = { simple, expanded, places: session.mode !== 'lesson', toggle }
  const togglePanel = () => {
    setChoice({ key, panel: 'hidden' })
    layout.setPanel({ hidden: true })
  }
  return {
    study,
    layout: simple ? { ...layout, drawer: compact, panelHidden: false, panelSide: !compact, zoned: false, twoPanels: false, togglePanel } : layout,
  }
}
