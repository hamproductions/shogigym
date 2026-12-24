function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

export function savedList<T>(key: string): T[] {
  const saved = read(key)
  return Array.isArray(saved) ? (saved as T[]).filter((entry) => entry !== null) : []
}

export function savedRecord<T extends object>(key: string): T {
  const saved = read(key)
  return (saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {}) as T
}
