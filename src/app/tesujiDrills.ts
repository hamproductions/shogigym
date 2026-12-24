import type { Text } from '@/data/strategies'
import { localizeEnglish } from '@/utils/notation'
import { cardKey, getCard, isDue, record } from '@/utils/srs'
import { saveText } from '@/utils/saving'

export type TesujiDrill = {
  id: string
  tesuji: string
  sfen: string
  answer: string
  also?: string[]
  from: Text
  note?: Text
  level: number
}

let drills: TesujiDrill[] = []
let kinds: string[] = []
let drillsLoad: Promise<TesujiDrill[]> | null = null

export function loadTesujiDrills() {
  if (!drillsLoad) {
    drillsLoad = import('@/data/tesuji-drills.json').then((module) => {
      drills = localizeEnglish(module.default as TesujiDrill[])
      const count = (kind: string) => drills.filter((d) => d.tesuji === kind).length
      kinds = [...new Set(drills.map((d) => d.tesuji))].sort((a, b) => count(b) - count(a))
      return drills
    })
    drillsLoad.catch(() => (drillsLoad = null))
  }
  return drillsLoad
}

export const tesujiDrills = () => drills

export const tesujiKinds = () => kinds

const KEY = 'joseki-practice:tesuji:v1'

export function tesujiStats(): { solved: string[]; failed: string[] } {
  try {
    return { solved: [], failed: [], ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return { solved: [], failed: [] }
  }
}

const tesujiKey = (id: string) => cardKey('tesuji', id)

export const tesujiDue = (id: string) => isDue(tesujiKey(id))

export function markTesuji(id: string, firstTry: boolean) {
  if (!firstTry || getCard(tesujiKey(id))) record(tesujiKey(id), firstTry)
  const s = tesujiStats()
  const next = firstTry ? { ...s, solved: [...new Set([...s.solved, id])] } : { ...s, failed: [...new Set([...s.failed, id])] }
  saveText(KEY, JSON.stringify(next))
}

const GROUPS: Record<string, string[]> = { 両取り: ['両取り', 'ふんどしの桂', '王手飛車取り'] }

export const inTesujiFilter = (drill: Pick<TesujiDrill, 'tesuji'>, filter: string) => filter === 'all' || (GROUPS[filter] ?? [filter]).includes(drill.tesuji)

type Pickable = { id: string; level?: number }

/** A position that is due comes first, then a new one as close to the learner's level as possible, then any. */
export function pickFrom<T extends Pickable>(items: T[], level: number, exclude?: string): T | undefined {
  const pool = items.filter((item) => item.id !== exclude)
  const again = pool.find((item) => tesujiDue(item.id))
  if (again) return again
  const solved = new Set(tesujiStats().solved)
  const fresh = pool.filter((item) => !solved.has(item.id) && !getCard(tesujiKey(item.id)))
  const from = fresh.length ? fresh : pool
  const away = (item: T) => {
    const above = (item.level ?? level) - level
    return above > 0 ? above * 2 : -above
  }
  const nearest = Math.min(...from.map(away))
  const fitting = from.filter((item) => away(item) === nearest)
  return fitting[Math.floor(Math.random() * fitting.length)]
}
