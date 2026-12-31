import { sharedStore } from '@/utils/sharedStore'

const RECORDS_KEY = 'joseki-practice:lesson-tasks:v1'

export type Records = Record<string, number>

const store = sharedStore<Records>(RECORDS_KEY, (saved) => {
  const records: Records = {}
  for (const [id, stars] of Object.entries(saved)) if (typeof stars === 'number') records[id] = stars
  return records
})

export const taskRecords = store.get
export const subscribeTaskRecords = store.subscribe

export function recordTask(id: string, stars: number): Records {
  store.change((records) => ({ ...records, [id]: Math.max(records[id] ?? 0, stars) }))
  return store.get()
}
