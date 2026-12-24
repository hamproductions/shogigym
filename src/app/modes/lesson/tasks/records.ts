import { savedRecord } from '@/utils/saved'
import { saveText } from '@/utils/saving'

const RECORDS_KEY = 'joseki-practice:lesson-tasks:v1'

export type Records = Record<string, number>

export function taskRecords(): Records {
  return savedRecord(RECORDS_KEY)
}

export function recordTask(id: string, stars: number): Records {
  const records = taskRecords()
  const next = { ...records, [id]: Math.max(records[id] ?? 0, stars) }
  saveText(RECORDS_KEY, JSON.stringify(next))
  return next
}
