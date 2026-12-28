import { useEffect, useLayoutEffect, useState } from 'react'
import type { StandZones } from '@/rendering/board3d/types'
import type { Mode } from '@/app/types'
import { useLatest } from './useLatest'
import { LESSON_SHEET, PHONE_SCREEN, SHEET_KEY, loadSheetHeight } from '@/utils/screens'

type PanelPrefs = { width: number; hidden: boolean; side?: boolean }

const PANEL_KEY = 'joseki-practice:panel:v1'

const EXPANDED_SHEET = 78
export const libraryHeight = () => loadSheetHeight() ?? 50
export { LESSON_SHEET }

const roomyPanel = () => Math.round(Math.min(400, Math.max(330, window.innerWidth * 0.26)))

function loadPanelPrefs(): PanelPrefs {
  try {
    return { width: roomyPanel(), hidden: false, ...JSON.parse(localStorage.getItem(PANEL_KEY) ?? '{}') }
  } catch {
    return { width: roomyPanel(), hidden: false }
  }
}

const panelBody = () => document.querySelector('.app-panel:not(.app-panel-left) .app-panel-body')

let nextFrame = 0

export function scrollPanelTop(smooth = false) {
  if (nextFrame) return
  if (smooth) return panelBody()?.scrollTo({ top: 0, behavior: 'smooth' })
  nextFrame = requestAnimationFrame(() => {
    nextFrame = 0
    panelBody()?.scrollTo(0, 0)
  })
}

type LayoutOptions = { mode: Mode | 'taikyoku'; needsPicking: boolean; welcome: boolean; browsing?: boolean }

export function useLayout({ mode, needsPicking, welcome, browsing = false }: LayoutOptions) {
  const [viewport, setViewport] = useState({ w: 1440, h: 900 })
  const [compact, setCompact] = useState(false)
  const [panelPrefs, setPanelPrefs] = useState<PanelPrefs>({ width: 380, hidden: false })
  const [drawer, setDrawer] = useState(false)
  const [sheetH, setSheetH] = useState<number | null>(null)
  useLayoutEffect(() => {
    setViewport({ w: window.innerWidth, h: window.innerHeight })
    setCompact(window.matchMedia(PHONE_SCREEN).matches)
    setPanelPrefs(loadPanelPrefs())
    setSheetH(loadSheetHeight())
  }, [])
  const [sheetOpen, setSheetOpen] = useState<boolean | null>(null)
  const [zones, setZones] = useState<StandZones | null>(null)

  useEffect(() => {
    const on = () => setViewport({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  useEffect(() => {
    const mq = window.matchMedia(PHONE_SCREEN)
    const on = () => setCompact(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const pickKey = `${compact}|${needsPicking}|${mode}|${welcome}`
  const [openedFor, setOpenedFor] = useState('')
  if (openedFor !== pickKey) {
    setOpenedFor(pickKey)
    if (compact && mode === 'spar') setDrawer(false)
    if (compact && !welcome && (needsPicking || mode === 'lesson')) {
      setDrawer(true)
      if (mode === 'lesson' && sheetH === null) {
        setSheetH(needsPicking ? libraryHeight() : LESSON_SHEET)
        setSheetOpen(true)
      }
    }
  }
  useEffect(() => {
    if (drawer) scrollPanelTop()
  }, [drawer])

  const [revealedIn, setRevealedIn] = useState<LayoutOptions['mode'] | null>(null)
  if (revealedIn && revealedIn !== mode) setRevealedIn(null)
  if (mode === 'lesson' && browsing && panelPrefs.hidden && revealedIn !== mode) setRevealedIn(mode)
  const panelPrefsHidden = panelPrefs.hidden && revealedIn !== mode
  const panelHidden = !browsing && (compact ? !drawer : panelPrefsHidden)
  const floatingAvailable =
    !compact &&
    !!zones &&
    (zones.floatingAvailable ?? (zones.over.width >= 280 && zones.over.height >= 240 && zones.under.width >= 280 && zones.under.height >= 240)) &&
    (!needsPicking || (zones.over.width >= 320 && zones.over.height >= Math.max(520, viewport.h * 0.75)))
  const panelSide = !compact && (!!panelPrefs.side || (panelPrefs.side === undefined && (mode === 'analyze' || mode === 'lesson')) || !floatingAvailable)
  const zoned = !browsing && !compact && !panelSide
  const twoPanels = zoned && !panelPrefsHidden && !!zones && mode !== 'tsume'

  const compactRef = useLatest(compact)
  const panelHiddenRef = useLatest(panelHidden)
  const panelPrefsRef = useLatest(panelPrefs)
  const sheetHRef = useLatest(sheetH)

  const revealPanel = (target = mode) => {
    if (compactRef.current) setDrawer(true)
    else setRevealedIn(target)
  }
  const setPanel = (patch: Partial<PanelPrefs>) => {
    if (compactRef.current && patch.hidden !== undefined) return setDrawer(!patch.hidden)
    if (patch.hidden !== undefined) setRevealedIn(null)
    const next = { ...panelPrefsRef.current, ...patch }
    panelPrefsRef.current = next
    setPanelPrefs(next)
    try {
      localStorage.setItem(PANEL_KEY, JSON.stringify(next))
    } catch (error) {
      console.warn('panel prefs not persisted', error)
    }
  }
  const togglePanel = () => {
    if (!browsing) setPanel({ hidden: !panelHiddenRef.current })
  }

  const resizeSheet = (clientY: number) => {
    const bounds = document.querySelector('.app-shell')?.getBoundingClientRect()
    const height = bounds?.height ?? window.innerHeight
    const top = bounds?.top ?? 0
    const next = Math.round(Math.min(EXPANDED_SHEET, Math.max(22, 100 - ((clientY - top) / height) * 100)))
    setSheetH(next)
    setSheetOpen(next >= 50)
  }
  const persistSheet = () => {
    try {
      if (sheetHRef.current) localStorage.setItem(SHEET_KEY, String(sheetHRef.current))
    } catch (error) {
      console.warn('sheet size not persisted', error)
    }
  }

  return {
    compact,
    browsing,
    drawer,
    setDrawer,
    panelWidth: panelPrefs.width,
    panelSide,
    floatingAvailable,
    floatingZones: floatingAvailable ? zones : null,
    viewport,
    togglePanelSide: () => setPanel({ side: !panelSide }),
    panelPrefsHidden,
    panelHidden,
    setPanel,
    revealPanel,
    togglePanel,
    zoned,
    twoPanels,
    zones,
    setZones,
    sheetH,
    resizeSheet,
    persistSheet,
    sheetOpen,
    setSheetOpen: (open: boolean | null, height?: number) => {
      setSheetOpen(open)
      setSheetH(height ?? (open === null ? loadSheetHeight() : open ? EXPANDED_SHEET : 30))
    },
  }
}

export type Layout = ReturnType<typeof useLayout>
