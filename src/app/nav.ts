import type { IconName } from './icons'
import type { Mode } from './types'

export type SectionId = 'play' | 'learn' | 'practice' | 'games'
export type Section = { id: SectionId; icon: IconName; modes: Mode[] }

export const SECTIONS: Section[] = [
  { id: 'play', icon: 'spar', modes: ['spar', 'view'] },
  { id: 'learn', icon: 'study', modes: ['lesson'] },
  { id: 'practice', icon: 'tsume', modes: ['tsume', 'tesuji', 'drill'] },
  { id: 'games', icon: 'analyze', modes: ['analyze'] },
]

const KEY = 'joseki-practice:section-modes:v1'

export const sectionOf = (mode: Mode) => SECTIONS.find((section) => section.modes.includes(mode))!

function visited(): Partial<Record<SectionId, Mode>> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function rememberSection(mode: Mode) {
  const { id, modes } = sectionOf(mode)
  if (modes.length < 2) return
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...visited(), [id]: mode }))
  } catch (error) {
    console.warn('section not remembered', error)
  }
}

export function modeFor({ id, modes }: Section): Mode {
  const last = visited()[id]
  return id === 'practice' && last && modes.includes(last) ? last : modes[0]
}
