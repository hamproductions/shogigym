import { useEffect } from 'react'
import { scrollPanelTop } from '@/app/hooks/useLayout'
import { CHART_ROUND_EVENT, PIECE_ROUND_EVENT, VIEWER_EVENT } from '@/utils/events'
import { RETURN_EVENT } from '@/app/modes/lesson/reading'
import type { Mode, Tab } from '@/app/types'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { AppModes } from './useModes'

type ShellEvents = {
  session: BoardSession
  modes: AppModes
  setTab: (tab: Tab) => void
  setShowViewer: (shown: boolean) => void
}

export function useShellEvents({ session, modes, setTab, setShowViewer }: ShellEvents) {
  const { mode, preview } = session
  const { layout, lesson, drill, spar, enterMode } = modes
  useEffect(() => {
    const back = (event: Event) => {
      const next = (event as CustomEvent<Mode>).detail
      enterMode(next)
      setTab(next === 'spar' && !spar.over ? 'coach' : 'report')
    }
    window.addEventListener(RETURN_EVENT, back)
    return () => window.removeEventListener(RETURN_EVENT, back)
  })
  useEffect(() => {
    const open = () => setShowViewer(true)
    window.addEventListener(VIEWER_EVENT, open)
    return () => window.removeEventListener(VIEWER_EVENT, open)
  }, [setShowViewer])
  useEffect(() => {
    const round = () => {
      layout.setDrawer(false)
      enterMode('drill', undefined, () => void drill.start('pieces'))
    }
    window.addEventListener(PIECE_ROUND_EVENT, round)
    return () => window.removeEventListener(PIECE_ROUND_EVENT, round)
  })
  useEffect(() => {
    const round = (event: Event) => {
      enterMode('drill', undefined, () => void drill.chart((event as CustomEvent<string>).detail))
      if (layout.compact) layout.setDrawer(false)
    }
    window.addEventListener(CHART_ROUND_EVENT, round)
    return () => window.removeEventListener(CHART_ROUND_EVENT, round)
  })
  useEffect(() => {
    scrollPanelTop()
  }, [mode])
  const previewOpen = preview !== null
  const lessonDone = lesson.done
  useEffect(() => {
    if (mode === 'lesson' || mode === 'drill' || mode === 'tsume') scrollPanelTop(true)
  }, [mode, previewOpen, lessonDone])
}
