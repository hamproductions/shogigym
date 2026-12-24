import { saveText } from './saving'

const readText = (key: string) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

// Another tab may have saved in the meantime, so every change starts from what is stored now.
export function sharedStore<T extends object>(key: string, shape: (saved: Record<string, unknown>) => T) {
  const parse = (text: string | null) => {
    try {
      const saved: unknown = JSON.parse(text ?? '{}')
      return shape(saved && typeof saved === 'object' && !Array.isArray(saved) ? (saved as Record<string, unknown>) : {})
    } catch {
      return shape({})
    }
  }
  let text = readText(key)
  let value = parse(text)
  let saved = true
  const listeners = new Set<() => void>()
  const notify = () => listeners.forEach((listener) => listener())
  const refresh = () => {
    const now = readText(key)
    if (!saved || now === text) return
    text = now
    value = parse(now)
  }
  if (typeof window !== 'undefined')
    window.addEventListener('storage', (event) => {
      if (event.key !== key && event.key !== null) return
      refresh()
      notify()
    })
  return {
    get: () => value,
    change: (edit: (value: T) => T) => {
      refresh()
      const next = edit(value)
      if (next === value) return
      value = next
      text = JSON.stringify(value)
      saved = saveText(key, text)
      notify()
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}
