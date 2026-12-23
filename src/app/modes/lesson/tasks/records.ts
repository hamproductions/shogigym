const RECORDS_KEY = 'joseki-practice:lesson-tasks:v1'

export type Records = Record<string, number>

export function taskRecords(): Records {
  try {
    return JSON.parse(localStorage.getItem(RECORDS_KEY) ?? '{}') as Records
  } catch {
    return {}
  }
}

export function recordTask(id: string, stars: number): Records {
  const records = taskRecords()
  const next = { ...records, [id]: Math.max(records[id] ?? 0, stars) }
  try {
    localStorage.setItem(RECORDS_KEY, JSON.stringify(next))
  } catch (error) {
    console.warn('lesson task not saved', error)
  }
  return next
}
