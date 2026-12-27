import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router'
import type { Mode } from '@/app/types'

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

export function useRouteMode(
  mode: Mode,
  enterMode: (m: Mode) => void,
  routeMode: string | undefined,
  routeMain: string | undefined,
  ready: boolean,
  lessonOpen: boolean,
  openOpening: (main: string) => void,
) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const target = useRef<Mode | null>(null)
  const pending = useRef<string | null>(null)
  const written = useRef<string[]>([])
  const lessonRoute = useRef<string | null>(null)

  useEffect(() => {
    const own = !!routeMode && written.current.includes(routeMode)
    target.current = routeMain ? 'lesson' : routeMode && !own ? (SLUG_MODE[routeMode] ?? null) : null
  }, [pathname, routeMain, routeMode])

  useEffect(() => {
    if (!ready) return
    if (!routeMain) lessonRoute.current = null
    else if (lessonRoute.current !== pathname) {
      lessonRoute.current = pathname
      target.current = null
      openOpening(routeMain)
      return
    }
    const want = target.current
    if (want && want !== mode) return enterMode(want)
    target.current = null
    if (routeMain && mode === 'lesson' && !lessonOpen) return
    const slug = MODE_SLUG[mode]
    if (routeMode === slug) {
      pending.current = null
      written.current = []
    } else if (pending.current !== slug) {
      pending.current = slug
      written.current.push(slug)
      navigate(`/${slug}`, { replace: !routeMode && !routeMain })
    }
  })
}
