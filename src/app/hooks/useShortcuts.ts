import { useEffect } from 'react'
import type { BoardSession } from './useBoardSession'
import { lookHome } from '@/utils/events'
import type { View } from './useView'
import { getSettings, setSettings } from '@/appearance/settings'
import { focusBoard } from '@/features/board-keys/BoardKeys'
import type { SmallReview } from '@/features/small-games/useSmallReview'

const TYPING = 'input, textarea, select, [contenteditable="true"], [role="combobox"], [role="listbox"], [role="menu"]'

type Shortcuts = {
  session: BoardSession & { smallReview: SmallReview }
  disabled: boolean
  view: View
  palette: boolean
  togglePalette: () => void
  dialogOpen: boolean
  closeDialogs: () => void
  overlayOpen: boolean
  replyMove: string | undefined
  studyMove: string | undefined
  commit: (usi: string) => void
  autoplayAllowed: boolean
  togglePanel: () => void
  toggleEscape: () => void
  toggleWatch: () => void
  lineAhead: { forward: () => void; last: () => void } | null
}

export function useShortcuts({
  session,
  disabled,
  view,
  palette,
  togglePalette,
  dialogOpen,
  closeDialogs,
  overlayOpen,
  replyMove,
  studyMove,
  commit,
  autoplayAllowed,
  togglePanel,
  toggleEscape,
  toggleWatch,
  lineAhead,
}: Shortcuts) {
  const { preview, promotion, playing, nav, play, setPlaying, setPromotion, setSelection, setPeekFrom, setFlipped, exitPreview, modeRef } = session
  const { hideUi, setHideUi, flatView, nextAngle, setShowControl } = view
  useEffect(() => {
    if (disabled) return
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        togglePalette()
        return
      }
      if (event.key === 'Escape') {
        if (dialogOpen) return closeDialogs()
        if (overlayOpen) return
        if (promotion) {
          setPromotion(null)
          setSelection(null)
          return
        }
        if (hideUi) return setHideUi(false)
      }
      const target = event.target instanceof HTMLElement ? event.target : null
      const letter = event.metaKey || event.ctrlKey || event.altKey ? '' : event.key.toLowerCase()
      if (letter === 'b' && !palette && !dialogOpen && !target?.closest(TYPING)) return focusBoard()
      if (
        palette ||
        target?.closest('input, textarea, select, [contenteditable="true"], [role="tab"]') ||
        ((event.key === ' ' || event.key === 'Enter') && target?.closest('button, a, summary, [role="button"]'))
      )
        return
      if (preview) {
        if (event.key === 'ArrowRight') nav.forward()
        else if (event.key === 'ArrowLeft') nav.back()
        else if (event.key === 'Escape') exitPreview()
        else if (event.key === ' ' && autoplayAllowed) {
          event.preventDefault()
          setPlaying((v) => !v)
        }
        return
      }
      if (session.smallReview?.active && ['ArrowLeft', 'ArrowRight', 'Home', 'End', ' '].includes(event.key)) {
        event.preventDefault()
        return
      }
      if (event.key === 'ArrowRight' && replyMove) {
        event.preventDefault()
        play(replyMove)
        return
      }
      if (event.key === ' ') {
        event.preventDefault()
        if (modeRef.current === 'view') return toggleWatch()
        if (replyMove && !playing) play(replyMove)
        else if (studyMove) commit(studyMove)
        else if (autoplayAllowed) setPlaying((v) => !v)
        return
      }
      if (event.key === 'ArrowLeft') nav.back()
      else if (event.key === 'ArrowRight') (lineAhead ?? nav).forward()
      else if (event.key === 'Home') nav.first()
      else if (event.key === 'End') (lineAhead ?? nav).last()
      else if (letter === 'f') setFlipped((v) => !v)
      else if (letter === 'p') togglePanel()
      else if (letter === 'm') {
        const { sound, volume } = getSettings()
        setSettings(sound && volume > 0 ? { sound: false } : { sound: true, volume: volume || 0.6 })
        return
      } else if (letter === 't' && !flatView) nextAngle()
      else if (letter === '0' && !flatView) lookHome()
      else if (letter === 'c') setShowControl((v) => !v)
      else if (letter === 'k' && modeRef.current === 'tsume') toggleEscape()
      else if (event.key === 'Escape') {
        setSelection(null)
        setPeekFrom(null)
      } else return
      setSelection(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
}
