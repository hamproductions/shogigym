import { useSyncExternalStore } from 'react'
import i18n from '@/utils/i18n'
import { saveText } from '@/utils/saving'
import { applyTheme } from '@/utils/theme'
import { noteBoardFailure, shownEnvironment } from '../boardFallback'
import { HELP_CODES, withPlain } from '../pieceHelp'
import { SERVER_SETTINGS } from './defaults'
import { KEY, read } from './saved'
import type { Settings } from './types'

let chosen = typeof window === 'undefined' ? SERVER_SETTINGS : read()
export let current = chosen
let stored = true
let linesHidden = false
const ALL_PLAIN = withPlain([...HELP_CODES])
const shown = (): Settings => ({ ...chosen, environment: shownEnvironment(chosen), ...(linesHidden && { plainPieces: ALL_PLAIN }) })
void i18n.changeLanguage(current.lang)
applyTheme(current.theme)
const listeners = new Set<() => void>()

function choose(next: Settings) {
  const { theme } = chosen
  chosen = next
  current = shown()
  if (next.lang !== i18n.language) void i18n.changeLanguage(next.lang)
  if (next.theme !== theme) applyTheme(next.theme)
}

/** Another tab may have changed something else in the meantime, so every change starts from what is stored now. */
export function setSettings(patch: Partial<Settings>) {
  choose({ ...(stored ? read() : chosen), ...patch })
  stored = saveText(KEY, JSON.stringify(chosen))
  listeners.forEach((l) => l())
}

if (typeof window !== 'undefined')
  window.addEventListener('storage', (event) => {
    if (event.key !== KEY && event.key !== null) return
    choose(read())
    listeners.forEach((l) => l())
  })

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
