import { useSyncExternalStore } from 'react'
import { store as remember, stored as remembered } from './reading'

export type LearnTab = 'lessons' | 'sheets' | 'notebook'
export type LearnView = { tab: LearnTab; sheet: string | null; castle: string | null; reading: boolean }

const KEY = 'joseki-practice:learn-view:v1'
const LIBRARY_KEY = 'joseki-practice:library-view:v2'
const START: LearnView = { tab: 'lessons', sheet: null, castle: null, reading: false }

function stored(): LearnView {
  try {
    return { ...START, ...JSON.parse(sessionStorage.getItem(KEY) ?? '{}') }
  } catch {
    return START
  }
}

const server = typeof window === 'undefined'
let view = server ? START : stored()
let library = server ? null : remembered(LIBRARY_KEY)
const listeners = new Set<() => void>()
const changed = () => listeners.forEach((listener) => listener())

function show(next: LearnView) {
  view = next
  try {
    sessionStorage.setItem(KEY, JSON.stringify(view))
  } catch (error) {
    console.warn('learn page not remembered', error)
  }
  changed()
}

export const openLearn = (tab: LearnTab, sheet: string | null = null) => show({ tab, sheet, castle: null, reading: false })

export const openCastle = (castle: string) => show({ ...view, castle, reading: false })

export const clearLearnBoard = () => (view.castle || view.reading) && show({ ...view, castle: null, reading: false })

export const closeCastle = () => show({ ...view, castle: null })

/** The round "Which piece is this?". */
export const openReading = () => show({ ...view, castle: null, reading: true })

export const closeReading = () => show({ ...view, reading: false })

export function seedLibrary(next: string | null) {
  library = next
  remember(LIBRARY_KEY, next)
}

export function openLibrary(next: string | null) {
  seedLibrary(next)
  changed()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const useLearnView = () =>
  useSyncExternalStore(
    subscribe,
    () => view,
    () => START,
  )

export const useLibraryView = () =>
  useSyncExternalStore(
    subscribe,
    () => library,
    () => null,
  )
