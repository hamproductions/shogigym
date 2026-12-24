import { getSettings, setSettings, SERVER_SETTINGS } from '@/appearance/settings'
import type { Level } from '@/app/types'
import { finishedChapters, pageForMain } from '@/data/curriculum'

const KEY = 'joseki-practice:opening-chosen:v1'

function stored() {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

export function chooseOpening(id: string) {
  try {
    localStorage.setItem(KEY, id)
  } catch (error) {
    console.warn('opening choice not remembered', error)
  }
  setSettings({ mainStrategy: id })
}

export function openingChosen(level: Level, finished = finishedChapters()) {
  const { mainStrategy } = getSettings()
  if (level === 'rules' || stored() || mainStrategy !== SERVER_SETTINGS.mainStrategy) return true
  const own = pageForMain(mainStrategy)?.units ?? []
  return [...finished].some((id) => own.some((unit) => id.startsWith(`lesson-${unit}-`)))
}
