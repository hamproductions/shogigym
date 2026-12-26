import { savedList, savedRecord } from '@/utils/saved'

const key = (name: string) => `joseki-practice:${name}:v1`
const sessionKey = 'joseki-practice:session:v2'
const lists = ['finished-chapters', 'games', 'mistakes', 'tsume-history', 'off-book-notes']
const maps = ['chapter-stars', 'lesson-tasks', 'ladder', 'quiz-replies', 'notebook-seen']
const fields = {
  'game-cards': ['cards'],
  'my-sheet': ['cards'],
  'good-moves': ['moves'],
  'piece-help': ['clean', 'solved', 'asked'],
  'read-pieces': ['rounds', 'read'],
  'is-it-mate': ['seen'],
  sheets: ['pinned', 'seen', 'known'],
  tsume: ['solved', 'failed', 'found'],
  tesuji: ['solved', 'failed'],
  tactics: ['clean', 'owned', 'seen', 'recent', 'bestRound'],
  opponents: ['beaten', 'stars', 'losses'],
}
const hasEntries = (value: unknown) => (typeof value === 'number' ? value > 0 : !!value && typeof value === 'object' && Object.keys(value).length > 0)

export function shouldRequestTraining(atRoot: boolean, first: boolean | undefined) {
  return atRoot && (!!savedRecord<{ mode?: string }>(sessionKey).mode || first)
}

export function firstVisit() {
  try {
    if (localStorage.getItem(key('level')) || localStorage.getItem(key('opening-chosen'))) return false
  } catch {
    return false
  }
  if (hasEntries(savedRecord('joseki-practice:srs:v2'))) return false
  const { days, seen } = savedRecord<{ days?: Record<string, { done?: object; games?: number }>; seen?: { keys?: string[] } }>(key('daily'))
  if (seen?.keys?.length || Object.values(days ?? {}).some((day) => day?.games || Object.values(day?.done ?? {}).some(Boolean))) return false
  if (lists.some((name) => savedList(key(name)).length) || maps.some((name) => hasEntries(savedRecord(key(name))))) return false
  const session = savedRecord<Record<string, { moves?: string[] }>>(sessionKey)
  if (['lesson', 'spar', 'analyze'].some((mode) => session[mode]?.moves?.length)) return false
  return !Object.entries(fields).some(([name, names]) => {
    const saved = savedRecord<Record<string, unknown>>(key(name))
    return names.some((field) => hasEntries(saved[field]))
  })
}
