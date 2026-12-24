import { useSyncExternalStore } from 'react'
import i18n from '@/utils/i18n'
import { applyTheme } from '@/utils/theme'
import { noteBoardFailure, shownEnvironment } from '../boardFallback'
import { HELP_CODES, withPlain } from '../pieceHelp'
import { SERVER_SETTINGS } from './defaults'
import { KEY, read } from './saved'
import type { Settings } from './types'

let chosen = typeof window === 'undefined' ? SERVER_SETTINGS : read()
export let current = chosen
let linesHidden = false
const ALL_PLAIN = withPlain([...HELP_CODES])
const shown = (): Settings => ({ ...chosen, environment: shownEnvironment(chosen), ...(linesHidden && { plainPieces: ALL_PLAIN }) })
void i18n.changeLanguage(current.lang)
applyTheme(current.theme)
const listeners = new Set<() => void>()

export function setSettings(patch: Partial<Settings>) {
  chosen = { ...chosen, ...patch }
  current = shown()
  if (patch.lang && patch.lang !== i18n.language) void i18n.changeLanguage(patch.lang)
  if (patch.theme) applyTheme(patch.theme)
  try {
    localStorage.setItem(KEY, JSON.stringify(chosen))
  } catch (error) {
    console.warn('settings not persisted', error)
  }
  listeners.forEach((l) => l())
}

export function boardFailed() {
  noteBoardFailure(current.environment)
  current = shown()
  listeners.forEach((l) => l())
}

/** For questions about the moves of a piece: nothing is saved, the pieces are only drawn plain. */
export function hideMoveLines(hidden: boolean) {
  if (linesHidden === hidden) return
  linesHidden = hidden
  if (chosen.pieceGuide === 'none') return
  current = shown()
  listeners.forEach((l) => l())
}

export const getSettings = () => current

/** What the learner chose, also while a question hides the lines. */
export const chosenSettings = () => chosen

export const sideEngine = (side: 'sente' | 'gote', settings = current) => (side === 'sente' ? settings.engineSente : settings.engineGote) ?? settings.engine

export const coordinatesVisible = (settings: Settings, playing = false) =>
  settings.coordinateMode === 'show' || (settings.coordinateMode === 'auto' && !playing)

export function subscribeSettings(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useSettings() {
  return useSyncExternalStore(
    subscribeSettings,
    () => current,
    () => SERVER_SETTINGS,
  )
}

export const useChosenSettings = () => useSyncExternalStore(subscribeSettings, chosenSettings, () => SERVER_SETTINGS)
