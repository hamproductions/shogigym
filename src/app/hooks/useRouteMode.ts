import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, useNavigationType } from 'react-router'
import type { Mode } from '@/app/types'
import { tellMissing } from '@/utils/missing'
import { useLatest } from './useLatest'
import { prepareStudy, studySearch, withStudySearch, type StudyLink, type Trainers } from './studyLinks'

export const MODE_SLUG: Record<Mode, string> = {
  spar: 'play',
  view: 'view',
  analyze: 'analyze',
  lesson: 'openings',
  drill: 'review',
  tsume: 'tsume',
  tesuji: 'tesuji',
}

const SLUG_MODE = Object.fromEntries(Object.entries(MODE_SLUG).map(([m, s]) => [s, m as Mode])) as Record<string, Mode>

type Route = {
  routeMode?: string
  routeMain?: string
  link?: StudyLink
  ready: boolean
  training: boolean
  enterMode: (mode: Mode, practice?: undefined, begin?: () => void) => void
  openOpening: (main: string) => void
  endTraining: () => void
  trainers: Trainers
}

export function useRouteMode(route: Route) {
  const { routeMode, routeMain, ready, trainers, training } = route
  const { mode, courseId } = trainers
  const navigate = useNavigate()
  const { key, pathname, search, hash } = useLocation()
  const navigation = useNavigationType()
  const latest = useLatest(route)
  const target = useRef<{ mode: Mode; from?: Mode } | 'shelf' | null>(null)
  const written = useRef<string | null>(null)
  const pending = useRef<AbortController | null>(null)
  const [settled, setSettled] = useState<string | null>(null)
  const loading = navigation === 'POP' && !!route.link && key !== settled

  useEffect(() => {
    if (!ready) return
    const own = navigation !== 'POP' && written.current === pathname + search
    written.current = null
    target.current = null
    if (own) return
    if (routeMain) {
      target.current = 'shelf'
      latest.current.openOpening(routeMain)
      return
    }
    const wanted = routeMode && SLUG_MODE[routeMode]
    if (wanted) target.current = { mode: wanted }
    const { link, trainers: start } = latest.current
    if (!link) return
    const controller = new AbortController()
    pending.current = controller
    const { signal } = controller
    const changed = () => {
      const now = latest.current.trainers
      return now.mode !== start.mode || studySearch(now) !== studySearch(start)
    }
    const open = async () => {
      const begin = await prepareStudy(link)
      if (signal.aborted) return
      if (changed()) {
        target.current = null
        return
      }
      if (!begin) return
      target.current = null
      const current = latest.current
      current.endTraining()
      let opened: Promise<unknown> | undefined
      current.enterMode(link.mode, undefined, () => {
        opened = Promise.resolve(begin(current.trainers, signal))
      })
      await opened
    }
    void open()
      .catch((error) => {
        if (signal.aborted) return
        target.current = null
        if (!changed()) tellMissing('study link', error)
      })
      .finally(() => {
        if (signal.aborted) return
        pending.current = null
        setSettled(key)
      })
    return () => {
      controller.abort()
      pending.current = null
    }
  }, [key, navigation, pathname, search, routeMode, routeMain, ready, latest])

  useEffect(() => {
    if (!ready || pending.current) return
    const want = target.current
    if (want === 'shelf') {
      target.current = null
      return
    }
    if (want && want.mode !== mode && !want.from) {
      want.from = mode
      route.enterMode(want.mode)
      return
    }
    if (want?.from === mode) return
    target.current = null
    if (routeMain && mode === 'lesson' && !courseId) return
    const slug = MODE_SLUG[mode]
    const query = training ? '' : studySearch(trainers)
    const same = routeMode === slug
    if (same && (query === search || (!query && !route.link))) return
    const path = same ? pathname + withStudySearch(search, query) : '/' + slug + (query ? '/' : '') + query
    if (path === pathname + search) return
    if (written.current === path) return
    written.current = path
    void navigate(path + (same ? hash : ''), { replace: same || (!routeMode && !routeMain) })
  })
  return loading
}
