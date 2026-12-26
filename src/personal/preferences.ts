import type { Settings } from '@/appearance/settings/types'
import type { Collection } from '@/personal-sync/types'

const portable = new Set<string>([
  'lang',
  'theme',
  'pieceGuide',
  'plainPieces',
  'moveHelp',
  'coordinateMode',
  'opponent',
  'aiStrategy',
  'mainStrategy',
  'assist',
  'threeChoices',
  'sparCoach',
  'timeControl',
  'showTesuji',
] satisfies (keyof Settings)[])

function fields(record: unknown, share: boolean) {
  const value = (record as { value?: unknown } | undefined)?.value
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  return Object.fromEntries(Object.entries(value).filter(([key]) => portable.has(key) === share))
}

function preferences(record: unknown) {
  const value = fields(record, true)
  return Object.keys(value).length ? { value } : undefined
}

export function withPreferences(storage: Collection, settings: string): Collection {
  return {
    ...storage,
    async read(id) {
      const current = await storage.read(id)
      return id === settings ? preferences(current) : current
    },
    async entries() {
      const records: [string, unknown][] = []
      for (const [id, value] of await storage.entries!()) {
        const item = id === settings ? preferences(value) : value
        if (item !== undefined) records.push([id, item])
      }
      return records
    },
    async ids() {
      const ids = await storage.ids()
      return !ids.includes(settings) || preferences(await storage.read(settings)) ? ids : ids.filter((id) => id !== settings)
    },
    replace(id, decide) {
      if (id !== settings) return storage.replace(id, decide)
      return storage.replace(id, (current) => {
        const change = decide(preferences(current))
        if (!change) return
        const device = fields(current, false)
        const value = 'remove' in change ? device : { ...device, ...fields(change.write, true) }
        return Object.keys(value).length ? { write: { value } } : { remove: true }
      })
    },
  }
}
