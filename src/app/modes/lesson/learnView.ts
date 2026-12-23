import { useSyncExternalStore } from 'react'

export type LearnTab = 'lessons' | 'sheets' | 'notebook'
export type LearnView = { tab: LearnTab; sheet: string | null }

const KEY = 'joseki-practice:learn-view:v1'
const START: LearnView = { tab: 'lessons', sheet: null }

function stored(): LearnView {
  try {
    return { ...START, ...JSON.parse(sessionStorage.getItem(KEY) ?? '{}') }
  } catch {
    return START
  }
}

let view = typeof window === 'undefined' ? START : stored()
const listeners = new Set<() => void>()

export function openLearn(tab: LearnTab, sheet: string | null = null) {
  view = { tab, sheet }
  try {
    sessionStorage.setItem(KEY, JSON.stringify(view))
  } catch (error) {
    console.warn('learn page not remembered', error)
  }
  listeners.forEach((listener) => listener())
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
