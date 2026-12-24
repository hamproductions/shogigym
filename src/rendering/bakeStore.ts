import { whenSettled } from '@/utils/settled'
import type { Baked } from './sprites'

type Entry = { baked: Baked; at: number }

const STORE = 'bakes'
const LIMIT = 4
const LATEST = 'shogigym:latest-bake'
const enabled = !import.meta.env.DEV && typeof indexedDB !== 'undefined'
const stored = new Map<string, Promise<Baked | null>>()
const versioned = (key: string) => `${__RENDER_VERSION__}|${Math.min(2, window.devicePixelRatio || 1)}|${key}`

const settled = <T>(request: IDBRequest<T>) =>
  new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })

async function withStore<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => Promise<T>) {
  const opening = indexedDB.open('shogigym:bakes', 1)
  opening.onupgradeneeded = () => opening.result.createObjectStore(STORE)
  const db = await settled(opening)
  try {
    return await action(db.transaction(STORE, mode).objectStore(STORE))
  } finally {
    db.close()
  }
}

async function dropOldBakes() {
  try {
    const latest = localStorage.getItem(LATEST)
    if (!latest || latest.startsWith(`${__RENDER_VERSION__}|`)) return
    await withStore('readwrite', async (store) => {
      for (const known of await settled(store.getAllKeys())) if (!String(known).startsWith(`${__RENDER_VERSION__}|`)) store.delete(known)
    })
    if (localStorage.getItem(LATEST) === latest) localStorage.removeItem(LATEST)
  } catch (error) {
    console.warn('old pieces not removed', error)
  }
}

if (enabled) whenSettled(() => void dropOldBakes())

export function storedBake(key: string) {
  const id = versioned(key)
  let reading = stored.get(id)
  if (!reading) {
    reading = enabled
      ? withStore('readonly', (store) => settled<Entry | undefined>(store.get(id))).then(
          (entry) => entry?.baked ?? null,
          (error) => {
            console.warn('stored pieces unavailable', error)
            return null
          },
        )
      : Promise.resolve(null)
    stored.set(id, reading)
  }
  return reading
}

export function likelyStored(key: string) {
  try {
    return enabled && localStorage.getItem(LATEST) === versioned(key)
  } catch {
    return false
  }
}

export const forgetStoredBake = (key: string) => stored.delete(versioned(key))

export async function storeBake(key: string, baked: Baked) {
  if (!enabled) return
  const id = versioned(key)
  try {
    await withStore('readwrite', async (store) => {
      const kept: { key: IDBValidKey; at: number }[] = []
      const keys = await settled(store.getAllKeys())
      for (const known of keys) {
        if (known === id) continue
        const entry = String(known).startsWith(`${__RENDER_VERSION__}|`) ? await settled<Entry>(store.get(known)) : null
        if (entry) kept.push({ key: known, at: entry.at })
        else store.delete(known)
      }
      kept.sort((a, b) => b.at - a.at)
      kept.slice(LIMIT - 1).forEach((entry) => store.delete(entry.key))
      await settled(store.put({ baked, at: Date.now() } satisfies Entry, id))
    })
    localStorage.setItem(LATEST, id)
  } catch (error) {
    console.warn('pieces not stored', error)
  }
}
