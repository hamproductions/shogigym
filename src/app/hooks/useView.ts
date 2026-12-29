import { useEffect, useLayoutEffect, useState } from 'react'
import { isRoom } from '@/appearance/rooms'
import { useSettings } from '@/appearance/settings'
import type { Mode } from '@/app/types'
import { FIRST_ANGLE, type Angle } from '@/rendering/board3d/seatView'
import { savedRecord } from '@/utils/saved'
import { useLatest } from './useLatest'

type Place = 'games' | 'study'

const KEY = 'joseki-practice:angle:v1'
const ANGLES: Angle[] = ['seat', 'tilted', 'above']
const OUTSIDE: Angle[] = ['tilted']

function rememberedAngles(): Partial<Record<Place, Angle>> {
  const saved = savedRecord<Partial<Record<Place, Angle>>>(KEY)
  return Object.fromEntries(Object.entries(saved).filter(([, angle]) => ANGLES.includes(angle as Angle)))
}

export function useView(mode?: Mode) {
  const { environment } = useSettings()
  const [angles, setAngles] = useState<Partial<Record<Place, Angle>>>({})
  useLayoutEffect(() => setAngles(rememberedAngles()), [])
  const [moved, setMoved] = useState(false)
  const [hideUi, setHideUi] = useState(false)
  const [showControl, setShowControl] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const flatView = environment === 'flat' || environment === 'diagram' || environment === 'broadcast'
  const place: Place = mode === 'spar' || mode === 'view' ? 'games' : 'study'
  const offered = isRoom(environment) ? ANGLES : OUTSIDE
  const wanted = angles[place] ?? (isRoom(environment) ? FIRST_ANGLE : 'tilted')
  const angle: Angle = flatView ? 'above' : offered.includes(wanted) ? wanted : 'tilted'
  const turnable = !flatView && !!mode && offered.length > 1
  const now = useLatest({ angle, offered, place, angles })
  const nextAngle = () => {
    const { angle, offered, place, angles } = now.current
    if (offered.length < 2) return
    const next = { ...angles, [place]: offered[(offered.indexOf(angle) + 1) % offered.length] }
    setAngles(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch (error) {
      console.warn('view not remembered', error)
    }
  }
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() !== 'h' ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        (e.target instanceof Element && e.target.closest('input, textarea, select, [role="alertdialog"]'))
      )
        return
      setHideUi((v) => !v)
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [])
  useEffect(() => {
    const on = () => setFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', on)
    return () => document.removeEventListener('fullscreenchange', on)
  }, [])
  const toggleFullscreen = () => void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())
  return { angle, turnable, nextAngle, moved, setMoved, hideUi, setHideUi, showControl, setShowControl, fullscreen, toggleFullscreen, flatView }
}

export type View = ReturnType<typeof useView>
