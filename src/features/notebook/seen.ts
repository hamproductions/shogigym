const KEY = 'joseki-practice:notebook-seen:v1'

export function loadSeen(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function markSeen(id: string, now = Date.now()) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...loadSeen(), [id]: now }))
  } catch (error) {
    console.warn('notebook not persisted', error)
  }
}

export function longestUnseen<Entry extends { id: string }>(newestFirst: Entry[], skip?: string): Entry | undefined {
  const seen = loadSeen()
  const others = newestFirst.filter((entry) => entry.id !== skip)
  return [...(others.length ? others : newestFirst)].reverse().sort((a, b) => (seen[a.id] ?? 0) - (seen[b.id] ?? 0))[0]
}
